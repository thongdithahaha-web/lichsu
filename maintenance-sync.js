/**
 * Maintenance Sync Engine (Vercel Serverless API + Auto-Reopen Timer + GitHub/Local Fallback)
 * Priority:
 * 1. Vercel Serverless API (/api/maintenance backed by Vercel Blob) — zero GitHub Token needed!
 * 2. Instant cross-tab sync (BroadcastChannel + localStorage)
 * 3. Optional Firebase Realtime DB / GitHub Contents API / static maintenance.json fallback
 */
(function (global) {
  "use strict";

  const STORAGE_STATE_KEY = "s10_maintenance_state_v1";
  const STORAGE_CONFIG_KEY = "s10_maintenance_admin_cfg_v1";
  const STORAGE_ADMIN_BYPASS_KEY = "s10_maintenance_admin_bypass_v1";
  const STORAGE_GH_RATELIMIT_KEY = "s10_maintenance_gh_rl_until";
  const CHANNEL_NAME = "s10_maintenance_channel_v1";

  const DEFAULT_STATE = {
    enabled: false,
    title: "Hệ thống đang bảo trì",
    message: "Trang ôn tập đang được cập nhật dữ liệu và bảo trì. Vui lòng quay lại sau ít phút.",
    eta: "",
    autoReopenAt: "",
    autoCloseAt: "",
    closeNote: "",
    contactNote: "Để xử lý nhanh, vui lòng nhắn tin (IB) trực tiếp Admin (Lê Kim Lâm DEV):",
    footerNote: "Kéo nền để xoay cây thông 3D trong lúc chờ",
    recheckLabel: "Kiểm tra lại",
    contactUrl: "https://www.facebook.com/lkimlam16511",
    contactLabel: "IB Admin qua Facebook",
    tiktokUrl: "https://www.tiktok.com/@lkimlam_165",
    tiktokLabel: "IB Admin qua TikTok",
    realtimeUrl: "",
    repo: "thongdithahaha-web/lichsu",
    branch: "main",
    updatedAt: "1970-01-01T00:00:00.000Z"
  };

  let cachedApiInfo = null; // { available: boolean, persistent: boolean, storage: string }

  function normalizeIsoDate(rawVal) {
    if (!rawVal || typeof rawVal !== "string") return "";
    const trimmed = rawVal.trim();
    if (!trimmed) return "";
    const ts = Date.parse(trimmed);
    if (!Number.isFinite(ts)) return "";
    return new Date(ts).toISOString();
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_STATE };
    const enabled = Boolean(raw.enabled);
    const autoCloseAt = !enabled ? normalizeIsoDate(raw.autoCloseAt) : "";
    const autoReopenAt = enabled || autoCloseAt ? normalizeIsoDate(raw.autoReopenAt) : "";
    return {
      enabled,
      title: typeof raw.title === "string" && raw.title.trim() ? raw.title.trim() : DEFAULT_STATE.title,
      message: typeof raw.message === "string" && raw.message.trim() ? raw.message.trim() : DEFAULT_STATE.message,
      eta: typeof raw.eta === "string" ? raw.eta.trim() : "",
      autoReopenAt,
      autoCloseAt,
      closeNote: typeof raw.closeNote === "string" ? raw.closeNote.trim() : "",
      contactNote:
        typeof raw.contactNote === "string" && raw.contactNote.trim() ? raw.contactNote.trim() : DEFAULT_STATE.contactNote,
      footerNote: typeof raw.footerNote === "string" ? raw.footerNote.trim() : DEFAULT_STATE.footerNote,
      recheckLabel:
        typeof raw.recheckLabel === "string" && raw.recheckLabel.trim() ? raw.recheckLabel.trim() : DEFAULT_STATE.recheckLabel,
      contactUrl:
        typeof raw.contactUrl === "string" && raw.contactUrl.trim()
          ? raw.contactUrl.trim()
          : DEFAULT_STATE.contactUrl,
      contactLabel:
        typeof raw.contactLabel === "string" && raw.contactLabel.trim()
          ? raw.contactLabel.trim()
          : DEFAULT_STATE.contactLabel,
      tiktokUrl: typeof raw.tiktokUrl === "string" ? raw.tiktokUrl.trim() : DEFAULT_STATE.tiktokUrl,
      tiktokLabel:
        typeof raw.tiktokLabel === "string" && raw.tiktokLabel.trim()
          ? raw.tiktokLabel.trim()
          : DEFAULT_STATE.tiktokLabel,
      realtimeUrl: typeof raw.realtimeUrl === "string" ? raw.realtimeUrl.trim() : "",
      repo: typeof raw.repo === "string" ? raw.repo.trim() : DEFAULT_STATE.repo,
      branch: typeof raw.branch === "string" ? raw.branch.trim() : DEFAULT_STATE.branch,
      updatedAt: typeof raw.updatedAt === "string" && raw.updatedAt ? raw.updatedAt : DEFAULT_STATE.updatedAt
    };
  }

  function getRemainingCloseMs(state, nowMs) {
    if (!state || state.enabled || !state.autoCloseAt) return null;
    const closeTs = Date.parse(state.autoCloseAt);
    if (!Number.isFinite(closeTs)) return null;
    const now = typeof nowMs === "number" ? nowMs : Date.now();
    return Math.max(0, closeTs - now);
  }

  function getRemainingReopenMs(state, nowMs) {
    if (!state || !state.enabled || !state.autoReopenAt) return null;
    const reopenTs = Date.parse(state.autoReopenAt);
    if (!Number.isFinite(reopenTs)) return null;
    const now = typeof nowMs === "number" ? nowMs : Date.now();
    return Math.max(0, reopenTs - now);
  }

  function applyClientAutoReopen(state, nowMs) {
    let next = normalizeState(state);
    const now = typeof nowMs === "number" ? nowMs : Date.now();

    // 1. Tự động đóng server nếu đã đến giờ autoCloseAt
    if (!next.enabled && next.autoCloseAt) {
      const closeTs = Date.parse(next.autoCloseAt);
      if (Number.isFinite(closeTs) && now >= closeTs) {
        const keepReopen =
          next.autoReopenAt && Number.isFinite(Date.parse(next.autoReopenAt)) && Date.parse(next.autoReopenAt) > now
            ? next.autoReopenAt
            : "";
        next = {
          ...next,
          enabled: true,
          autoCloseAt: "",
          autoReopenAt: keepReopen,
          updatedAt: new Date(closeTs).toISOString()
        };
      }
    }

    // 2. Tự động mở lại server nếu đã đến giờ autoReopenAt
    if (next.enabled && next.autoReopenAt) {
      const reopenTs = Date.parse(next.autoReopenAt);
      if (Number.isFinite(reopenTs) && now >= reopenTs) {
        next = {
          ...next,
          enabled: false,
          autoReopenAt: "",
          autoCloseAt: ""
        };
      }
    }

    return next;
  }

  function isEffectivelyEnabled(state, nowMs) {
    const resolved = applyClientAutoReopen(state, nowMs);
    return Boolean(resolved && resolved.enabled);
  }

  function formatCountdown(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const days = Math.floor(totalSec / 86400);
    const hrs = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    if (days > 0) {
      return days + " ngày " + pad(hrs) + ":" + pad(mins) + ":" + pad(secs);
    }
    return pad(hrs) + ":" + pad(mins) + ":" + pad(secs);
  }

  function parseTimestamp(iso) {
    const t = Date.parse(iso || "");
    return Number.isFinite(t) ? t : 0;
  }

  function pickNewerState(a, b) {
    if (!a) return b;
    if (!b) return a;
    return parseTimestamp(b.updatedAt) >= parseTimestamp(a.updatedAt) ? b : a;
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function getApiEndpoint() {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return "";
    return "/api/maintenance";
  }

  function detectGitHubRepoFromLocation(isAdminPage) {
    try {
      const host = window.location.hostname || "";
      if (!host.toLowerCase().endsWith(".github.io")) {
        return { owner: "", repo: "", fullRepo: "" };
      }
      const owner = host.replace(/\.github\.io$/i, "");
      const segments = (window.location.pathname || "").split("/").filter(Boolean);

      let repo = "";
      if (isAdminPage) {
        if (segments.length >= 2 && segments[0].toLowerCase() !== "admin") {
          repo = segments[0];
        } else {
          repo = owner + ".github.io";
        }
      } else {
        if (segments.length >= 1 && segments[0].toLowerCase() !== "index.html") {
          repo = segments[0];
        } else {
          repo = owner + ".github.io";
        }
      }

      return {
        owner,
        repo,
        fullRepo: owner && repo ? owner + "/" + repo : ""
      };
    } catch (_) {
      return { owner: "", repo: "", fullRepo: "" };
    }
  }

  function parseRepoSlug(slug) {
    const clean = String(slug || "")
      .trim()
      .replace(/^https?:\/\/github\.com\//i, "")
      .replace(/\.git$/i, "")
      .replace(/^\/+|\/+$/g, "");
    const parts = clean.split("/");
    if (parts.length < 2 || !parts[0] || !parts[1]) return null;
    return { owner: parts[0], repo: parts[1], fullRepo: parts[0] + "/" + parts[1] };
  }

  function loadLocalState() {
    try {
      const raw = localStorage.getItem(STORAGE_STATE_KEY);
      if (!raw) return null;
      return applyClientAutoReopen(JSON.parse(raw));
    } catch (_) {
      return null;
    }
  }

  function saveLocalState(state, broadcast) {
    const normalized = normalizeState(state);
    try {
      localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(normalized));
    } catch (_) {}
    if (broadcast && typeof BroadcastChannel !== "undefined") {
      try {
        const ch = new BroadcastChannel(CHANNEL_NAME);
        ch.postMessage({ type: "maintenance:update", state: normalized });
        ch.close();
      } catch (_) {}
    }
    return normalized;
  }

  function loadAdminConfig(isAdminPage) {
    const detected = detectGitHubRepoFromLocation(Boolean(isAdminPage));
    let saved = {};
    try {
      const raw = localStorage.getItem(STORAGE_CONFIG_KEY);
      if (raw) saved = JSON.parse(raw) || {};
    } catch (_) {
      saved = {};
    }
    return {
      repo: saved.repo || detected.fullRepo || DEFAULT_STATE.repo,
      branch: saved.branch || DEFAULT_STATE.branch,
      token: saved.token || "",
      realtimeUrl: saved.realtimeUrl || "",
      detectedRepo: detected.fullRepo || ""
    };
  }

  function saveAdminConfig(cfg) {
    const payload = {
      repo: String(cfg.repo || "").trim(),
      branch: String(cfg.branch || "").trim(),
      token: String(cfg.token || "").trim(),
      realtimeUrl: String(cfg.realtimeUrl || "").trim()
    };
    localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(payload));
    return payload;
  }

  function clearAdminConfig() {
    localStorage.removeItem(STORAGE_CONFIG_KEY);
  }

  function setAdminBypass(enabled) {
    try {
      localStorage.setItem(STORAGE_ADMIN_BYPASS_KEY, enabled ? "1" : "0");
    } catch (_) {}
  }

  function isAdminBypassEnabled() {
    try {
      const flag = localStorage.getItem(STORAGE_ADMIN_BYPASS_KEY);
      if (flag === "1") return true;
      if (flag === "0") return false;
      const rawCfg = localStorage.getItem(STORAGE_CONFIG_KEY);
      if (rawCfg) {
        const parsed = JSON.parse(rawCfg);
        if (parsed && (parsed.token || parsed.realtimeUrl)) return true;
      }
      return false;
    } catch (_) {
      return false;
    }
  }

  function normalizeRealtimeEndpoint(url) {
    const clean = String(url || "").trim();
    if (!clean) return "";
    if (/\.json(\?.*)?$/i.test(clean)) return clean;
    return clean.replace(/\/+$/, "") + "/maintenance.json";
  }

  function isGitHubRateLimited() {
    try {
      const until = Number(localStorage.getItem(STORAGE_GH_RATELIMIT_KEY) || "0");
      return until > Date.now();
    } catch (_) {
      return false;
    }
  }

  function markGitHubRateLimited(ms) {
    try {
      localStorage.setItem(STORAGE_GH_RATELIMIT_KEY, String(Date.now() + ms));
    } catch (_) {}
  }

  async function fetchJsonWithTimeout(url, options, timeoutMs) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller
      ? setTimeout(() => {
          controller.abort();
        }, timeoutMs || 5000)
      : null;
    try {
      const res = await fetch(url, {
        cache: "no-store",
        ...(options || {}),
        signal: controller ? controller.signal : undefined
      });
      return res;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function fetchFromVercelApi() {
    const endpoint = getApiEndpoint();
    if (!endpoint) return null;
    try {
      const res = await fetchJsonWithTimeout(endpoint + "?_t=" + Date.now(), { method: "GET" }, 4500);
      if (!res.ok) {
        if (res.status === 404 || res.status === 405) {
          cachedApiInfo = { available: false, persistent: false, storage: "" };
        }
        return null;
      }
      const contentType = (res.headers.get("content-type") || "").toLowerCase();
      if (!contentType.includes("application/json")) {
        cachedApiInfo = { available: false, persistent: false, storage: "" };
        return null;
      }
      const data = await res.json();
      if (!data || !data.ok || !data.state) return null;
      cachedApiInfo = {
        available: true,
        persistent: Boolean(data.persistent),
        storage: data.storage || "vercel-api",
        blobSuspended: Boolean(data.blobSuspended)
      };
      return {
        state: applyClientAutoReopen(data.state),
        source:
          data.storage === "upstash-redis"
            ? "vercel-redis"
            : data.storage === "vercel-blob"
            ? "vercel-blob"
            : "vercel-api",
        apiInfo: cachedApiInfo
      };
    } catch (_) {
      return null;
    }
  }

  async function verifyAdminPasscode(passcode) {
    const clean = String(passcode || "").trim();
    if (!clean) return { ok: false, error: "Vui lòng nhập mã quản trị." };

    const endpoint = getApiEndpoint();
    if (endpoint) {
      try {
        const res = await fetchJsonWithTimeout(
          endpoint,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Admin-Passcode": clean
            },
            body: JSON.stringify({ action: "auth", passcode: clean })
          },
          5500
        );
        const contentType = (res.headers.get("content-type") || "").toLowerCase();
        if (contentType.includes("application/json")) {
          const data = await res.json();
          if (res.status === 401) {
            return { ok: false, error: data.error || "Sai mã quản trị." };
          }
          if (res.ok && data.ok) {
            cachedApiInfo = {
              available: true,
              persistent: Boolean(data.persistent),
              storage: data.storage || "vercel-api"
            };
            return { ok: true, via: "vercel-api", apiInfo: cachedApiInfo, state: data.state };
          }
        }
      } catch (_) {
        // Fall back to local check when running on static host / GitHub Pages
      }
    }

    if (clean === "admin123") {
      return { ok: true, via: "local-fallback" };
    }
    return { ok: false, error: "Sai mã quản trị." };
  }

  async function writeToVercelApi(stateObj, passcode) {
    const endpoint = getApiEndpoint();
    if (!endpoint) throw new Error("Không chạy trên HTTP/HTTPS.");
    const res = await fetchJsonWithTimeout(
      endpoint,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Admin-Passcode": String(passcode || "")
        },
        body: JSON.stringify({ state: stateObj, passcode: String(passcode || "") })
      },
      7500
    );
    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    if (!contentType.includes("application/json")) {
      cachedApiInfo = { available: false, persistent: false, storage: "" };
      throw new Error("API Vercel không khả dụng trên domain này.");
    }
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error((data && data.error) || "Lỗi Vercel API (HTTP " + res.status + ").");
    }
    cachedApiInfo = {
      available: true,
      persistent: Boolean(data.persistent),
      storage: data.storage || "vercel-api",
      blobSuspended: Boolean(data.warning && data.warning.includes("tạm khóa"))
    };
    return {
      state: normalizeState(data.state),
      storage: data.storage || "vercel-api",
      persistent: Boolean(data.persistent),
      warning: data.warning || ""
    };
  }

  async function fetchFromRealtime(realtimeUrl) {
    const endpoint = normalizeRealtimeEndpoint(realtimeUrl);
    if (!endpoint) return null;
    const sep = endpoint.includes("?") ? "&" : "?";
    const res = await fetchJsonWithTimeout(endpoint + sep + "_t=" + Date.now(), { method: "GET" }, 4500);
    if (!res.ok) throw new Error("Realtime HTTP " + res.status);
    const data = await res.json();
    if (!data || typeof data !== "object") return null;
    return { state: applyClientAutoReopen(data), source: "realtime" };
  }

  async function fetchFromGitHubApi(repoSlug, branch, token) {
    const parsed = parseRepoSlug(repoSlug);
    if (!parsed) return null;
    if (!token && isGitHubRateLimited()) return null;

    const params = new URLSearchParams();
    if (branch) params.set("ref", branch);
    params.set("_t", String(Date.now()));

    const headers = { Accept: "application/vnd.github.raw+json" };
    if (token) headers.Authorization = "Bearer " + token;

    const url =
      "https://api.github.com/repos/" +
      encodeURIComponent(parsed.owner) +
      "/" +
      encodeURIComponent(parsed.repo) +
      "/contents/maintenance.json?" +
      params.toString();

    const res = await fetchJsonWithTimeout(url, { method: "GET", headers }, 5500);
    if (res.status === 403 || res.status === 429) {
      if (!token) markGitHubRateLimited(10 * 60 * 1000);
      return null;
    }
    if (!res.ok) return null;
    const text = await res.text();
    const data = JSON.parse(text);
    return { state: applyClientAutoReopen(data), source: "github-api" };
  }

  async function fetchFromStaticFile(relativePath) {
    if (window.location.protocol === "file:") return null;
    const res = await fetchJsonWithTimeout(relativePath + "?_t=" + Date.now(), { method: "GET" }, 4000);
    if (!res.ok) return null;
    const data = await res.json();
    return { state: applyClientAutoReopen(data), source: "static-file" };
  }

  async function fetchMaintenanceState(opts) {
    const options = opts || {};
    const isAdminPage = Boolean(options.isAdminPage);
    const staticPath = options.staticPath || (isAdminPage ? "../maintenance.json" : "./maintenance.json");
    const adminCfg = loadAdminConfig(isAdminPage);
    const localCached = loadLocalState();

    let bestRemote = null;
    let source = "default";

    // 1. Primary: Vercel Serverless API (/api/maintenance — zero GitHub Token!)
    const vercelRes = await fetchFromVercelApi();
    if (vercelRes && vercelRes.state) {
      bestRemote = vercelRes.state;
      source = vercelRes.source;
    }

    // 2. Fallback: Realtime URL
    let repoSlug = options.repo || adminCfg.repo || (localCached && localCached.repo) || "";
    let branch = options.branch || adminCfg.branch || (localCached && localCached.branch) || "";
    let realtimeUrl = options.realtimeUrl || adminCfg.realtimeUrl || (localCached && localCached.realtimeUrl) || "";
    const token = options.token || (isAdminPage ? adminCfg.token : "");

    if (!bestRemote && realtimeUrl) {
      try {
        const rt = await fetchFromRealtime(realtimeUrl);
        if (rt && rt.state) {
          bestRemote = rt.state;
          source = rt.source;
        }
      } catch (_) {}
    }

    // 3. Fallback: GitHub API
    if (!bestRemote && repoSlug) {
      try {
        const gh = await fetchFromGitHubApi(repoSlug, branch, token);
        if (gh && gh.state) {
          bestRemote = gh.state;
          source = gh.source;
        }
      } catch (_) {}
    }

    // 4. Fallback: static maintenance.json
    if (!bestRemote) {
      try {
        const st = await fetchFromStaticFile(staticPath);
        if (st && st.state) {
          bestRemote = st.state;
          source = st.source;
        }
      } catch (_) {}
    }

    let finalState;
    if (bestRemote && source.startsWith("vercel")) {
      // Vercel API is authoritative across all devices
      finalState = applyClientAutoReopen(bestRemote);
    } else if (bestRemote && localCached) {
      const chosen = pickNewerState(bestRemote, localCached);
      finalState = applyClientAutoReopen(chosen);
      if (chosen === localCached && parseTimestamp(localCached.updatedAt) > parseTimestamp(bestRemote.updatedAt)) {
        source = "local-newer";
      }
    } else if (bestRemote) {
      finalState = applyClientAutoReopen(bestRemote);
    } else if (localCached) {
      finalState = applyClientAutoReopen(localCached);
      source = "local-cache";
    } else {
      finalState = { ...DEFAULT_STATE };
      source = "default";
    }

    if (bestRemote && (source.startsWith("vercel") || !localCached || parseTimestamp(bestRemote.updatedAt) >= parseTimestamp(localCached.updatedAt))) {
      saveLocalState(finalState, false);
    }

    return { state: finalState, source, apiInfo: cachedApiInfo };
  }

  async function verifyGitHubConnection(cfg) {
    const parsed = parseRepoSlug(cfg.repo);
    if (!parsed) throw new Error("Repo không hợp lệ. Nhập dạng username/ten-repo.");
    if (!cfg.token) throw new Error("Thiếu GitHub Personal Access Token.");
    const url =
      "https://api.github.com/repos/" +
      encodeURIComponent(parsed.owner) +
      "/" +
      encodeURIComponent(parsed.repo);
    const res = await fetchJsonWithTimeout(
      url,
      {
        method: "GET",
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: "Bearer " + cfg.token
        }
      },
      7000
    );
    if (res.status === 401) throw new Error("Token không hợp lệ hoặc đã hết hạn (401).");
    if (res.status === 404) throw new Error("Không tìm thấy repo hoặc token chưa được cấp quyền (404).");
    if (!res.ok) throw new Error("Lỗi GitHub API (HTTP " + res.status + ").");

    const info = await res.json();
    return {
      fullRepo: info.full_name || parsed.fullRepo,
      defaultBranch: info.default_branch || "main",
      private: Boolean(info.private),
      canPush: Boolean(info.permissions && info.permissions.push)
    };
  }

  async function writeToGitHub(stateObj, cfg, attempt) {
    const parsed = parseRepoSlug(cfg.repo);
    if (!parsed || !cfg.token) throw new Error("Chưa cấu hình GitHub Repo hoặc Token.");
    const branch = (cfg.branch || "").trim();
    const baseApi =
      "https://api.github.com/repos/" +
      encodeURIComponent(parsed.owner) +
      "/" +
      encodeURIComponent(parsed.repo) +
      "/contents/maintenance.json";
    const headers = {
      Accept: "application/vnd.github+json",
      Authorization: "Bearer " + cfg.token,
      "Content-Type": "application/json"
    };

    let sha = null;
    const getUrl = branch ? baseApi + "?ref=" + encodeURIComponent(branch) + "&_t=" + Date.now() : baseApi + "?_t=" + Date.now();
    const getRes = await fetchJsonWithTimeout(getUrl, { method: "GET", headers }, 7000);
    if (getRes.ok) {
      const meta = await getRes.json();
      sha = meta.sha || null;
    } else if (getRes.status !== 404) {
      if (getRes.status === 401) throw new Error("GitHub Token không hợp lệ (401).");
      if (getRes.status === 403) throw new Error("Token thiếu quyền Contents: Read and write (403).");
      throw new Error("Không đọc được SHA maintenance.json (HTTP " + getRes.status + ").");
    }

    const contentJson = JSON.stringify(stateObj, null, 2) + "\n";
    const body = {
      message: (stateObj.enabled ? "[maintenance] ON" : "[maintenance] OFF") + " (" + stateObj.updatedAt + ")",
      content: utf8ToBase64(contentJson)
    };
    if (sha) body.sha = sha;
    if (branch) body.branch = branch;

    const putRes = await fetchJsonWithTimeout(baseApi, { method: "PUT", headers, body: JSON.stringify(body) }, 9000);
    if (putRes.status === 409 && (attempt || 0) < 1) {
      return writeToGitHub(stateObj, cfg, (attempt || 0) + 1);
    }
    if (!putRes.ok) {
      let detail = "";
      try {
        const errJson = await putRes.json();
        detail = errJson && errJson.message ? " - " + errJson.message : "";
      } catch (_) {}
      throw new Error("Ghi GitHub thất bại (HTTP " + putRes.status + detail + ").");
    }
    const result = await putRes.json();
    return { commitSha: result && result.commit && result.commit.sha ? result.commit.sha.slice(0, 7) : "ok" };
  }

  async function writeToRealtime(stateObj, realtimeUrl) {
    const endpoint = normalizeRealtimeEndpoint(realtimeUrl);
    if (!endpoint) return null;
    const res = await fetchJsonWithTimeout(
      endpoint,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(stateObj)
      },
      6000
    );
    if (!res.ok) throw new Error("Ghi Realtime DB thất bại (HTTP " + res.status + ").");
    return { ok: true };
  }

  async function publishMaintenanceState(partialState, cfg) {
    const started = performance.now();
    let nextState = normalizeState({
      ...partialState,
      repo: cfg && cfg.repo ? cfg.repo : partialState.repo || DEFAULT_STATE.repo,
      branch: cfg && cfg.branch ? cfg.branch : partialState.branch || DEFAULT_STATE.branch,
      realtimeUrl: cfg && cfg.realtimeUrl ? cfg.realtimeUrl : partialState.realtimeUrl || "",
      updatedAt: new Date().toISOString()
    });

    // 1. Instant local sync
    saveLocalState(nextState, true);

    const targets = ["local"];
    const errors = [];
    let warning = "";
    let commitSha = "";
    let vercelStorage = "";

    // 2. Primary: Vercel Serverless API (no GitHub Token needed!)
    if (getApiEndpoint() && (!cachedApiInfo || cachedApiInfo.available !== false)) {
      try {
        const apiRes = await writeToVercelApi(nextState, cfg && cfg.passcode ? cfg.passcode : "");
        nextState = apiRes.state;
        vercelStorage = apiRes.storage;
        if (apiRes.warning) warning = apiRes.warning;
        saveLocalState(nextState, true);
        targets.push(
          apiRes.storage === "upstash-redis"
            ? "upstash-redis"
            : apiRes.storage === "vercel-blob"
            ? "vercel-blob"
            : "vercel-api"
        );
      } catch (err) {
        // Only record as user-visible error if Vercel API was known to be available or auth failed
        if (cachedApiInfo && cachedApiInfo.available) {
          errors.push(err.message || String(err));
        }
      }
    }

    // 3. Optional Realtime DB
    if (cfg && cfg.realtimeUrl) {
      try {
        await writeToRealtime(nextState, cfg.realtimeUrl);
        targets.push("realtime");
      } catch (err) {
        errors.push(err.message || String(err));
      }
    }

    // 4. Optional GitHub Repo fallback (only if admin provided a token)
    if (cfg && cfg.repo && cfg.token) {
      try {
        const ghRes = await writeToGitHub(nextState, cfg, 0);
        commitSha = ghRes.commitSha;
        targets.push("github");
      } catch (err) {
        errors.push(err.message || String(err));
      }
    }

    const elapsedMs = Math.round(performance.now() - started);
    return {
      state: nextState,
      targets,
      commitSha,
      vercelStorage,
      warning,
      errors,
      elapsedMs,
      remoteSynced:
        targets.includes("upstash-redis") ||
        targets.includes("vercel-blob") ||
        targets.includes("vercel-api") ||
        targets.includes("github") ||
        targets.includes("realtime")
    };
  }

  function subscribeLocalUpdates(callback) {
    let channel = null;
    if (typeof BroadcastChannel !== "undefined") {
      try {
        channel = new BroadcastChannel(CHANNEL_NAME);
        channel.onmessage = function (ev) {
          if (ev && ev.data && ev.data.type === "maintenance:update" && ev.data.state) {
            callback(applyClientAutoReopen(ev.data.state), "broadcast");
          }
        };
      } catch (_) {}
    }

    const onStorage = function (ev) {
      if (ev.key === STORAGE_STATE_KEY && ev.newValue) {
        try {
          callback(applyClientAutoReopen(JSON.parse(ev.newValue)), "storage");
        } catch (_) {}
      }
    };
    window.addEventListener("storage", onStorage);

    return function unsubscribe() {
      window.removeEventListener("storage", onStorage);
      if (channel) {
        try {
          channel.close();
        } catch (_) {}
      }
    };
  }

  function getCachedApiInfo() {
    return cachedApiInfo;
  }

  global.MaintenanceSync = {
    DEFAULT_STATE,
    normalizeState,
    isEffectivelyEnabled,
    getRemainingCloseMs,
    getRemainingReopenMs,
    formatCountdown,
    applyClientAutoReopen,
    detectGitHubRepoFromLocation,
    loadLocalState,
    saveLocalState,
    loadAdminConfig,
    saveAdminConfig,
    clearAdminConfig,
    setAdminBypass,
    isAdminBypassEnabled,
    getCachedApiInfo,
    verifyAdminPasscode,
    fetchMaintenanceState,
    verifyGitHubConnection,
    publishMaintenanceState,
    subscribeLocalUpdates
  };
})(window);

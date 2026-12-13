/**
 * Maintenance Sync Engine for Static / GitHub Pages Deployments
 * Supports:
 * 1. Instant cross-tab sync (BroadcastChannel + localStorage)
 * 2. Instant global sync via GitHub Contents API (maintenance.json, <1s live read)
 * 3. Optional Firebase Realtime Database (.json) for unlimited high-traffic instant sync
 * 4. Static fallback (./maintenance.json) with zero rate limits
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
    contactUrl: "https://www.facebook.com/lkimlam16511",
    contactLabel: "IB Admin qua Facebook",
    realtimeUrl: "",
    repo: "thongdithahaha-web/lichsu",
    branch: "main",
    updatedAt: "1970-01-01T00:00:00.000Z"
  };

  function normalizeState(raw) {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_STATE };
    return {
      enabled: Boolean(raw.enabled),
      title: typeof raw.title === "string" && raw.title.trim() ? raw.title.trim() : DEFAULT_STATE.title,
      message: typeof raw.message === "string" && raw.message.trim() ? raw.message.trim() : DEFAULT_STATE.message,
      eta: typeof raw.eta === "string" ? raw.eta.trim() : "",
      contactUrl:
        typeof raw.contactUrl === "string" && raw.contactUrl.trim()
          ? raw.contactUrl.trim()
          : DEFAULT_STATE.contactUrl,
      contactLabel:
        typeof raw.contactLabel === "string" && raw.contactLabel.trim()
          ? raw.contactLabel.trim()
          : DEFAULT_STATE.contactLabel,
      realtimeUrl: typeof raw.realtimeUrl === "string" ? raw.realtimeUrl.trim() : "",
      repo: typeof raw.repo === "string" ? raw.repo.trim() : "",
      branch: typeof raw.branch === "string" ? raw.branch.trim() : "",
      updatedAt: typeof raw.updatedAt === "string" && raw.updatedAt ? raw.updatedAt : DEFAULT_STATE.updatedAt
    };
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
        // /repo/admin/ or /repo/admin/index.html -> repo = segments[0]
        // /admin/ or /admin/index.html -> user site -> owner.github.io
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
      return normalizeState(JSON.parse(raw));
    } catch (_) {
      return null;
    }
  }

  function saveLocalState(state, broadcast) {
    const normalized = normalizeState(state);
    try {
      localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(normalized));
    } catch (_) {
      // Ignore storage quota errors
    }
    if (broadcast && typeof BroadcastChannel !== "undefined") {
      try {
        const ch = new BroadcastChannel(CHANNEL_NAME);
        ch.postMessage({ type: "maintenance:update", state: normalized });
        ch.close();
      } catch (_) {
        // Ignore BroadcastChannel errors
      }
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
    } catch (_) {
      // Ignore
    }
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

  async function fetchFromRealtime(realtimeUrl) {
    const endpoint = normalizeRealtimeEndpoint(realtimeUrl);
    if (!endpoint) return null;
    const sep = endpoint.includes("?") ? "&" : "?";
    const res = await fetchJsonWithTimeout(endpoint + sep + "_t=" + Date.now(), { method: "GET" }, 4500);
    if (!res.ok) throw new Error("Realtime HTTP " + res.status);
    const data = await res.json();
    if (!data || typeof data !== "object") return null;
    return { state: normalizeState(data), source: "realtime" };
  }

  async function fetchFromGitHubApi(repoSlug, branch, token) {
    const parsed = parseRepoSlug(repoSlug);
    if (!parsed) return null;

    if (!token && isGitHubRateLimited()) {
      return null;
    }

    const params = new URLSearchParams();
    if (branch) params.set("ref", branch);
    params.set("_t", String(Date.now()));

    const headers = {
      Accept: "application/vnd.github.raw+json"
    };
    if (token) {
      headers.Authorization = "Bearer " + token;
    }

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
    return { state: normalizeState(data), source: "github-api" };
  }

  async function fetchFromStaticFile(relativePath) {
    if (window.location.protocol === "file:") return null;
    const res = await fetchJsonWithTimeout(relativePath + "?_t=" + Date.now(), { method: "GET" }, 4000);
    if (!res.ok) return null;
    const data = await res.json();
    return { state: normalizeState(data), source: "static-file" };
  }

  /**
   * Reads latest maintenance state across available sources.
   * Priority:
   * 1. Realtime URL (if known from config or static file)
   * 2. GitHub Contents API (instant <1s after commit, no Pages rebuild delay)
   * 3. Static maintenance.json fallback
   * Reconciles with localStorage cache using updatedAt timestamp so instant same-browser toggles never flicker backward.
   */
  async function fetchMaintenanceState(opts) {
    const options = opts || {};
    const isAdminPage = Boolean(options.isAdminPage);
    const staticPath = options.staticPath || (isAdminPage ? "../maintenance.json" : "./maintenance.json");
    const adminCfg = loadAdminConfig(isAdminPage);
    const localCached = loadLocalState();

    let bestRemote = null;
    let source = "default";

    // Resolve candidate repo / branch / realtimeUrl
    let repoSlug = options.repo || adminCfg.repo || (localCached && localCached.repo) || "";
    let branch = options.branch || adminCfg.branch || (localCached && localCached.branch) || "";
    let realtimeUrl = options.realtimeUrl || adminCfg.realtimeUrl || (localCached && localCached.realtimeUrl) || "";
    const token = options.token || (isAdminPage ? adminCfg.token : "");

    // 1. Try Realtime URL first if already known
    if (realtimeUrl) {
      try {
        const rt = await fetchFromRealtime(realtimeUrl);
        if (rt && rt.state) {
          bestRemote = rt.state;
          source = rt.source;
        }
      } catch (_) {
        // Fall through
      }
    }

    // 2. Try GitHub API directly (instant consistency on GitHub Pages)
    if (!bestRemote && repoSlug) {
      try {
        const gh = await fetchFromGitHubApi(repoSlug, branch, token);
        if (gh && gh.state) {
          bestRemote = gh.state;
          source = gh.source;
        }
      } catch (_) {
        // Fall through
      }
    }

    // 3. Fallback to static maintenance.json
    if (!bestRemote) {
      try {
        const st = await fetchFromStaticFile(staticPath);
        if (st && st.state) {
          bestRemote = st.state;
          source = st.source;

          // If static file reveals a realtimeUrl or custom repo we didn't know yet, try live fetch once
          if (st.state.realtimeUrl && st.state.realtimeUrl !== realtimeUrl) {
            try {
              const rt2 = await fetchFromRealtime(st.state.realtimeUrl);
              if (rt2 && rt2.state) {
                bestRemote = pickNewerState(bestRemote, rt2.state);
                source = rt2.source;
              }
            } catch (_) {}
          } else if (st.state.repo && st.state.repo !== repoSlug) {
            try {
              const gh2 = await fetchFromGitHubApi(st.state.repo, st.state.branch || branch, token);
              if (gh2 && gh2.state) {
                bestRemote = pickNewerState(bestRemote, gh2.state);
                source = gh2.source;
              }
            } catch (_) {}
          }
        }
      } catch (_) {
        // Ignore on file:// or offline
      }
    }

    let finalState;
    if (bestRemote && localCached) {
      const chosen = pickNewerState(bestRemote, localCached);
      finalState = chosen;
      if (chosen === localCached && parseTimestamp(localCached.updatedAt) > parseTimestamp(bestRemote.updatedAt)) {
        source = "local-newer";
      }
    } else if (bestRemote) {
      finalState = bestRemote;
    } else if (localCached) {
      finalState = localCached;
      source = "local-cache";
    } else {
      finalState = { ...DEFAULT_STATE };
      source = "default";
    }

    // Persist fresher remote state locally so next frame-0 paint knows the state immediately
    if (bestRemote && (!localCached || parseTimestamp(bestRemote.updatedAt) >= parseTimestamp(localCached.updatedAt))) {
      saveLocalState(bestRemote, false);
    }

    return { state: finalState, source };
  }

  async function verifyGitHubConnection(cfg) {
    const parsed = parseRepoSlug(cfg.repo);
    if (!parsed) {
      throw new Error("Repo không hợp lệ. Nhập dạng username/ten-repo.");
    }
    if (!cfg.token) {
      throw new Error("Thiếu GitHub Personal Access Token.");
    }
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
    if (res.status === 404) throw new Error("Không tìm thấy repo hoặc token chưa được cấp quyền truy cập repo này (404).");
    if (!res.ok) throw new Error("Lỗi GitHub API (HTTP " + res.status + ").");

    const info = await res.json();
    const canPush = Boolean(info.permissions && info.permissions.push);
    return {
      fullRepo: info.full_name || parsed.fullRepo,
      defaultBranch: info.default_branch || "main",
      private: Boolean(info.private),
      canPush
    };
  }

  async function writeToGitHub(stateObj, cfg, attempt) {
    const parsed = parseRepoSlug(cfg.repo);
    if (!parsed || !cfg.token) {
      throw new Error("Chưa cấu hình GitHub Repo hoặc Token.");
    }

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

    // 1. Read current SHA (404 is allowed if file hasn't been pushed yet)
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

    // 2. PUT updated file
    const contentJson = JSON.stringify(stateObj, null, 2) + "\n";
    const body = {
      message: (stateObj.enabled ? "[maintenance] ON" : "[maintenance] OFF") + " (" + stateObj.updatedAt + ")",
      content: utf8ToBase64(contentJson)
    };
    if (sha) body.sha = sha;
    if (branch) body.branch = branch;

    const putRes = await fetchJsonWithTimeout(
      baseApi,
      {
        method: "PUT",
        headers,
        body: JSON.stringify(body)
      },
      9000
    );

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
    return {
      commitSha: result && result.commit && result.commit.sha ? result.commit.sha.slice(0, 7) : "ok"
    };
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
    if (!res.ok) {
      throw new Error("Ghi Realtime DB thất bại (HTTP " + res.status + ").");
    }
    return { ok: true };
  }

  /**
   * 1-click publish from /admin:
   * Always syncs local tab immediately (0ms), then pushes to configured remote targets (Realtime DB and/or GitHub).
   */
  async function publishMaintenanceState(partialState, cfg) {
    const started = performance.now();
    const nextState = normalizeState({
      ...partialState,
      repo: cfg && cfg.repo ? cfg.repo : partialState.repo || "",
      branch: cfg && cfg.branch ? cfg.branch : partialState.branch || "",
      realtimeUrl: cfg && cfg.realtimeUrl ? cfg.realtimeUrl : partialState.realtimeUrl || "",
      updatedAt: new Date().toISOString()
    });

    // 1. Instant local sync
    saveLocalState(nextState, true);

    const targets = ["local"];
    const errors = [];
    let commitSha = "";

    // 2. Optional Realtime DB sync (fastest global sync)
    if (cfg && cfg.realtimeUrl) {
      try {
        await writeToRealtime(nextState, cfg.realtimeUrl);
        targets.push("realtime");
      } catch (err) {
        errors.push(err.message || String(err));
      }
    }

    // 3. GitHub Repo sync (maintenance.json)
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
      errors,
      elapsedMs,
      remoteSynced: targets.includes("github") || targets.includes("realtime")
    };
  }

  function subscribeLocalUpdates(callback) {
    let channel = null;
    if (typeof BroadcastChannel !== "undefined") {
      try {
        channel = new BroadcastChannel(CHANNEL_NAME);
        channel.onmessage = function (ev) {
          if (ev && ev.data && ev.data.type === "maintenance:update" && ev.data.state) {
            callback(normalizeState(ev.data.state), "broadcast");
          }
        };
      } catch (_) {}
    }

    const onStorage = function (ev) {
      if (ev.key === STORAGE_STATE_KEY && ev.newValue) {
        try {
          callback(normalizeState(JSON.parse(ev.newValue)), "storage");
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

  global.MaintenanceSync = {
    DEFAULT_STATE,
    normalizeState,
    detectGitHubRepoFromLocation,
    loadLocalState,
    saveLocalState,
    loadAdminConfig,
    saveAdminConfig,
    clearAdminConfig,
    setAdminBypass,
    isAdminBypassEnabled,
    fetchMaintenanceState,
    verifyGitHubConnection,
    publishMaintenanceState,
    subscribeLocalUpdates
  };
})(window);

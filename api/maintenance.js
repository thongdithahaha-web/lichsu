import { put } from "@vercel/blob";

const BLOB_STATE_PATH = "state/maintenance.json";
const REDIS_STATE_KEY = "lekimlam:maintenance:v2";
const READ_CACHE_TTL_MS = 15000; // Cache đọc trên RAM function 15 giây để tránh spam quota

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

let memoryState = null;
let memoryFetchedAt = 0;
let cachedBlobUrl = "";

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, X-Admin-Passcode"
    }
  });
}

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
    title: typeof raw.title === "string" && raw.title.trim() ? raw.title.trim().slice(0, 140) : DEFAULT_STATE.title,
    message: typeof raw.message === "string" && raw.message.trim() ? raw.message.trim().slice(0, 1200) : DEFAULT_STATE.message,
    eta: typeof raw.eta === "string" ? raw.eta.trim().slice(0, 180) : "",
    autoReopenAt,
    autoCloseAt,
    closeNote: typeof raw.closeNote === "string" ? raw.closeNote.trim().slice(0, 160) : "",
    contactNote:
      typeof raw.contactNote === "string" && raw.contactNote.trim()
        ? raw.contactNote.trim().slice(0, 300)
        : DEFAULT_STATE.contactNote,
    footerNote: typeof raw.footerNote === "string" ? raw.footerNote.trim().slice(0, 200) : DEFAULT_STATE.footerNote,
    recheckLabel:
      typeof raw.recheckLabel === "string" && raw.recheckLabel.trim()
        ? raw.recheckLabel.trim().slice(0, 40)
        : DEFAULT_STATE.recheckLabel,
    contactUrl:
      typeof raw.contactUrl === "string" && raw.contactUrl.trim()
        ? raw.contactUrl.trim().slice(0, 300)
        : DEFAULT_STATE.contactUrl,
    contactLabel:
      typeof raw.contactLabel === "string" && raw.contactLabel.trim()
        ? raw.contactLabel.trim().slice(0, 80)
        : DEFAULT_STATE.contactLabel,
    tiktokUrl:
      typeof raw.tiktokUrl === "string"
        ? raw.tiktokUrl.trim().slice(0, 300)
        : DEFAULT_STATE.tiktokUrl,
    tiktokLabel:
      typeof raw.tiktokLabel === "string" && raw.tiktokLabel.trim()
        ? raw.tiktokLabel.trim().slice(0, 80)
        : DEFAULT_STATE.tiktokLabel,
    realtimeUrl: typeof raw.realtimeUrl === "string" ? raw.realtimeUrl.trim().slice(0, 300) : "",
    repo: typeof raw.repo === "string" && raw.repo.trim() ? raw.repo.trim() : DEFAULT_STATE.repo,
    branch: typeof raw.branch === "string" && raw.branch.trim() ? raw.branch.trim() : DEFAULT_STATE.branch,
    updatedAt: typeof raw.updatedAt === "string" && raw.updatedAt ? raw.updatedAt : new Date().toISOString()
  };
}

function getRedisConfig() {
  const url = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "").trim().replace(/\/+$/, "");
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "").trim();
  if (!url || !token) return null;
  return { url, token };
}

async function redisCommand(cfg, commandArr) {
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + cfg.token,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(commandArr),
    cache: "no-store"
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error("Redis HTTP " + res.status + (txt ? ": " + txt.slice(0, 120) : ""));
  }
  const data = await res.json();
  if (data && data.error) throw new Error("Redis error: " + data.error);
  return data ? data.result : null;
}

function hasBlobToken() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function getDeterministicBlobUrl(pathname) {
  if (cachedBlobUrl) return cachedBlobUrl;
  const token = String(process.env.BLOB_READ_WRITE_TOKEN || "").trim();
  const m = token.match(/^vercel_blob_rw_([a-zA-Z0-9]+)_/);
  if (!m) return "";
  return "https://" + m[1].toLowerCase() + ".public.blob.vercel-storage.com/" + pathname;
}

function isQuotaOrSuspendedError(err) {
  const msg = String((err && err.message) || err || "").toLowerCase();
  return msg.includes("suspended") || msg.includes("quota") || msg.includes("limit") || msg.includes("403");
}

async function readStateFromStorage(forceFresh = false) {
  // 0. Dùng cache RAM ngắn hạn (15s) để giảm 95% số lần gọi Storage khi đông người dùng
  if (!forceFresh && memoryState && Date.now() - memoryFetchedAt < READ_CACHE_TTL_MS) {
    const storageName = getRedisConfig() ? "upstash-redis" : hasBlobToken() ? "vercel-blob" : "memory-fallback";
    return { state: normalizeState(memoryState), storage: storageName, suspended: false };
  }

  // 1. Ưu tiên Upstash Redis / Vercel KV (500.000 lệnh miễn phí/tháng — không bao giờ chạm giới hạn Blob!)
  const redisCfg = getRedisConfig();
  if (redisCfg) {
    try {
      const raw = await redisCommand(redisCfg, ["GET", REDIS_STATE_KEY]);
      if (raw && typeof raw === "string") {
        const parsed = JSON.parse(raw);
        const state = normalizeState(parsed);
        memoryState = state;
        memoryFetchedAt = Date.now();
        return { state, storage: "upstash-redis", suspended: false };
      }
      memoryFetchedAt = Date.now();
      return { state: memoryState ? normalizeState(memoryState) : { ...DEFAULT_STATE }, storage: "upstash-redis", suspended: false };
    } catch (err) {
      console.error("[maintenance] redis read error:", err && err.message ? err.message : err);
    }
  }

  // 2. Vercel Blob (Đọc trực tiếp qua URL cố định — 0 lệnh list() / 0 Advanced Operations!)
  if (hasBlobToken()) {
    const directUrl = getDeterministicBlobUrl(BLOB_STATE_PATH);
    if (directUrl) {
      try {
        const fetched = await fetch(directUrl + "?_t=" + Date.now(), { cache: "no-store" });
        if (fetched.ok) {
          const parsed = await fetched.json();
          const state = normalizeState(parsed);
          memoryState = state;
          memoryFetchedAt = Date.now();
          return { state, storage: "vercel-blob", suspended: false };
        }
        if (fetched.status === 403) {
          return {
            state: memoryState ? normalizeState(memoryState) : { ...DEFAULT_STATE },
            storage: "memory-fallback",
            suspended: true
          };
        }
      } catch (err) {
        console.error("[maintenance] blob direct read error:", err && err.message ? err.message : err);
      }
    }
  }

  return {
    state: memoryState ? normalizeState(memoryState) : { ...DEFAULT_STATE },
    storage: "memory-fallback",
    suspended: false
  };
}

async function writeStateToStorage(state) {
  const normalized = normalizeState(state);
  memoryState = normalized;
  memoryFetchedAt = Date.now();

  // 1. Ưu tiên Upstash Redis / Vercel KV
  const redisCfg = getRedisConfig();
  if (redisCfg) {
    await redisCommand(redisCfg, ["SET", REDIS_STATE_KEY, JSON.stringify(normalized)]);
    return { state: normalized, storage: "upstash-redis", warning: "" };
  }

  // 2. Vercel Blob (Ghi đè 1 key cố định — CHỈ 1 lệnh put(), KHÔNG gọi list() hay del()!)
  if (hasBlobToken()) {
    try {
      const created = await put(BLOB_STATE_PATH, JSON.stringify(normalized, null, 2), {
        access: "public",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json; charset=utf-8",
        cacheControlMaxAge: 0
      });
      if (created && created.url) cachedBlobUrl = created.url;
      return { state: normalized, storage: "vercel-blob", warning: "" };
    } catch (err) {
      if (isQuotaOrSuspendedError(err)) {
        return {
          state: normalized,
          storage: "memory-fallback",
          warning:
            "Kho Vercel Blob đang tạm khóa do hết hạn mức miễn phí tháng này (đã lưu tạm trên RAM). Hãy kết nối Upstash Redis miễn phí (500.000 lệnh/tháng) trong Vercel → Storage để đồng bộ vĩnh viễn!"
        };
      }
      throw err;
    }
  }

  return { state: normalized, storage: "memory-fallback", warning: "" };
}

async function applyScheduledTimersIfExpired(state) {
  let next = normalizeState(state);
  let changed = false;
  let autoClosed = false;
  let autoReopened = false;
  const now = Date.now();

  // 1. Hẹn giờ tự động ĐÓNG server (Admin đi ngủ)
  if (!next.enabled && next.autoCloseAt) {
    const closeTs = Date.parse(next.autoCloseAt);
    if (Number.isFinite(closeTs) && now >= closeTs) {
      const keepReopen =
        next.autoReopenAt && Number.isFinite(Date.parse(next.autoReopenAt)) && Date.parse(next.autoReopenAt) > now
          ? next.autoReopenAt
          : "";
      next = normalizeState({
        ...next,
        enabled: true,
        autoCloseAt: "",
        autoReopenAt: keepReopen,
        updatedAt: new Date(closeTs).toISOString()
      });
      changed = true;
      autoClosed = true;
    }
  }

  // 2. Hẹn giờ tự động MỞ lại server
  if (next.enabled && next.autoReopenAt) {
    const reopenTs = Date.parse(next.autoReopenAt);
    if (Number.isFinite(reopenTs) && now >= reopenTs) {
      next = normalizeState({
        ...next,
        enabled: false,
        autoReopenAt: "",
        autoCloseAt: "",
        updatedAt: new Date().toISOString()
      });
      changed = true;
      autoReopened = true;
    }
  }

  if (changed) {
    try {
      await writeStateToStorage(next);
    } catch (err) {
      console.error("[maintenance] scheduled timer write error:", err && err.message ? err.message : err);
    }
  }

  return { state: next, autoClosed, autoReopened };
}

function getExpectedPasscode() {
  const envPass = process.env.ADMIN_PASSCODE;
  return envPass && envPass.trim() ? envPass.trim() : "admin123";
}

export async function OPTIONS() {
  return jsonResponse({ ok: true }, 200);
}

export async function GET() {
  try {
    const readRes = await readStateFromStorage(false);
    const { state, autoClosed, autoReopened } = await applyScheduledTimersIfExpired(readRes.state);
    return jsonResponse({
      ok: true,
      storage: readRes.storage,
      persistent: readRes.storage === "upstash-redis" || readRes.storage === "vercel-blob",
      blobSuspended: Boolean(readRes.suspended),
      autoClosed,
      autoReopened,
      serverTime: new Date().toISOString(),
      state
    });
  } catch (err) {
    console.error("[maintenance] GET error:", err);
    return jsonResponse(
      {
        ok: false,
        error: "Không đọc được trạng thái bảo trì từ server.",
        state: { ...DEFAULT_STATE },
        serverTime: new Date().toISOString()
      },
      500
    );
  }
}

export async function POST(request) {
  try {
    let body = {};
    try {
      body = await request.json();
    } catch (_) {
      return jsonResponse({ ok: false, error: "Dữ liệu gửi lên không hợp lệ (JSON)." }, 400);
    }

    const headerPass = request.headers.get("x-admin-passcode") || "";
    const providedPass = String(headerPass || body.passcode || "").trim();
    const expectedPass = getExpectedPasscode();

    if (!providedPass || providedPass !== expectedPass) {
      return jsonResponse({ ok: false, error: "Sai mã quản trị." }, 401);
    }

    if (body.action === "auth") {
      const readRes = await readStateFromStorage(true);
      const { state } = await applyScheduledTimersIfExpired(readRes.state);
      return jsonResponse({
        ok: true,
        authenticated: true,
        storage: readRes.storage,
        persistent: readRes.storage === "upstash-redis" || readRes.storage === "vercel-blob",
        blobSuspended: Boolean(readRes.suspended),
        serverTime: new Date().toISOString(),
        state
      });
    }

    const incoming = body.state && typeof body.state === "object" ? body.state : body;
    const nextState = normalizeState({
      ...incoming,
      updatedAt: new Date().toISOString()
    });

    if (!nextState.enabled && nextState.autoCloseAt) {
      const closeTs = Date.parse(nextState.autoCloseAt);
      if (!Number.isFinite(closeTs) || closeTs <= Date.now()) {
        return jsonResponse(
          { ok: false, error: "Giờ hẹn tự động đóng server phải lớn hơn thời điểm hiện tại." },
          400
        );
      }
      if (nextState.autoReopenAt) {
        const reopenTs = Date.parse(nextState.autoReopenAt);
        if (!Number.isFinite(reopenTs) || reopenTs <= closeTs) {
          return jsonResponse(
            { ok: false, error: "Giờ tự động mở lại phải sau giờ tự động đóng server." },
            400
          );
        }
      }
    }

    if (nextState.enabled && nextState.autoReopenAt) {
      const ts = Date.parse(nextState.autoReopenAt);
      if (!Number.isFinite(ts) || ts <= Date.now()) {
        return jsonResponse(
          { ok: false, error: "Giờ hẹn tự động mở lại phải lớn hơn thời điểm hiện tại." },
          400
        );
      }
    }

    const saved = await writeStateToStorage(nextState);
    return jsonResponse({
      ok: true,
      storage: saved.storage,
      persistent: saved.storage === "upstash-redis" || saved.storage === "vercel-blob",
      warning: saved.warning || "",
      serverTime: new Date().toISOString(),
      state: saved.state
    });
  } catch (err) {
    console.error("[maintenance] POST error:", err);
    return jsonResponse(
      {
        ok: false,
        error: "Lỗi ghi trạng thái lên Vercel Storage: " + (err && err.message ? err.message : "Unknown error")
      },
      500
    );
  }
}

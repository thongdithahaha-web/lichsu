import { put, list, del } from "@vercel/blob";

const BLOB_PREFIX = "maintenance-v2/";

const DEFAULT_STATE = {
  enabled: false,
  title: "Hệ thống đang bảo trì",
  message: "Trang ôn tập đang được cập nhật dữ liệu và bảo trì. Vui lòng quay lại sau ít phút.",
  eta: "",
  autoReopenAt: "",
  autoCloseAt: "",
  closeNote: "",
  contactUrl: "https://www.facebook.com/lkimlam16511",
  contactLabel: "IB Admin qua Facebook",
  realtimeUrl: "",
  repo: "thongdithahaha-web/lichsu",
  branch: "main",
  updatedAt: "1970-01-01T00:00:00.000Z"
};

let memoryState = null;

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
    contactUrl:
      typeof raw.contactUrl === "string" && raw.contactUrl.trim()
        ? raw.contactUrl.trim().slice(0, 300)
        : DEFAULT_STATE.contactUrl,
    contactLabel:
      typeof raw.contactLabel === "string" && raw.contactLabel.trim()
        ? raw.contactLabel.trim().slice(0, 80)
        : DEFAULT_STATE.contactLabel,
    realtimeUrl: typeof raw.realtimeUrl === "string" ? raw.realtimeUrl.trim().slice(0, 300) : "",
    repo: typeof raw.repo === "string" && raw.repo.trim() ? raw.repo.trim() : DEFAULT_STATE.repo,
    branch: typeof raw.branch === "string" && raw.branch.trim() ? raw.branch.trim() : DEFAULT_STATE.branch,
    updatedAt: typeof raw.updatedAt === "string" && raw.updatedAt ? raw.updatedAt : new Date().toISOString()
  };
}

function hasBlobToken() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function extractVersionTs(pathname, uploadedAt) {
  const m = String(pathname || "").match(/state-(\d+)-/);
  if (m) return Number(m[1]) || 0;
  const t = Date.parse(uploadedAt || "");
  return Number.isFinite(t) ? t : 0;
}

async function readStateFromStorage() {
  if (!hasBlobToken()) {
    return { state: memoryState ? normalizeState(memoryState) : { ...DEFAULT_STATE }, storage: "memory-fallback" };
  }

  try {
    const { blobs } = await list({ prefix: BLOB_PREFIX, limit: 20 });
    if (blobs && blobs.length > 0) {
      const sorted = [...blobs].sort(
        (a, b) => extractVersionTs(b.pathname, b.uploadedAt) - extractVersionTs(a.pathname, a.uploadedAt)
      );
      const latest = sorted[0];
      if (latest && latest.url) {
        const fetched = await fetch(latest.url, { cache: "no-store" });
        if (fetched.ok) {
          const parsed = await fetched.json();
          const state = normalizeState(parsed);
          memoryState = state;
          return { state, storage: "vercel-blob" };
        }
      }
    }
  } catch (err) {
    console.error("[maintenance] blob list/read error:", err && err.message ? err.message : err);
  }

  return { state: memoryState ? normalizeState(memoryState) : { ...DEFAULT_STATE }, storage: "vercel-blob" };
}

async function writeStateToStorage(state) {
  const normalized = normalizeState(state);
  memoryState = normalized;

  if (!hasBlobToken()) {
    return { state: normalized, storage: "memory-fallback" };
  }

  // Immutable unique key per write -> zero CDN stale cache!
  const rand = Math.random().toString(36).slice(2, 8);
  const newPath = BLOB_PREFIX + "state-" + Date.now() + "-" + rand + ".json";

  const created = await put(newPath, JSON.stringify(normalized, null, 2), {
    access: "public",
    addRandomSuffix: false,
    contentType: "application/json; charset=utf-8",
    cacheControlMaxAge: 0
  });

  // Clean up old version blobs so the store stays tiny (keep latest)
  try {
    const { blobs } = await list({ prefix: BLOB_PREFIX, limit: 30 });
    const staleUrls = (blobs || [])
      .filter((b) => b.url !== created.url && b.pathname !== newPath)
      .map((b) => b.url);
    if (staleUrls.length > 0) {
      await del(staleUrls);
    }
  } catch (err) {
    console.error("[maintenance] cleanup old blobs error:", err && err.message ? err.message : err);
  }

  return { state: normalized, storage: "vercel-blob" };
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
    const readRes = await readStateFromStorage();
    const { state, autoClosed, autoReopened } = await applyScheduledTimersIfExpired(readRes.state);
    return jsonResponse({
      ok: true,
      storage: readRes.storage,
      persistent: readRes.storage === "vercel-blob",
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
      const readRes = await readStateFromStorage();
      const { state } = await applyScheduledTimersIfExpired(readRes.state);
      return jsonResponse({
        ok: true,
        authenticated: true,
        storage: readRes.storage,
        persistent: readRes.storage === "vercel-blob",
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
      persistent: saved.storage === "vercel-blob",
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

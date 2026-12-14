import { put, list, get as blobGet } from "@vercel/blob";

const BLOB_PATH = "lekimlam-maintenance-state.json";

const DEFAULT_STATE = {
  enabled: false,
  title: "Hệ thống đang bảo trì",
  message: "Trang ôn tập đang được cập nhật dữ liệu và bảo trì. Vui lòng quay lại sau ít phút.",
  eta: "",
  autoReopenAt: "",
  contactUrl: "https://www.facebook.com/lkimlam16511",
  contactLabel: "IB Admin qua Facebook",
  realtimeUrl: "",
  repo: "thongdithahaha-web/lichsu",
  branch: "main",
  updatedAt: "1970-01-01T00:00:00.000Z"
};

// Warm-instance fallback only when BLOB_READ_WRITE_TOKEN is not yet provisioned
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

function normalizeAutoReopenAt(rawVal) {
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
  const autoReopenAt = enabled ? normalizeAutoReopenAt(raw.autoReopenAt) : "";
  return {
    enabled,
    title: typeof raw.title === "string" && raw.title.trim() ? raw.title.trim().slice(0, 140) : DEFAULT_STATE.title,
    message: typeof raw.message === "string" && raw.message.trim() ? raw.message.trim().slice(0, 1200) : DEFAULT_STATE.message,
    eta: typeof raw.eta === "string" ? raw.eta.trim().slice(0, 180) : "",
    autoReopenAt,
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

async function readStateFromStorage() {
  if (!hasBlobToken()) {
    return { state: memoryState ? normalizeState(memoryState) : { ...DEFAULT_STATE }, storage: "memory-fallback" };
  }

  try {
    if (typeof blobGet === "function") {
      const res = await blobGet(BLOB_PATH, { access: "public", useCache: false });
      if (res && res.statusCode === 200 && res.stream) {
        const text = await new Response(res.stream).text();
        const parsed = JSON.parse(text);
        return { state: normalizeState(parsed), storage: "vercel-blob" };
      }
    }
  } catch (err) {
    // Fall back to list() lookup if blob does not exist yet or SDK signature differs
    console.error("[maintenance] blobGet fallback:", err && err.message ? err.message : err);
  }

  try {
    const { blobs } = await list({ prefix: BLOB_PATH, limit: 5 });
    const exact = (blobs || []).find((b) => b.pathname === BLOB_PATH) || (blobs || [])[0];
    if (exact && exact.url) {
      const sep = exact.url.includes("?") ? "&" : "?";
      const fetched = await fetch(exact.url + sep + "_t=" + Date.now(), { cache: "no-store" });
      if (fetched.ok) {
        const parsed = await fetched.json();
        return { state: normalizeState(parsed), storage: "vercel-blob" };
      }
    }
  } catch (err) {
    console.error("[maintenance] blob list read error:", err && err.message ? err.message : err);
  }

  return { state: memoryState ? normalizeState(memoryState) : { ...DEFAULT_STATE }, storage: "vercel-blob" };
}

async function writeStateToStorage(state) {
  const normalized = normalizeState(state);
  memoryState = normalized;

  if (!hasBlobToken()) {
    return { state: normalized, storage: "memory-fallback" };
  }

  await put(BLOB_PATH, JSON.stringify(normalized, null, 2), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json; charset=utf-8",
    cacheControlMaxAge: 0
  });

  return { state: normalized, storage: "vercel-blob" };
}

async function applyAutoReopenIfExpired(state) {
  if (!state.enabled || !state.autoReopenAt) return { state, autoReopened: false };
  const reopenTs = Date.parse(state.autoReopenAt);
  if (!Number.isFinite(reopenTs) || Date.now() < reopenTs) {
    return { state, autoReopened: false };
  }

  const unlocked = normalizeState({
    ...state,
    enabled: false,
    autoReopenAt: "",
    updatedAt: new Date().toISOString()
  });

  try {
    await writeStateToStorage(unlocked);
  } catch (err) {
    console.error("[maintenance] auto-reopen write error:", err && err.message ? err.message : err);
  }

  return { state: unlocked, autoReopened: true };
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
    const { state, autoReopened } = await applyAutoReopenIfExpired(readRes.state);
    return jsonResponse({
      ok: true,
      storage: readRes.storage,
      persistent: readRes.storage === "vercel-blob",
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
      const { state } = await applyAutoReopenIfExpired(readRes.state);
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

    // If admin turns on maintenance with a past autoReopenAt, clear autoReopenAt so it doesn't immediately unlock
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

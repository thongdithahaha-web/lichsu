import { put, del } from "@vercel/blob";
import { resolveAnyMusicLink } from "./audio.js";

const CMS_BLOB_PATH = "state/cms.json";
const CMS_REDIS_KEY = "lekimlam:cms:v1";
const CMS_READ_CACHE_TTL_MS = 20000;
const MUSIC_PREFIX = "music-uploads/";
const VALID_BUILTIN_MUSIC_IDS = ["jingle-bells", "we-wish", "silent-night", "starlight-waltz"];

const DEFAULT_CMS = {
  questions: {
    overrides: {},
    deleted: [],
    added: {
      su: [],
      congnghe: [],
      sinh: [],
      ly: [],
      hoa: [],
      anh: []
    },
    updatedAt: "1970-01-01T00:00:00.000Z"
  },
  music: {
    tracks: [],
    defaultTrackId: "",
    deletedBuiltins: [],
    builtinRenames: {},
    updatedAt: "1970-01-01T00:00:00.000Z"
  },
  siteControl: {
    siteLocked: false,
    sitePassword: "",
    siteLockTitle: "Khu vực ôn tập được bảo vệ",
    siteLockMessage: "Vui lòng nhập mật khẩu do Admin Lê Kim Lâm DEV cấp để mở khóa trang web.",
    hide3dViewBtn: false,
    hideMusicControls: false,
    hideContactWidget: false,
    hideSnowmanBubble: false,
    announcementText: "",
    hiddenSubjects: [],
    lockedSubjects: {},
    hiddenGroups: [],
    lockedGroups: {},
    updatedAt: "1970-01-01T00:00:00.000Z"
  }
};

let memoryCms = null;
let memoryCmsFetchedAt = 0;
let cachedCmsBlobUrl = "";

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

function getDeterministicBlobUrl(pathname) {
  if (cachedCmsBlobUrl) return cachedCmsBlobUrl;
  const token = String(process.env.BLOB_READ_WRITE_TOKEN || "").trim();
  const m = token.match(/^vercel_blob_rw_([a-zA-Z0-9]+)_/);
  if (!m) return "";
  return "https://" + m[1].toLowerCase() + ".public.blob.vercel-storage.com/" + pathname;
}

function isQuotaOrSuspendedError(err) {
  const msg = String((err && err.message) || err || "").toLowerCase();
  return msg.includes("suspended") || msg.includes("quota") || msg.includes("limit") || msg.includes("403");
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, X-Admin-Passcode, X-File-Name, X-Track-Title, X-Track-Artist, X-Set-Default"
    }
  });
}

function getExpectedPasscode() {
  const envPass = process.env.ADMIN_PASSCODE;
  return envPass && envPass.trim() ? envPass.trim() : "Lam*2025";
}

function hasBlobToken() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function normalizeCms(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const qSrc = src.questions && typeof src.questions === "object" ? src.questions : {};
  const mSrc = src.music && typeof src.music === "object" ? src.music : {};
  const addedSrc = qSrc.added && typeof qSrc.added === "object" ? qSrc.added : {};

  const added = {};
  for (const subj of ["su", "congnghe", "sinh", "ly", "hoa", "anh"]) {
    added[subj] = Array.isArray(addedSrc[subj]) ? addedSrc[subj] : [];
  }
  // Preserve any future subject keys
  for (const k of Object.keys(addedSrc)) {
    if (!added[k] && Array.isArray(addedSrc[k])) added[k] = addedSrc[k];
  }

  const tracks = Array.isArray(mSrc.tracks)
    ? mSrc.tracks.filter((t) => t && typeof t === "object" && t.id && t.url)
    : [];

  const deletedBuiltins = Array.isArray(mSrc.deletedBuiltins)
    ? Array.from(new Set(mSrc.deletedBuiltins.map(String).filter((id) => VALID_BUILTIN_MUSIC_IDS.includes(id))))
    : [];

  const builtinRenames = {};
  if (mSrc.builtinRenames && typeof mSrc.builtinRenames === "object") {
    for (const id of VALID_BUILTIN_MUSIC_IDS) {
      if (typeof mSrc.builtinRenames[id] === "string" && mSrc.builtinRenames[id].trim()) {
        builtinRenames[id] = mSrc.builtinRenames[id].trim().slice(0, 120);
      }
    }
  }

  const scSrc = src.siteControl && typeof src.siteControl === "object" ? src.siteControl : {};
  const cleanPassMap = (obj) => {
    const out = {};
    if (obj && typeof obj === "object" && !Array.isArray(obj)) {
      for (const [k, v] of Object.entries(obj)) {
        const key = String(k || "").trim().slice(0, 80);
        const pass = String(v || "").trim().slice(0, 120);
        if (key && pass) out[key] = pass;
      }
    }
    return out;
  };

  return {
    questions: {
      overrides: qSrc.overrides && typeof qSrc.overrides === "object" ? qSrc.overrides : {},
      deleted: Array.isArray(qSrc.deleted) ? Array.from(new Set(qSrc.deleted.map(String))) : [],
      added,
      updatedAt: typeof qSrc.updatedAt === "string" ? qSrc.updatedAt : DEFAULT_CMS.questions.updatedAt
    },
    music: {
      tracks,
      defaultTrackId: typeof mSrc.defaultTrackId === "string" ? mSrc.defaultTrackId : "",
      deletedBuiltins,
      builtinRenames,
      updatedAt: typeof mSrc.updatedAt === "string" ? mSrc.updatedAt : DEFAULT_CMS.music.updatedAt
    },
    siteControl: {
      siteLocked: Boolean(scSrc.siteLocked),
      sitePassword: String(scSrc.sitePassword || "").trim().slice(0, 120),
      siteLockTitle: String(scSrc.siteLockTitle || DEFAULT_CMS.siteControl.siteLockTitle).trim().slice(0, 120) || DEFAULT_CMS.siteControl.siteLockTitle,
      siteLockMessage: String(scSrc.siteLockMessage || DEFAULT_CMS.siteControl.siteLockMessage).trim().slice(0, 500) || DEFAULT_CMS.siteControl.siteLockMessage,
      hide3dViewBtn: Boolean(scSrc.hide3dViewBtn),
      hideMusicControls: Boolean(scSrc.hideMusicControls),
      hideContactWidget: Boolean(scSrc.hideContactWidget),
      hideSnowmanBubble: Boolean(scSrc.hideSnowmanBubble),
      announcementText: String(scSrc.announcementText || "").trim().slice(0, 400),
      hiddenSubjects: Array.isArray(scSrc.hiddenSubjects) ? Array.from(new Set(scSrc.hiddenSubjects.map((s) => String(s).trim()).filter(Boolean))) : [],
      lockedSubjects: cleanPassMap(scSrc.lockedSubjects),
      hiddenGroups: Array.isArray(scSrc.hiddenGroups) ? Array.from(new Set(scSrc.hiddenGroups.map((s) => String(s).trim()).filter(Boolean))) : [],
      lockedGroups: cleanPassMap(scSrc.lockedGroups),
      updatedAt: typeof scSrc.updatedAt === "string" ? scSrc.updatedAt : DEFAULT_CMS.siteControl.updatedAt
    }
  };
}

async function readCmsFromStorage(forceFresh = false) {
  if (!forceFresh && memoryCms && Date.now() - memoryCmsFetchedAt < CMS_READ_CACHE_TTL_MS) {
    const storageName = getRedisConfig() ? "upstash-redis" : hasBlobToken() ? "vercel-blob" : "memory-fallback";
    return { cms: normalizeCms(memoryCms), storage: storageName };
  }

  // 1. Ưu tiên Upstash Redis / Vercel KV (500.000 lệnh miễn phí/tháng)
  const redisCfg = getRedisConfig();
  if (redisCfg) {
    try {
      const raw = await redisCommand(redisCfg, ["GET", CMS_REDIS_KEY]);
      if (raw && typeof raw === "string") {
        const cms = normalizeCms(JSON.parse(raw));
        memoryCms = cms;
        memoryCmsFetchedAt = Date.now();
        return { cms, storage: "upstash-redis" };
      }
      memoryCmsFetchedAt = Date.now();
      return {
        cms: memoryCms ? normalizeCms(memoryCms) : normalizeCms(DEFAULT_CMS),
        storage: "upstash-redis"
      };
    } catch (err) {
      console.error("[cms] redis read error:", err && err.message ? err.message : err);
    }
  }

  // 2. Vercel Blob (Đọc trực tiếp URL cố định — 0 lệnh list()!)
  if (hasBlobToken()) {
    const directUrl = getDeterministicBlobUrl(CMS_BLOB_PATH);
    if (directUrl) {
      try {
        const fetched = await fetch(directUrl + "?_t=" + Date.now(), { cache: "no-store" });
        if (fetched.ok) {
          const parsed = await fetched.json();
          const cms = normalizeCms(parsed);
          memoryCms = cms;
          memoryCmsFetchedAt = Date.now();
          return { cms, storage: "vercel-blob" };
        }
      } catch (err) {
        console.error("[cms] blob direct read error:", err && err.message ? err.message : err);
      }
    }
  }

  return {
    cms: memoryCms ? normalizeCms(memoryCms) : normalizeCms(DEFAULT_CMS),
    storage: "memory-fallback"
  };
}

async function writeCmsToStorage(cmsData) {
  const normalized = normalizeCms(cmsData);
  memoryCms = normalized;
  memoryCmsFetchedAt = Date.now();

  // 1. Ưu tiên Upstash Redis / Vercel KV
  const redisCfg = getRedisConfig();
  if (redisCfg) {
    await redisCommand(redisCfg, ["SET", CMS_REDIS_KEY, JSON.stringify(normalized)]);
    return { cms: normalized, storage: "upstash-redis" };
  }

  // 2. Vercel Blob (Ghi đè 1 key cố định — CHỈ 1 lệnh put(), KHÔNG gọi list()!)
  if (hasBlobToken()) {
    try {
      const created = await put(CMS_BLOB_PATH, JSON.stringify(normalized, null, 2), {
        access: "public",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json; charset=utf-8",
        cacheControlMaxAge: 0
      });
      if (created && created.url) cachedCmsBlobUrl = created.url;
      return { cms: normalized, storage: "vercel-blob" };
    } catch (err) {
      if (isQuotaOrSuspendedError(err)) {
        throw new Error(
          "Kho Vercel Blob đang tạm khóa do hết hạn mức miễn phí tháng này. Hãy gắn Upstash Redis (miễn phí 500.000 lệnh/tháng) trong Vercel → Storage để lưu câu hỏi & cấu hình ngay lập tức."
        );
      }
      throw err;
    }
  }

  return { cms: normalized, storage: "memory-fallback" };
}

function sanitizeFileName(name) {
  const base = String(name || "audio.mp3")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return base || "audio.mp3";
}

function sanitizeQuestion(q, fallbackSubject) {
  if (!q || typeof q !== "object") return null;
  const id = String(q.id || "").trim();
  if (!id) return null;
  const type = q.type === "tf" ? "tf" : q.type === "short" ? "short" : "mcq";

  const out = {
    id,
    type,
    numberLabel: String(q.numberLabel || "Câu mới").trim().slice(0, 60),
    partShort: String(q.partShort || (type === "tf" ? "Đúng / Sai" : type === "short" ? "Trả lời ngắn" : "Trắc nghiệm")).trim().slice(0, 120),
    part: String(q.part || q.partShort || "").trim().slice(0, 200),
    explanation: String(q.explanation || "").trim().slice(0, 2500),
    sourceTitle: String(q.sourceTitle || "").trim().slice(0, 200),
    sourceText: String(q.sourceText || "").trim().slice(0, 6000),
    audioTitle: String(q.audioTitle || "").trim().slice(0, 200),
    audioScript: String(q.audioScript || "").trim().slice(0, 6000),
    audioDriveId: String(q.audioDriveId || "").trim().slice(0, 120),
    audioUrl: String(q.audioUrl || "").trim().slice(0, 600),
    allowHtmlOptions: Boolean(q.allowHtmlOptions)
  };

  if (q.testGroup) out.testGroup = String(q.testGroup).trim().slice(0, 40);
  if (q.svgHtml) out.svgHtml = String(q.svgHtml);
  if (q.table) out.table = q.table;
  if (q.prompt) out.prompt = String(q.prompt).trim().slice(0, 500);

  if (type === "mcq") {
    out.question = String(q.question || "").trim().slice(0, 2000);
    const rawOpts = Array.isArray(q.options) ? q.options : [];
    const keys = ["A", "B", "C", "D"];
    out.options = keys.map((k, idx) => {
      const found = rawOpts.find((o) => o && o.key === k) || rawOpts[idx] || {};
      return { key: k, text: String(found.text || "").trim().slice(0, 1000) };
    });
    out.correctKey = keys.includes(q.correctKey) ? q.correctKey : "A";
  } else if (type === "tf") {
    out.lead = String(q.lead || q.question || "").trim().slice(0, 2000);
    const rawItems = Array.isArray(q.items) ? q.items : [];
    const labels = ["a)", "b)", "c)", "d)"];
    out.items = labels.map((lbl, idx) => {
      const it = rawItems[idx] || {};
      return {
        label: String(it.label || lbl).trim().slice(0, 10),
        statement: String(it.statement || "").trim().slice(0, 1500),
        answer: it.answer === "S" ? "S" : "Đ",
        explanation: String(it.explanation || "").trim().slice(0, 1000)
      };
    });
  } else {
    out.question = String(q.question || "").trim().slice(0, 2000);
    const rawAcc = Array.isArray(q.acceptedAnswers)
      ? q.acceptedAnswers
      : String(q.acceptedAnswers || "")
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean);
    out.acceptedAnswers = rawAcc.map((s) => String(s).trim()).filter(Boolean).slice(0, 15);
    out.displayAnswer = String(q.displayAnswer || out.acceptedAnswers[0] || "").trim().slice(0, 500);
    out.placeholder = String(q.placeholder || (fallbackSubject === "anh" ? "Nhập đáp án tiếng Anh..." : "Nhập đáp án...")).trim().slice(0, 120);
  }

  return out;
}

export async function OPTIONS() {
  return jsonResponse({ ok: true }, 200);
}

export async function GET() {
  try {
    const res = await readCmsFromStorage();
    return jsonResponse({
      ok: true,
      storage: res.storage,
      persistent: res.storage === "upstash-redis" || res.storage === "vercel-blob",
      serverTime: new Date().toISOString(),
      cms: res.cms
    });
  } catch (err) {
    console.error("[cms] GET error:", err);
    return jsonResponse({ ok: false, error: "Không tải được dữ liệu CMS.", cms: DEFAULT_CMS }, 500);
  }
}

export async function POST(request) {
  try {
    const headerPass = request.headers.get("x-admin-passcode") || "";
    const contentType = (request.headers.get("content-type") || "").toLowerCase();

    // Direct binary audio upload (for files <= 4 MB, zero client-SDK dependency!)
    if (!contentType.includes("application/json")) {
      const providedPass = String(headerPass).trim();
      if (!providedPass || providedPass !== getExpectedPasscode()) {
        return jsonResponse({ ok: false, error: "Sai mã quản trị." }, 401);
      }
      if (!hasBlobToken()) {
        return jsonResponse({ ok: false, error: "Chưa cấu hình BLOB_READ_WRITE_TOKEN trên Vercel." }, 500);
      }

      const rawName = decodeURIComponent(request.headers.get("x-file-name") || "music.mp3");
      const safeName = sanitizeFileName(rawName);
      const trackTitle = decodeURIComponent(request.headers.get("x-track-title") || "").trim() || rawName.replace(/\.[^.]+$/, "");
      const trackArtist = decodeURIComponent(request.headers.get("x-track-artist") || "").trim() || "Lê Kim Lâm DEV";
      const setDefault = request.headers.get("x-set-default") === "1";

      const arrayBuf = await request.arrayBuffer();
      if (!arrayBuf || arrayBuf.byteLength === 0) {
        return jsonResponse({ ok: false, error: "File âm thanh trống." }, 400);
      }

      const blobPath = MUSIC_PREFIX + Date.now() + "-" + safeName;
      const uploaded = await put(blobPath, arrayBuf, {
        access: "public",
        addRandomSuffix: true,
        contentType: contentType && contentType.startsWith("audio/") ? contentType : "audio/mpeg",
        cacheControlMaxAge: 31536000
      });

      const current = (await readCmsFromStorage(true)).cms;
      const track = {
        id: "trk-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        title: trackTitle.slice(0, 120),
        artist: trackArtist.slice(0, 100),
        url: uploaded.url,
        pathname: uploaded.pathname,
        size: arrayBuf.byteLength,
        contentType: uploaded.contentType || contentType || "audio/mpeg",
        enabled: true,
        uploadedAt: new Date().toISOString()
      };

      current.music.tracks.unshift(track);
      if (setDefault || !current.music.defaultTrackId) {
        current.music.defaultTrackId = track.id;
      }
      current.music.updatedAt = new Date().toISOString();

      const saved = await writeCmsToStorage(current);
      return jsonResponse({
        ok: true,
        storage: saved.storage,
        persistent: saved.storage === "upstash-redis" || saved.storage === "vercel-blob",
        track,
        cms: saved.cms
      });
    }

    // Standard JSON CMS actions
    let body = {};
    try {
      body = await request.json();
    } catch (_) {
      return jsonResponse({ ok: false, error: "JSON không hợp lệ." }, 400);
    }

    const providedPass = String(headerPass || body.passcode || "").trim();
    if (!providedPass || providedPass !== getExpectedPasscode()) {
      return jsonResponse({ ok: false, error: "Sai mã quản trị." }, 401);
    }

    const action = String(body.action || "").trim();
    const current = (await readCmsFromStorage(true)).cms;
    const nowIso = new Date().toISOString();

    if (action === "save_question") {
      const subjectId = String(body.subjectId || "").trim();
      if (!subjectId) return jsonResponse({ ok: false, error: "Thiếu mã môn học." }, 400);
      const q = sanitizeQuestion(body.question, subjectId);
      if (!q) return jsonResponse({ ok: false, error: "Dữ liệu câu hỏi không hợp lệ." }, 400);

      if (!Array.isArray(current.questions.added[subjectId])) {
        current.questions.added[subjectId] = [];
      }

      const existingAddedIdx = current.questions.added[subjectId].findIndex((item) => item && item.id === q.id);
      if (body.isNew || existingAddedIdx !== -1) {
        if (existingAddedIdx !== -1) {
          current.questions.added[subjectId][existingAddedIdx] = q;
        } else {
          current.questions.added[subjectId].push(q);
        }
      } else {
        current.questions.overrides[q.id] = q;
      }
      current.questions.deleted = current.questions.deleted.filter((id) => id !== q.id);
      current.questions.updatedAt = nowIso;

      const saved = await writeCmsToStorage(current);
      return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "vercel-blob", question: q, cms: saved.cms });
    }

    if (action === "delete_question") {
      const subjectId = String(body.subjectId || "").trim();
      const questionId = String(body.questionId || "").trim();
      if (!questionId) return jsonResponse({ ok: false, error: "Thiếu questionId." }, 400);

      let removedFromAdded = false;
      if (subjectId && Array.isArray(current.questions.added[subjectId])) {
        const before = current.questions.added[subjectId].length;
        current.questions.added[subjectId] = current.questions.added[subjectId].filter((q) => q && q.id !== questionId);
        removedFromAdded = current.questions.added[subjectId].length < before;
      }
      delete current.questions.overrides[questionId];
      if (!removedFromAdded && !current.questions.deleted.includes(questionId)) {
        current.questions.deleted.push(questionId);
      }
      current.questions.updatedAt = nowIso;

      const saved = await writeCmsToStorage(current);
      return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "vercel-blob", cms: saved.cms });
    }

    if (action === "restore_question") {
      const questionId = String(body.questionId || "").trim();
      if (!questionId) return jsonResponse({ ok: false, error: "Thiếu questionId." }, 400);
      delete current.questions.overrides[questionId];
      current.questions.deleted = current.questions.deleted.filter((id) => id !== questionId);
      current.questions.updatedAt = nowIso;

      const saved = await writeCmsToStorage(current);
      return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "vercel-blob", cms: saved.cms });
    }

    if (action === "restore_subject") {
      const subjectId = String(body.subjectId || "").trim();
      const baseIds = Array.isArray(body.baseIds) ? body.baseIds.map(String) : [];
      const baseSet = new Set(baseIds);
      if (subjectId && Array.isArray(current.questions.added[subjectId])) {
        current.questions.added[subjectId] = [];
      }
      for (const id of baseIds) {
        delete current.questions.overrides[id];
      }
      current.questions.deleted = current.questions.deleted.filter((id) => !baseSet.has(id));
      current.questions.updatedAt = nowIso;

      const saved = await writeCmsToStorage(current);
      return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "vercel-blob", cms: saved.cms });
    }

    if (action === "resolve_music_link") {
      const rawUrl = String(body.url || "").trim();
      const resolved = await resolveAnyMusicLink(rawUrl);
      return jsonResponse(resolved, resolved.ok ? 200 : 400);
    }

    if (action === "add_music_track") {
      let t = body.track || {};
      if (!t.url || typeof t.url !== "string") {
        return jsonResponse({ ok: false, error: "Thiếu URL file âm thanh." }, 400);
      }
      if (body.resolveLink || t.sourceType === "web") {
        const resolved = await resolveAnyMusicLink(t.url);
        if (!resolved.ok) {
          return jsonResponse({ ok: false, error: resolved.error || "Không thể phân tích link nhạc này." }, 400);
        }
        t = {
          ...resolved.track,
          ...t,
          url: resolved.track.url,
          sourceUrl: resolved.track.sourceUrl || t.url,
          sourceType: resolved.track.sourceType,
          embedId: resolved.track.embedId || "",
          title: t.title && String(t.title).trim() ? t.title : resolved.track.title,
          artist: t.artist && String(t.artist).trim() ? t.artist : resolved.track.artist,
          contentType: resolved.track.contentType || t.contentType || "audio/mpeg",
          providerLabel: resolved.track.providerLabel || ""
        };
      }
      const allowedTypes = new Set(["audio", "blob", "youtube", "soundcloud", "drive"]);
      const srcType = allowedTypes.has(t.sourceType) ? t.sourceType : (String(t.url).includes(".blob.vercel-storage.com") ? "blob" : "audio");
      const track = {
        id: String(t.id || "trk-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6)),
        title: String(t.title || "Nhạc mới").trim().slice(0, 120),
        artist: String(t.artist || "Lê Kim Lâm DEV").trim().slice(0, 100),
        url: t.url.trim().slice(0, 800),
        sourceUrl: String(t.sourceUrl || t.url || "").trim().slice(0, 800),
        sourceType: srcType,
        embedId: String(t.embedId || "").trim().slice(0, 120),
        providerLabel: String(t.providerLabel || "").trim().slice(0, 60),
        pathname: String(t.pathname || "").trim().slice(0, 300),
        size: Number(t.size) || 0,
        contentType: String(t.contentType || "audio/mpeg").trim().slice(0, 80),
        enabled: true,
        uploadedAt: nowIso
      };
      current.music.tracks.unshift(track);
      if (body.setDefault || !current.music.defaultTrackId) {
        current.music.defaultTrackId = track.id;
      }
      current.music.updatedAt = nowIso;

      const saved = await writeCmsToStorage(current);
      return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "upstash-redis" || saved.storage === "vercel-blob", track, cms: saved.cms });
    }

    if (action === "update_music_track") {
      const trackId = String(body.trackId || "").trim();
      if (body.clearDefault) {
        current.music.defaultTrackId = "";
        current.music.updatedAt = nowIso;
        const saved = await writeCmsToStorage(current);
        return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "vercel-blob", cms: saved.cms });
      }
      const target = current.music.tracks.find((t) => t.id === trackId);
      if (!target) return jsonResponse({ ok: false, error: "Không tìm thấy bài nhạc." }, 404);

      if (typeof body.title === "string" && body.title.trim()) target.title = body.title.trim().slice(0, 120);
      if (typeof body.artist === "string") target.artist = body.artist.trim().slice(0, 100);
      if (typeof body.enabled === "boolean") target.enabled = body.enabled;
      if (body.setDefault === true) current.music.defaultTrackId = target.id;
      current.music.updatedAt = nowIso;

      const saved = await writeCmsToStorage(current);
      return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "vercel-blob", cms: saved.cms });
    }

    if (action === "delete_music_track") {
      const trackId = String(body.trackId || "").trim();
      const target = current.music.tracks.find((t) => t.id === trackId);
      if (!target) return jsonResponse({ ok: false, error: "Không tìm thấy bài nhạc." }, 404);

      // Delete the actual MP3 file from Vercel Blob if it's stored on Vercel Blob
      if (hasBlobToken() && target.url && target.url.includes(".blob.vercel-storage.com")) {
        try {
          await del(target.url);
        } catch (err) {
          console.error("[cms] delete audio blob error:", err && err.message ? err.message : err);
        }
      }

      current.music.tracks = current.music.tracks.filter((t) => t.id !== trackId);
      if (current.music.defaultTrackId === trackId) {
        current.music.defaultTrackId = current.music.tracks[0] ? current.music.tracks[0].id : "";
      }
      current.music.updatedAt = nowIso;

      const saved = await writeCmsToStorage(current);
      return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "vercel-blob", cms: saved.cms });
    }

    if (action === "delete_builtin_music") {
      const builtinId = String(body.builtinId || "").trim();
      if (!VALID_BUILTIN_MUSIC_IDS.includes(builtinId)) {
        return jsonResponse({ ok: false, error: "Mã nhạc hệ thống không hợp lệ." }, 400);
      }
      if (!current.music.deletedBuiltins.includes(builtinId)) {
        current.music.deletedBuiltins.push(builtinId);
      }
      if (current.music.defaultTrackId === "box:" + builtinId) {
        if (current.music.tracks[0]) {
          current.music.defaultTrackId = current.music.tracks[0].id;
        } else {
          const nextBuiltin = VALID_BUILTIN_MUSIC_IDS.find((id) => !current.music.deletedBuiltins.includes(id));
          current.music.defaultTrackId = nextBuiltin ? "box:" + nextBuiltin : "";
        }
      }
      current.music.updatedAt = nowIso;
      const saved = await writeCmsToStorage(current);
      return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "vercel-blob", cms: saved.cms });
    }

    if (action === "delete_all_builtins") {
      current.music.deletedBuiltins = [...VALID_BUILTIN_MUSIC_IDS];
      if (String(current.music.defaultTrackId || "").startsWith("box:")) {
        current.music.defaultTrackId = current.music.tracks[0] ? current.music.tracks[0].id : "";
      }
      current.music.updatedAt = nowIso;
      const saved = await writeCmsToStorage(current);
      return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "vercel-blob", cms: saved.cms });
    }

    if (action === "restore_builtin_music") {
      if (body.restoreAll) {
        current.music.deletedBuiltins = [];
      } else {
        const builtinId = String(body.builtinId || "").trim();
        if (!VALID_BUILTIN_MUSIC_IDS.includes(builtinId)) {
          return jsonResponse({ ok: false, error: "Mã nhạc hệ thống không hợp lệ." }, 400);
        }
        current.music.deletedBuiltins = current.music.deletedBuiltins.filter((id) => id !== builtinId);
      }
      current.music.updatedAt = nowIso;
      const saved = await writeCmsToStorage(current);
      return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "vercel-blob", cms: saved.cms });
    }

    if (action === "rename_builtin_music") {
      const builtinId = String(body.builtinId || "").trim();
      const title = String(body.title || "").trim().slice(0, 120);
      if (!VALID_BUILTIN_MUSIC_IDS.includes(builtinId)) {
        return jsonResponse({ ok: false, error: "Mã nhạc hệ thống không hợp lệ." }, 400);
      }
      if (title) {
        current.music.builtinRenames[builtinId] = title;
      } else {
        delete current.music.builtinRenames[builtinId];
      }
      current.music.updatedAt = nowIso;
      const saved = await writeCmsToStorage(current);
      return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "vercel-blob", cms: saved.cms });
    }

    if (action === "set_default_builtin_music") {
      const builtinId = String(body.builtinId || "").trim();
      if (!VALID_BUILTIN_MUSIC_IDS.includes(builtinId)) {
        return jsonResponse({ ok: false, error: "Mã nhạc hệ thống không hợp lệ." }, 400);
      }
      current.music.deletedBuiltins = current.music.deletedBuiltins.filter((id) => id !== builtinId);
      current.music.defaultTrackId = "box:" + builtinId;
      current.music.updatedAt = nowIso;
      const saved = await writeCmsToStorage(current);
      return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "vercel-blob", cms: saved.cms });
    }

    if (action === "save_site_control") {
      const patch = body.siteControl && typeof body.siteControl === "object" ? body.siteControl : {};
      const merged = normalizeCms({ ...current, siteControl: { ...(current.siteControl || {}), ...patch, updatedAt: nowIso } });
      current.siteControl = merged.siteControl;
      const saved = await writeCmsToStorage(current);
      return jsonResponse({ ok: true, storage: saved.storage, persistent: saved.storage === "upstash-redis" || saved.storage === "vercel-blob", cms: saved.cms });
    }

    return jsonResponse({ ok: false, error: "Action không hợp lệ: " + action }, 400);
  } catch (err) {
    console.error("[cms] POST error:", err);
    return jsonResponse(
      { ok: false, error: "Lỗi lưu dữ liệu lên Vercel Blob: " + (err && err.message ? err.message : "Unknown") },
      500
    );
  }
}

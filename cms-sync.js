/**
 * CMS Sync Engine for Lê Kim Lâm DEV (Questions Editor + Permanent Vercel Blob Music Library)
 * Persists permanently in Vercel Blob via /api/cms and /api/music-upload.
 */
(function (global) {
  "use strict";

  const CMS_CACHE_KEY = "s10_cms_state_cache_v1";
  const CMS_CHANNEL = "s10_cms_channel_v1";
  const DIRECT_UPLOAD_LIMIT_BYTES = 4 * 1024 * 1024; // 4 MB direct; >4 MB uses Vercel Blob client upload (up to 50 MB)

  const SYSTEM_MUSIC_TRACKS = [
    { id: "jingle-bells", defaultTitle: "Jingle Bells (Hộp nhạc)", artist: "Hệ thống • Hộp nhạc Giáng Sinh" },
    { id: "we-wish", defaultTitle: "We Wish You (Hộp nhạc)", artist: "Hệ thống • Hộp nhạc Giáng Sinh" },
    { id: "silent-night", defaultTitle: "Silent Night (Hộp nhạc)", artist: "Hệ thống • Hộp nhạc Giáng Sinh" },
    { id: "starlight-waltz", defaultTitle: "Starlight Waltz (Hộp nhạc)", artist: "Hệ thống • Hộp nhạc Giáng Sinh" }
  ];

  const EMPTY_CMS = {
    questions: {
      overrides: {},
      deleted: [],
      added: { su: [], congnghe: [], sinh: [], ly: [], hoa: [], anh: [] },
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

  let baseSnapshot = null;
  let lastCms = null;

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function snapshotBaseSubjects() {
    if (baseSnapshot) return baseSnapshot;
    const store = global.SUBJECT_DATA || {};
    const snap = {};
    Object.keys(store).forEach((id) => {
      if (store[id] && Array.isArray(store[id].questions)) {
        snap[id] = deepClone(store[id].questions);
      }
    });
    baseSnapshot = snap;
    return baseSnapshot;
  }

  function getBaseQuestions(subjectId) {
    const snap = snapshotBaseSubjects();
    return snap[subjectId] ? deepClone(snap[subjectId]) : [];
  }

  function cleanPassMap(obj) {
    const out = {};
    if (obj && typeof obj === "object" && !Array.isArray(obj)) {
      Object.keys(obj).forEach((k) => {
        const key = String(k || "").trim().slice(0, 80);
        const pass = String(obj[k] || "").trim().slice(0, 120);
        if (key && pass) out[key] = pass;
      });
    }
    return out;
  }

  function normalizeCms(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    const qSrc = src.questions && typeof src.questions === "object" ? src.questions : {};
    const mSrc = src.music && typeof src.music === "object" ? src.music : {};
    const scSrc = src.siteControl && typeof src.siteControl === "object" ? src.siteControl : {};
    const addedSrc = qSrc.added && typeof qSrc.added === "object" ? qSrc.added : {};
    const added = { su: [], congnghe: [], sinh: [], ly: [], hoa: [], anh: [] };
    Object.keys(addedSrc).forEach((k) => {
      if (Array.isArray(addedSrc[k])) added[k] = addedSrc[k];
    });
    return {
      questions: {
        overrides: qSrc.overrides && typeof qSrc.overrides === "object" ? qSrc.overrides : {},
        deleted: Array.isArray(qSrc.deleted) ? qSrc.deleted.map(String) : [],
        added,
        updatedAt: typeof qSrc.updatedAt === "string" ? qSrc.updatedAt : EMPTY_CMS.questions.updatedAt
      },
      music: {
        tracks: Array.isArray(mSrc.tracks) ? mSrc.tracks.filter((t) => t && t.id && t.url) : [],
        defaultTrackId: typeof mSrc.defaultTrackId === "string" ? mSrc.defaultTrackId : "",
        deletedBuiltins: Array.isArray(mSrc.deletedBuiltins) ? Array.from(new Set(mSrc.deletedBuiltins.map(String))) : [],
        builtinRenames: mSrc.builtinRenames && typeof mSrc.builtinRenames === "object" ? mSrc.builtinRenames : {},
        updatedAt: typeof mSrc.updatedAt === "string" ? mSrc.updatedAt : EMPTY_CMS.music.updatedAt
      },
      siteControl: {
        siteLocked: Boolean(scSrc.siteLocked),
        sitePassword: String(scSrc.sitePassword || "").trim().slice(0, 120),
        siteLockTitle: String(scSrc.siteLockTitle || EMPTY_CMS.siteControl.siteLockTitle).trim().slice(0, 120) || EMPTY_CMS.siteControl.siteLockTitle,
        siteLockMessage: String(scSrc.siteLockMessage || EMPTY_CMS.siteControl.siteLockMessage).trim().slice(0, 500) || EMPTY_CMS.siteControl.siteLockMessage,
        hide3dViewBtn: Boolean(scSrc.hide3dViewBtn),
        hideMusicControls: Boolean(scSrc.hideMusicControls),
        hideContactWidget: Boolean(scSrc.hideContactWidget),
        hideSnowmanBubble: Boolean(scSrc.hideSnowmanBubble),
        announcementText: String(scSrc.announcementText || "").trim().slice(0, 400),
        hiddenSubjects: Array.isArray(scSrc.hiddenSubjects) ? Array.from(new Set(scSrc.hiddenSubjects.map((s) => String(s).trim()).filter(Boolean))) : [],
        lockedSubjects: cleanPassMap(scSrc.lockedSubjects),
        hiddenGroups: Array.isArray(scSrc.hiddenGroups) ? Array.from(new Set(scSrc.hiddenGroups.map((s) => String(s).trim()).filter(Boolean))) : [],
        lockedGroups: cleanPassMap(scSrc.lockedGroups),
        updatedAt: typeof scSrc.updatedAt === "string" ? scSrc.updatedAt : EMPTY_CMS.siteControl.updatedAt
      }
    };
  }

  function saveCache(cms, broadcast) {
    const norm = normalizeCms(cms);
    lastCms = norm;
    try {
      localStorage.setItem(CMS_CACHE_KEY, JSON.stringify(norm));
    } catch (_) {}
    if (broadcast && typeof BroadcastChannel !== "undefined") {
      try {
        const ch = new BroadcastChannel(CMS_CHANNEL);
        ch.postMessage({ type: "cms:update", cms: norm });
        ch.close();
      } catch (_) {}
    }
    return norm;
  }

  function loadCache() {
    try {
      const raw = localStorage.getItem(CMS_CACHE_KEY);
      if (!raw) return null;
      return normalizeCms(JSON.parse(raw));
    } catch (_) {
      return null;
    }
  }

  function applyCmsToSubjects(cms) {
    const snap = snapshotBaseSubjects();
    const store = global.SUBJECT_DATA || {};
    const norm = normalizeCms(cms || lastCms || EMPTY_CMS);
    const deletedSet = new Set(norm.questions.deleted || []);
    const overrides = norm.questions.overrides || {};
    const addedMap = norm.questions.added || {};

    Object.keys(snap).forEach((subjId) => {
      if (!store[subjId]) return;
      const baseList = snap[subjId];
      const merged = [];

      baseList.forEach((origQ) => {
        if (deletedSet.has(origQ.id)) return;
        const ov = overrides[origQ.id];
        if (ov) {
          // Preserve svgHtml/table from base if override didn't replace them
          const mergedQ = deepClone(ov);
          if (!mergedQ.svgHtml && origQ.svgHtml) mergedQ.svgHtml = origQ.svgHtml;
          if (!mergedQ.table && origQ.table) mergedQ.table = deepClone(origQ.table);
          mergedQ.__edited = true;
          merged.push(mergedQ);
        } else {
          merged.push(deepClone(origQ));
        }
      });

      const customList = Array.isArray(addedMap[subjId]) ? addedMap[subjId] : [];
      customList.forEach((cq) => {
        if (!cq || !cq.id || deletedSet.has(cq.id)) return;
        const copy = deepClone(cq);
        copy.__custom = true;
        merged.push(copy);
      });

      store[subjId].questions = merged;
    });

    return norm;
  }

  async function fetchCmsState() {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
      const cached = loadCache() || normalizeCms(EMPTY_CMS);
      lastCms = cached;
      return { ok: true, persistent: false, storage: "local", cms: cached };
    }

    try {
      const res = await fetch("/api/cms?_t=" + Date.now(), { cache: "no-store" });
      const ct = (res.headers.get("content-type") || "").toLowerCase();
      if (res.ok && ct.includes("application/json")) {
        const data = await res.json();
        if (data && data.ok && data.cms) {
          const norm = saveCache(data.cms, false);
          return {
            ok: true,
            persistent: Boolean(data.persistent),
            storage: data.storage || "vercel-blob",
            cms: norm
          };
        }
      }
    } catch (_) {}

    const cached = loadCache() || normalizeCms(EMPTY_CMS);
    lastCms = cached;
    return { ok: false, persistent: false, storage: "local-cache", cms: cached };
  }

  async function postCmsAction(payload, passcode) {
    const res = await fetch("/api/cms", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Admin-Passcode": String(passcode || "")
      },
      body: JSON.stringify({ ...payload, passcode: String(passcode || "") })
    });
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    if (!ct.includes("application/json")) {
      throw new Error("API /api/cms chỉ hoạt động khi chạy trên Vercel.");
    }
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error((data && data.error) || "Lỗi CMS API (HTTP " + res.status + ").");
    }
    const norm = saveCache(data.cms, true);
    applyCmsToSubjects(norm);
    return { ...data, cms: norm };
  }

  async function saveQuestion(subjectId, question, isNew, passcode) {
    return postCmsAction({ action: "save_question", subjectId, question, isNew: Boolean(isNew) }, passcode);
  }

  async function deleteQuestion(subjectId, questionId, passcode) {
    return postCmsAction({ action: "delete_question", subjectId, questionId }, passcode);
  }

  async function restoreQuestion(questionId, passcode) {
    return postCmsAction({ action: "restore_question", questionId }, passcode);
  }

  async function restoreSubject(subjectId, passcode) {
    const baseIds = getBaseQuestions(subjectId).map((q) => q.id);
    return postCmsAction({ action: "restore_subject", subjectId, baseIds }, passcode);
  }

  function sanitizePathSegment(name) {
    return String(name || "music.mp3")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9._-]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "music.mp3";
  }

  function uploadDirectWithProgress(file, opts) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", "/api/cms", true);
      xhr.setRequestHeader("Content-Type", file.type || "audio/mpeg");
      xhr.setRequestHeader("X-Admin-Passcode", String(opts.passcode || ""));
      xhr.setRequestHeader("X-File-Name", encodeURIComponent(file.name || "audio.mp3"));
      xhr.setRequestHeader("X-Track-Title", encodeURIComponent(opts.title || file.name.replace(/\.[^.]+$/, "")));
      xhr.setRequestHeader("X-Track-Artist", encodeURIComponent(opts.artist || "Lê Kim Lâm DEV"));
      xhr.setRequestHeader("X-Set-Default", opts.setDefault ? "1" : "0");

      xhr.upload.onprogress = function (ev) {
        if (ev.lengthComputable && typeof opts.onProgress === "function") {
          opts.onProgress(Math.round((ev.loaded / ev.total) * 100));
        }
      };

      xhr.onload = function () {
        try {
          const data = JSON.parse(xhr.responseText || "{}");
          if (xhr.status >= 200 && xhr.status < 300 && data.ok) {
            const norm = saveCache(data.cms, true);
            resolve({ ...data, cms: norm });
          } else {
            reject(new Error((data && data.error) || "Upload thất bại (HTTP " + xhr.status + ")."));
          }
        } catch (_) {
          reject(new Error("Phản hồi upload không hợp lệ (HTTP " + xhr.status + ")."));
        }
      };

      xhr.onerror = function () {
        reject(new Error("Lỗi mạng khi tải file lên Vercel Blob."));
      };

      xhr.send(file);
    });
  }

  async function uploadMusicFile(file, opts) {
    const options = opts || {};
    if (!file) throw new Error("Chưa chọn file âm thanh.");
    const maxBytes = 50 * 1024 * 1024;
    if (file.size > maxBytes) {
      throw new Error("File quá lớn (tối đa 50 MB).");
    }

    const title = String(options.title || file.name.replace(/\.[^.]+$/, "")).trim();
    const artist = String(options.artist || "Lê Kim Lâm DEV").trim();

    // Small/medium files (<= 4 MB): direct binary POST to /api/cms
    if (file.size <= DIRECT_UPLOAD_LIMIT_BYTES) {
      return uploadDirectWithProgress(file, { ...options, title, artist });
    }

    // Large files (4 MB – 50 MB): direct Browser -> Vercel Blob client upload (bypasses 4.5 MB function limit)
    if (typeof options.onProgress === "function") options.onProgress(5);
    const mod = await import("https://esm.sh/@vercel/blob@2/client");
    if (!mod || typeof mod.upload !== "function") {
      throw new Error("Không nạp được module Vercel Blob client upload.");
    }

    const pathname = "music-uploads/" + Date.now() + "-" + sanitizePathSegment(file.name);
    const blob = await mod.upload(pathname, file, {
      access: "public",
      handleUploadUrl: "/api/music-upload",
      clientPayload: JSON.stringify({ passcode: String(options.passcode || "") }),
      headers: {
        "x-admin-passcode": String(options.passcode || "")
      },
      onUploadProgress: (progressEv) => {
        if (progressEv && typeof options.onProgress === "function") {
          const pct = Math.min(95, Math.max(5, Math.round(progressEv.percentage || 0)));
          options.onProgress(pct);
        }
      }
    });

    if (typeof options.onProgress === "function") options.onProgress(98);
    const registered = await postCmsAction(
      {
        action: "add_music_track",
        setDefault: Boolean(options.setDefault),
        track: {
          title,
          artist,
          url: blob.url,
          pathname: blob.pathname,
          size: file.size,
          contentType: file.type || blob.contentType || "audio/mpeg"
        }
      },
      options.passcode
    );
    if (typeof options.onProgress === "function") options.onProgress(100);
    return registered;
  }

  async function resolveMusicLink(rawUrl, passcode) {
    const urlStr = String(rawUrl || "").trim();
    if (!urlStr) throw new Error("Vui lòng nhập đường dẫn nhạc.");

    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      try {
        const useCms = Boolean(passcode);
        const endpoint = useCms ? "/api/cms" : "/api/audio";
        const headers = { "Content-Type": "application/json" };
        if (useCms) headers["X-Admin-Passcode"] = String(passcode);
        const res = await fetch(endpoint, {
          method: "POST",
          headers,
          body: JSON.stringify(useCms ? { action: "resolve_music_link", url: urlStr, passcode: String(passcode) } : { url: urlStr })
        });
        const ct = (res.headers.get("content-type") || "").toLowerCase();
        if (ct.includes("application/json")) {
          const data = await res.json();
          if (res.ok && data.ok && data.track) return data.track;
          if (res.status === 400 || res.status === 401) {
            throw new Error((data && data.error) || "Không thể đọc link nhạc.");
          }
        }
      } catch (err) {
        if (err && (err.message.includes("Trang web này") || err.message.includes("Link không hợp lệ") || err.message.includes("Sai mã"))) {
          throw err;
        }
      }
    }

    if (typeof window.resolveMusicMetadataClient === "function") {
      const local = await window.resolveMusicMetadataClient(urlStr);
      if (!local.ok) throw new Error(local.error || "Link không hợp lệ.");
      return {
        sourceType: local.sourceType,
        embedId: local.embedId || "",
        sourceUrl: local.sourceUrl || urlStr,
        url: local.url,
        title: local.suggestedTitle || "Nhạc từ link",
        artist: local.suggestedArtist || "Link ngoài",
        contentType: local.contentType || "audio/mpeg",
        providerLabel: local.providerLabel || "Link",
        size: 0
      };
    }
    throw new Error("Không phân tích được đường dẫn nhạc.");
  }

  async function addMusicFromLink(opts, passcode) {
    const options = opts || {};
    const rawUrl = String(options.url || "").trim();
    const resolved = options.resolvedTrack || (await resolveMusicLink(rawUrl, passcode));

    const finalTitle = String(options.title || "").trim() || resolved.title || "Nhạc từ link";
    const finalArtist = String(options.artist || "").trim() || resolved.artist || "Link ngoài";
    const trackPayload = {
      id: "trk-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      title: finalTitle.slice(0, 120),
      artist: finalArtist.slice(0, 100),
      url: String(resolved.url || rawUrl).trim(),
      sourceUrl: String(resolved.sourceUrl || rawUrl).trim(),
      sourceType: resolved.sourceType || "audio",
      embedId: resolved.embedId || "",
      providerLabel: resolved.providerLabel || "",
      pathname: "",
      size: Number(resolved.size) || 0,
      contentType: resolved.contentType || "audio/mpeg",
      enabled: true,
      uploadedAt: new Date().toISOString()
    };

    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      try {
        return await postCmsAction(
          {
            action: "add_music_track",
            setDefault: Boolean(options.setDefault),
            track: trackPayload
          },
          passcode
        );
      } catch (err) {
        if (err && !String(err.message || "").includes("chỉ hoạt động khi chạy trên Vercel")) {
          throw err;
        }
      }
    }

    // Fallback local cache (khi chạy local / GitHub Pages tĩnh)
    const cur = normalizeCms(lastCms || loadCache() || EMPTY_CMS);
    cur.music.tracks.unshift(trackPayload);
    if (options.setDefault || !cur.music.defaultTrackId) {
      cur.music.defaultTrackId = trackPayload.id;
    }
    cur.music.updatedAt = new Date().toISOString();
    const norm = saveCache(cur, true);
    return { ok: true, storage: "local-cache", persistent: false, track: trackPayload, cms: norm };
  }

  async function updateMusicTrack(trackId, patch, passcode) {
    try {
      return await postCmsAction({ action: "update_music_track", trackId, ...(patch || {}) }, passcode);
    } catch (err) {
      if (!err || !String(err.message || "").includes("chỉ hoạt động khi chạy trên Vercel")) throw err;
      const cur = normalizeCms(lastCms || loadCache() || EMPTY_CMS);
      if (patch && patch.clearDefault) {
        cur.music.defaultTrackId = "";
      } else {
        const target = cur.music.tracks.find((t) => t.id === trackId);
        if (!target) throw new Error("Không tìm thấy bài nhạc.");
        if (patch && typeof patch.title === "string" && patch.title.trim()) target.title = patch.title.trim().slice(0, 120);
        if (patch && typeof patch.artist === "string") target.artist = patch.artist.trim().slice(0, 100);
        if (patch && typeof patch.enabled === "boolean") target.enabled = patch.enabled;
        if (patch && patch.setDefault === true) cur.music.defaultTrackId = target.id;
      }
      cur.music.updatedAt = new Date().toISOString();
      const norm = saveCache(cur, true);
      return { ok: true, storage: "local-cache", persistent: false, cms: norm };
    }
  }

  async function clearDefaultMusic(passcode) {
    return updateMusicTrack("", { clearDefault: true }, passcode);
  }

  async function deleteMusicTrack(trackId, passcode) {
    try {
      return await postCmsAction({ action: "delete_music_track", trackId }, passcode);
    } catch (err) {
      if (!err || !String(err.message || "").includes("chỉ hoạt động khi chạy trên Vercel")) throw err;
      const cur = normalizeCms(lastCms || loadCache() || EMPTY_CMS);
      cur.music.tracks = cur.music.tracks.filter((t) => t.id !== trackId);
      if (cur.music.defaultTrackId === trackId) {
        cur.music.defaultTrackId = cur.music.tracks[0] ? cur.music.tracks[0].id : "";
      }
      cur.music.updatedAt = new Date().toISOString();
      const norm = saveCache(cur, true);
      return { ok: true, storage: "local-cache", persistent: false, cms: norm };
    }
  }

  async function deleteBuiltinMusic(builtinId, passcode) {
    return postCmsAction({ action: "delete_builtin_music", builtinId }, passcode);
  }

  async function deleteAllBuiltins(passcode) {
    return postCmsAction({ action: "delete_all_builtins" }, passcode);
  }

  async function restoreBuiltinMusic(builtinId, passcode) {
    if (!builtinId) {
      return postCmsAction({ action: "restore_builtin_music", restoreAll: true }, passcode);
    }
    return postCmsAction({ action: "restore_builtin_music", builtinId }, passcode);
  }

  async function renameBuiltinMusic(builtinId, title, passcode) {
    return postCmsAction({ action: "rename_builtin_music", builtinId, title }, passcode);
  }

  async function setDefaultBuiltinMusic(builtinId, passcode) {
    return postCmsAction({ action: "set_default_builtin_music", builtinId }, passcode);
  }

  async function saveSiteControl(patch, passcode) {
    const base = lastCms || loadCache() || normalizeCms(EMPTY_CMS);
    const nextSiteControl = normalizeCms({ ...base, siteControl: { ...(base.siteControl || {}), ...(patch || {}), updatedAt: new Date().toISOString() } }).siteControl;
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      try {
        const res = await fetch("/api/cms", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Admin-Passcode": String(passcode || "")
          },
          body: JSON.stringify({ action: "save_site_control", siteControl: nextSiteControl, passcode: String(passcode || "") })
        });
        const ct = (res.headers.get("content-type") || "").toLowerCase();
        if (ct.includes("application/json")) {
          const data = await res.json();
          if (!res.ok || !data.ok) {
            throw new Error((data && data.error) || "Lỗi CMS API (HTTP " + res.status + ").");
          }
          const norm = saveCache(data.cms, true);
          applyCmsToSubjects(norm);
          return { ...data, cms: norm };
        }
      } catch (err) {
        if (err && String(err.message || "").includes("Sai mã")) throw err;
        if (err && String(err.message || "").includes("Lỗi CMS API")) throw err;
      }
    }
    const localNext = saveCache({ ...base, siteControl: nextSiteControl }, true);
    applyCmsToSubjects(localNext);
    return { ok: true, localFallback: true, storage: "local-cache", cms: localNext };
  }

  function makeGroupKey(subjId, groupId) {
    return String(subjId || "").trim() + ":" + String(groupId || "").trim();
  }

  function getSiteControl(cms) {
    const target = cms || lastCms || loadCache() || EMPTY_CMS;
    return normalizeCms(target).siteControl;
  }

  function isSubjectHidden(cms, subjId) {
    return getSiteControl(cms).hiddenSubjects.includes(String(subjId || ""));
  }

  function getSubjectLockPassword(cms, subjId) {
    return getSiteControl(cms).lockedSubjects[String(subjId || "")] || "";
  }

  function isGroupHidden(cms, subjId, groupId) {
    if (!groupId || groupId === "all") return false;
    const sc = getSiteControl(cms);
    return sc.hiddenGroups.includes(makeGroupKey(subjId, groupId)) || sc.hiddenGroups.includes(String(groupId));
  }

  function getGroupLockPassword(cms, subjId, groupId) {
    if (!groupId || groupId === "all") return "";
    const sc = getSiteControl(cms);
    return sc.lockedGroups[makeGroupKey(subjId, groupId)] || sc.lockedGroups[String(groupId)] || "";
  }

  function subscribeCmsUpdates(callback) {
    let ch = null;
    if (typeof BroadcastChannel !== "undefined") {
      try {
        ch = new BroadcastChannel(CMS_CHANNEL);
        ch.onmessage = function (ev) {
          if (ev && ev.data && ev.data.type === "cms:update" && ev.data.cms) {
            const norm = normalizeCms(ev.data.cms);
            lastCms = norm;
            callback(norm, "broadcast");
          }
        };
      } catch (_) {}
    }
    const onStorage = function (ev) {
      if (ev.key === CMS_CACHE_KEY && ev.newValue) {
        try {
          const norm = normalizeCms(JSON.parse(ev.newValue));
          lastCms = norm;
          callback(norm, "storage");
        } catch (_) {}
      }
    };
    window.addEventListener("storage", onStorage);
    return function unsubscribe() {
      window.removeEventListener("storage", onStorage);
      if (ch) {
        try { ch.close(); } catch (_) {}
      }
    };
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
    return (n / (1024 * 1024)).toFixed(2) + " MB";
  }

  global.CmsSync = {
    EMPTY_CMS,
    SYSTEM_MUSIC_TRACKS,
    snapshotBaseSubjects,
    getBaseQuestions,
    applyCmsToSubjects,
    loadCache,
    fetchCmsState,
    saveQuestion,
    deleteQuestion,
    restoreQuestion,
    restoreSubject,
    uploadMusicFile,
    resolveMusicLink,
    addMusicFromLink,
    updateMusicTrack,
    clearDefaultMusic,
    deleteMusicTrack,
    deleteBuiltinMusic,
    deleteAllBuiltins,
    restoreBuiltinMusic,
    renameBuiltinMusic,
    setDefaultBuiltinMusic,
    saveSiteControl,
    getSiteControl,
    makeGroupKey,
    isSubjectHidden,
    getSubjectLockPassword,
    isGroupHidden,
    getGroupLockPassword,
    subscribeCmsUpdates,
    formatBytes,
    getLastCms: function () { return lastCms || loadCache() || normalizeCms(EMPTY_CMS); }
  };
})(window);

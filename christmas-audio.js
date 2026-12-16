/**
 * Procedural Web Audio Christmas Music Box
 * Ported directly from Lê Kim Lâm DEV's 3D Christmas Tree source code
 */
(function (global) {
  "use strict";

  const NOTE = {
    R: 0,
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    Fs4: 369.99,
    G4: 392.0,
    A4: 440.0,
    Bb4: 466.16,
    B4: 493.88,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
    G5: 783.99,
    A5: 880.0
  };

  const TRACK_LIST = [
    { id: "jingle-bells", label: "Jingle Bells" },
    { id: "we-wish", label: "We Wish You a Merry Christmas" },
    { id: "silent-night", label: "Silent Night" },
    { id: "starlight-waltz", label: "Starlight Waltz" }
  ];

  const MELODIES = {
    "jingle-bells": {
      bpm: 148,
      notes: [
        { freq: NOTE.E5, beats: 1 }, { freq: NOTE.E5, beats: 1 }, { freq: NOTE.E5, beats: 2 },
        { freq: NOTE.E5, beats: 1 }, { freq: NOTE.E5, beats: 1 }, { freq: NOTE.E5, beats: 2 },
        { freq: NOTE.E5, beats: 1 }, { freq: NOTE.G5, beats: 1 }, { freq: NOTE.C5, beats: 1.5 },
        { freq: NOTE.D5, beats: 0.5 }, { freq: NOTE.E5, beats: 4 }, { freq: NOTE.F5, beats: 1 },
        { freq: NOTE.F5, beats: 1 }, { freq: NOTE.F5, beats: 1.5 }, { freq: NOTE.F5, beats: 0.5 },
        { freq: NOTE.F5, beats: 1 }, { freq: NOTE.E5, beats: 1 }, { freq: NOTE.E5, beats: 1 },
        { freq: NOTE.E5, beats: 1 }, { freq: NOTE.E5, beats: 1 }, { freq: NOTE.D5, beats: 1 },
        { freq: NOTE.D5, beats: 1 }, { freq: NOTE.E5, beats: 1 }, { freq: NOTE.D5, beats: 2 },
        { freq: NOTE.G5, beats: 2 }
      ]
    },
    "we-wish": {
      bpm: 132,
      notes: [
        { freq: NOTE.D4, beats: 1 }, { freq: NOTE.G4, beats: 1 }, { freq: NOTE.G4, beats: 0.5 },
        { freq: NOTE.A4, beats: 0.5 }, { freq: NOTE.G4, beats: 0.5 }, { freq: NOTE.Fs4, beats: 0.5 },
        { freq: NOTE.E4, beats: 1 }, { freq: NOTE.E4, beats: 1 }, { freq: NOTE.E4, beats: 1 },
        { freq: NOTE.A4, beats: 1 }, { freq: NOTE.A4, beats: 0.5 }, { freq: NOTE.B4, beats: 0.5 },
        { freq: NOTE.A4, beats: 0.5 }, { freq: NOTE.G4, beats: 0.5 }, { freq: NOTE.Fs4, beats: 1 },
        { freq: NOTE.D4, beats: 1 }, { freq: NOTE.D4, beats: 1 }, { freq: NOTE.B4, beats: 1 },
        { freq: NOTE.B4, beats: 0.5 }, { freq: NOTE.C5, beats: 0.5 }, { freq: NOTE.B4, beats: 0.5 },
        { freq: NOTE.A4, beats: 0.5 }, { freq: NOTE.G4, beats: 1 }, { freq: NOTE.E4, beats: 1 },
        { freq: NOTE.D4, beats: 1 }, { freq: NOTE.E4, beats: 1 }, { freq: NOTE.A4, beats: 1 },
        { freq: NOTE.Fs4, beats: 1 }, { freq: NOTE.G4, beats: 2 }
      ]
    },
    "silent-night": {
      bpm: 92,
      notes: [
        { freq: NOTE.G4, beats: 1.5 }, { freq: NOTE.A4, beats: 0.5 }, { freq: NOTE.G4, beats: 1 },
        { freq: NOTE.E4, beats: 3 }, { freq: NOTE.G4, beats: 1.5 }, { freq: NOTE.A4, beats: 0.5 },
        { freq: NOTE.G4, beats: 1 }, { freq: NOTE.E4, beats: 3 }, { freq: NOTE.D5, beats: 2 },
        { freq: NOTE.D5, beats: 1 }, { freq: NOTE.B4, beats: 3 }, { freq: NOTE.C5, beats: 2 },
        { freq: NOTE.C5, beats: 1 }, { freq: NOTE.G4, beats: 3 }, { freq: NOTE.A4, beats: 2 },
        { freq: NOTE.A4, beats: 1 }, { freq: NOTE.C5, beats: 1.5 }, { freq: NOTE.B4, beats: 0.5 },
        { freq: NOTE.A4, beats: 1 }, { freq: NOTE.G4, beats: 1.5 }, { freq: NOTE.A4, beats: 0.5 },
        { freq: NOTE.G4, beats: 1 }, { freq: NOTE.E4, beats: 3 }
      ]
    },
    "starlight-waltz": {
      bpm: 108,
      notes: [
        { freq: NOTE.E5, beats: 1.5 }, { freq: NOTE.D5, beats: 0.5 }, { freq: NOTE.C5, beats: 1 },
        { freq: NOTE.B4, beats: 2 }, { freq: NOTE.G4, beats: 1 }, { freq: NOTE.A4, beats: 1.5 },
        { freq: NOTE.C5, beats: 0.5 }, { freq: NOTE.E5, beats: 1 }, { freq: NOTE.D5, beats: 3 },
        { freq: NOTE.F5, beats: 1.5 }, { freq: NOTE.E5, beats: 0.5 }, { freq: NOTE.D5, beats: 1 },
        { freq: NOTE.C5, beats: 2 }, { freq: NOTE.A4, beats: 1 }, { freq: NOTE.B4, beats: 1.5 },
        { freq: NOTE.D5, beats: 0.5 }, { freq: NOTE.G4, beats: 1 }, { freq: NOTE.C5, beats: 3 }
      ]
    }
  };

  class ChristmasMusicBox {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.trackId = "jingle-bells";
      this.stepIndex = 0;
      this.timerId = null;
      this.scheduleNext = this.scheduleNext.bind(this);
    }

    ensureContext() {
      if (typeof window === "undefined") return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playBellNote(freq, durationSec, gainPeak = 0.12) {
      if (freq <= 0) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();
      const overGain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.35, durationSec * 1.15));

      overGain.gain.setValueAtTime(0.0001, now);
      overGain.gain.exponentialRampToValueAtTime(gainPeak * 0.28, now + 0.01);
      overGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.18, durationSec * 0.55));

      osc.connect(gain);
      overtone.connect(overGain);
      gain.connect(ctx.destination);
      overGain.connect(ctx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + Math.max(0.4, durationSec * 1.25));
      overtone.stop(now + Math.max(0.25, durationSec * 0.65));
    }

    scheduleNext() {
      if (!this.isPlaying) return;
      const melody = MELODIES[this.trackId] || MELODIES["jingle-bells"];
      const step = melody.notes[this.stepIndex % melody.notes.length];
      const beatMs = (60 / melody.bpm) * 1000;
      const durationMs = step.beats * beatMs;

      this.playBellNote(step.freq, durationMs / 1000, 0.1);
      this.stepIndex = (this.stepIndex + 1) % melody.notes.length;
      this.timerId = window.setTimeout(this.scheduleNext, durationMs);
    }

    start(trackId) {
      this.stop();
      this.trackId = trackId || this.trackId;
      this.stepIndex = 0;
      this.isPlaying = true;
      this.ensureContext();
      this.scheduleNext();
    }

    setTrack(trackId) {
      this.trackId = trackId;
      if (this.isPlaying) {
        this.start(trackId);
      }
    }

    stop() {
      this.isPlaying = false;
      if (this.timerId !== null) {
        window.clearTimeout(this.timerId);
        this.timerId = null;
      }
    }

    playGiftChime() {
      const notes = [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.A5];
      notes.forEach((f, idx) => {
        window.setTimeout(() => this.playBellNote(f, 0.45, 0.09), idx * 75);
      });
    }
  }

  function cleanUrlTitle(urlStr) {
    try {
      const u = new URL(urlStr);
      const seg = decodeURIComponent(u.pathname.split("/").filter(Boolean).pop() || "");
      const stripped = seg.replace(/\.[a-z0-9]{2,5}$/i, "").replace(/[-_]+/g, " ").trim();
      return stripped || u.hostname;
    } catch (_) {
      return "Nhạc từ link";
    }
  }

  function extractYouTubeId(urlObj) {
    const host = (urlObj.hostname || "").toLowerCase().replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = (urlObj.pathname.split("/").filter(Boolean)[0] || "").trim();
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : "";
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com" || host === "youtube-nocookie.com") {
      const v = (urlObj.searchParams.get("v") || "").trim();
      if (/^[A-Za-z0-9_-]{11}$/.test(v)) return v;
      const parts = urlObj.pathname.split("/").filter(Boolean);
      if (parts.length >= 2 && ["shorts", "embed", "live", "v"].includes(parts[0])) {
        const id = parts[1].trim();
        if (/^[A-Za-z0-9_-]{11}$/.test(id)) return id;
      }
    }
    return "";
  }

  function extractDriveId(urlObj) {
    const host = (urlObj.hostname || "").toLowerCase();
    if (host === "drive.google.com" || host === "docs.google.com" || host === "drive.usercontent.google.com") {
      const m = urlObj.pathname.match(/\/file\/d\/([A-Za-z0-9_-]{10,})/);
      if (m) return m[1];
      const qId = (urlObj.searchParams.get("id") || "").trim();
      if (/^[A-Za-z0-9_-]{10,}$/.test(qId)) return qId;
    }
    return "";
  }

  function parseUniversalMusicUrl(rawUrl) {
    let text = String(rawUrl || "").trim();
    if (!text) return { ok: false, error: "Vui lòng dán đường dẫn nhạc." };
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(text)) {
      text = "https://" + text;
    }
    let u;
    try {
      u = new URL(text);
    } catch (_) {
      return { ok: false, error: "Link không hợp lệ. Hãy kiểm tra lại định dạng URL." };
    }
    if (u.protocol !== "http:" && u.protocol !== "https:") {
      return { ok: false, error: "Chỉ hỗ trợ link http:// hoặc https://." };
    }

    const host = u.hostname.toLowerCase();

    const ytId = extractYouTubeId(u);
    if (ytId) {
      return {
        ok: true,
        sourceType: "youtube",
        embedId: ytId,
        sourceUrl: u.toString(),
        url: "https://www.youtube.com/watch?v=" + ytId,
        playUrl: "https://www.youtube.com/watch?v=" + ytId,
        suggestedTitle: "Nhạc YouTube (" + ytId + ")",
        suggestedArtist: "YouTube",
        providerLabel: "YouTube",
        contentType: "video/youtube"
      };
    }

    if (host === "w.soundcloud.com" && u.searchParams.get("url")) {
      return parseUniversalMusicUrl(u.searchParams.get("url"));
    }
    if (host === "soundcloud.com" || host.endsWith(".soundcloud.com")) {
      const parts = u.pathname.split("/").filter(Boolean);
      const rawTitle = parts.length >= 2 ? parts[parts.length - 1].replace(/[-_]+/g, " ") : "SoundCloud Track";
      const rawArtist = parts.length >= 2 ? parts[0].replace(/[-_]+/g, " ") : "SoundCloud";
      return {
        ok: true,
        sourceType: "soundcloud",
        embedId: "",
        sourceUrl: u.toString(),
        url: u.toString().split("#")[0],
        playUrl: u.toString().split("#")[0],
        suggestedTitle: rawTitle,
        suggestedArtist: rawArtist,
        providerLabel: "SoundCloud",
        contentType: "audio/soundcloud"
      };
    }

    const driveId = extractDriveId(u);
    if (driveId) {
      const directDriveUrl = "https://drive.usercontent.google.com/download?id=" + encodeURIComponent(driveId) + "&export=download&confirm=t";
      return {
        ok: true,
        sourceType: "drive",
        embedId: driveId,
        sourceUrl: u.toString(),
        url: directDriveUrl,
        playUrl: directDriveUrl,
        suggestedTitle: "Google Drive Audio",
        suggestedArtist: "Google Drive",
        providerLabel: "Google Drive",
        contentType: "audio/mpeg"
      };
    }

    if (host.includes("dropbox.com") || host.includes("dropboxusercontent.com")) {
      u.searchParams.delete("dl");
      u.searchParams.set("raw", "1");
      const normalized = u.toString();
      return {
        ok: true,
        sourceType: "audio",
        embedId: "",
        sourceUrl: text,
        url: normalized,
        playUrl: normalized,
        suggestedTitle: cleanUrlTitle(normalized),
        suggestedArtist: "Dropbox",
        providerLabel: "Dropbox",
        contentType: "audio/mpeg"
      };
    }

    if (host === "github.com") {
      const ghMatch = u.pathname.match(/^\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/);
      if (ghMatch) {
        const rawUrlGh = "https://raw.githubusercontent.com/" + ghMatch[1] + "/" + ghMatch[2] + "/" + ghMatch[3] + "/" + ghMatch[4];
        return {
          ok: true,
          sourceType: "audio",
          embedId: "",
          sourceUrl: text,
          url: rawUrlGh,
          playUrl: rawUrlGh,
          suggestedTitle: cleanUrlTitle(rawUrlGh),
          suggestedArtist: "GitHub Raw",
          providerLabel: "GitHub Raw",
          contentType: "audio/mpeg"
        };
      }
    }

    const isDirectExt = /\.(mp3|m4a|wav|ogg|aac|flac|opus|webm|mp4)(\?|#|$)/i.test(u.pathname + u.search);
    return {
      ok: true,
      sourceType: isDirectExt ? "audio" : "web",
      embedId: "",
      sourceUrl: u.toString(),
      url: u.toString(),
      playUrl: u.toString(),
      suggestedTitle: cleanUrlTitle(u.toString()),
      suggestedArtist: host.replace(/^www\./, ""),
      providerLabel: isDirectExt ? "Link Audio trực tiếp" : "Link Web / Stream",
      contentType: isDirectExt ? "audio/mpeg" : ""
    };
  }

  async function resolveMusicMetadataClient(rawUrl) {
    const parsed = parseUniversalMusicUrl(rawUrl);
    if (!parsed.ok) return parsed;
    if ((parsed.sourceType === "youtube" || parsed.sourceType === "soundcloud") && typeof fetch === "function") {
      const endpoints =
        parsed.sourceType === "youtube"
          ? [
              "https://www.youtube.com/oembed?url=" + encodeURIComponent(parsed.url) + "&format=json",
              "https://noembed.com/embed?url=" + encodeURIComponent(parsed.url)
            ]
          : [
              "https://soundcloud.com/oembed?format=json&url=" + encodeURIComponent(parsed.url),
              "https://noembed.com/embed?url=" + encodeURIComponent(parsed.url)
            ];
      for (const ep of endpoints) {
        try {
          const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
          const timer = ctrl ? window.setTimeout(() => ctrl.abort(), 3500) : null;
          const res = await fetch(ep, ctrl ? { signal: ctrl.signal } : undefined);
          if (timer) window.clearTimeout(timer);
          if (res.ok) {
            const meta = await res.json();
            if (meta && !meta.error) {
              if (meta.title) parsed.suggestedTitle = String(meta.title).trim().slice(0, 120);
              if (meta.author_name) parsed.suggestedArtist = String(meta.author_name).trim().slice(0, 100);
              break;
            }
          }
        } catch (_) {}
      }
    }
    return parsed;
  }

  class UniversalLinkAudioPlayer {
    constructor() {
      this.mode = ""; // "audio" | "youtube" | "soundcloud"
      this.activeKey = "";
      this.audioEl = null;
      this.hostEl = null;
      this.ytIframe = null;
      this.ytVideoId = "";
      this.scIframe = null;
      this.scUrl = "";
      this.isPlaying = false;
      this.onErrorCb = null;
      this.fallbackTried = false;
      this._boundMsg = this._handleMessage.bind(this);
      if (typeof window !== "undefined") {
        window.addEventListener("message", this._boundMsg);
      }
    }

    _ensureHost() {
      if (typeof document === "undefined") return null;
      if (this.hostEl && document.body && document.body.contains(this.hostEl)) return this.hostEl;
      const el = document.createElement("div");
      el.id = "xmas-universal-embed-host";
      el.setAttribute("aria-hidden", "true");
      el.style.cssText = "position:fixed;left:-9999px;bottom:0;width:240px;height:135px;opacity:0.001;pointer-events:none;overflow:hidden;z-index:-1;";
      (document.body || document.documentElement).appendChild(el);
      this.hostEl = el;
      return el;
    }

    _clearEmbeds() {
      if (this.ytIframe) {
        try {
          this.ytIframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "stopVideo", args: [] }), "*");
        } catch (_) {}
        if (this.ytIframe.parentNode) this.ytIframe.parentNode.removeChild(this.ytIframe);
        this.ytIframe = null;
        this.ytVideoId = "";
      }
      if (this.scIframe) {
        try {
          this.scIframe.contentWindow.postMessage(JSON.stringify({ method: "pause" }), "*");
        } catch (_) {}
        if (this.scIframe.parentNode) this.scIframe.parentNode.removeChild(this.scIframe);
        this.scIframe = null;
        this.scUrl = "";
      }
    }

    _handleMessage(ev) {
      if (!this.isPlaying) return;
      let data = ev.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch (_) {
          return;
        }
      }
      if (!data || typeof data !== "object") return;

      // YouTube postMessage events
      if (this.mode === "youtube" && this.ytIframe && ev.source === this.ytIframe.contentWindow) {
        if (data.event === "onReady" || (data.info && typeof data.info.playerState === "number")) {
          if (data.info && data.info.playerState === 0) {
            try {
              this.ytIframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "playVideo", args: [] }), "*");
            } catch (_) {}
          }
        }
        if (data.event === "onError" && typeof this.onErrorCb === "function") {
          this.onErrorCb("Video YouTube này không cho phép nhúng phát nhạc ngoài YouTube.");
        }
      }

      // SoundCloud Widget finish -> loop
      if (this.mode === "soundcloud" && this.scIframe && ev.source === this.scIframe.contentWindow) {
        if (data.method === "ready") {
          try {
            this.scIframe.contentWindow.postMessage(JSON.stringify({ method: "addEventListener", value: "finish" }), "*");
            this.scIframe.contentWindow.postMessage(JSON.stringify({ method: "play" }), "*");
          } catch (_) {}
        } else if (data.method === "finish") {
          try {
            this.scIframe.contentWindow.postMessage(JSON.stringify({ method: "seekTo", value: 0 }), "*");
            this.scIframe.contentWindow.postMessage(JSON.stringify({ method: "play" }), "*");
          } catch (_) {}
        }
      }
    }

    play(track, audioEl, callbacks) {
      const cb = callbacks || {};
      this.onErrorCb = typeof cb.onError === "function" ? cb.onError : null;
      this.audioEl = audioEl || this.audioEl;
      if (!track) return false;

      const parsed = !track.sourceType || track.sourceType === "web" ? parseUniversalMusicUrl(track.url || track.sourceUrl) : null;
      const srcType = track.sourceType && track.sourceType !== "web" ? track.sourceType : (parsed && parsed.ok ? parsed.sourceType : "audio");
      const embedId = track.embedId || (parsed && parsed.embedId) || "";
      const resolvedUrl = (parsed && parsed.playUrl) || track.url || track.sourceUrl || "";

      // Pause HTML audio before starting new source
      if (this.audioEl) {
        try { this.audioEl.pause(); } catch (_) {}
      }

      if (srcType === "youtube" && embedId) {
        if (this.scIframe) this._clearEmbeds();
        this.mode = "youtube";
        this.isPlaying = true;
        this.activeKey = "yt:" + embedId;
        const host = this._ensureHost();
        if (!host) return false;

        if (this.ytIframe && this.ytVideoId === embedId) {
          try {
            this.ytIframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "playVideo", args: [] }), "*");
          } catch (_) {}
          return true;
        }
        this._clearEmbeds();
        const iframe = document.createElement("iframe");
        iframe.width = "240";
        iframe.height = "135";
        iframe.allow = "autoplay; encrypted-media; picture-in-picture";
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        iframe.src =
          "https://www.youtube-nocookie.com/embed/" +
          encodeURIComponent(embedId) +
          "?enablejsapi=1&autoplay=1&loop=1&playlist=" +
          encodeURIComponent(embedId) +
          "&playsinline=1&controls=0&rel=0";
        host.appendChild(iframe);
        this.ytIframe = iframe;
        this.ytVideoId = embedId;
        this.isPlaying = true;
        return true;
      }

      if (srcType === "soundcloud" && resolvedUrl) {
        if (this.ytIframe) this._clearEmbeds();
        this.mode = "soundcloud";
        this.isPlaying = true;
        this.activeKey = "sc:" + resolvedUrl;
        const host = this._ensureHost();
        if (!host) return false;

        if (this.scIframe && this.scUrl === resolvedUrl) {
          try {
            this.scIframe.contentWindow.postMessage(JSON.stringify({ method: "play" }), "*");
          } catch (_) {}
          return true;
        }
        this._clearEmbeds();
        const iframe = document.createElement("iframe");
        iframe.width = "240";
        iframe.height = "135";
        iframe.allow = "autoplay";
        iframe.src =
          "https://w.soundcloud.com/player/?url=" +
          encodeURIComponent(resolvedUrl) +
          "&auto_play=true&visual=false&show_teaser=false";
        host.appendChild(iframe);
        this.scIframe = iframe;
        this.scUrl = resolvedUrl;
        this.isPlaying = true;
        return true;
      }

      // Direct audio or Google Drive proxy
      this._clearEmbeds();
      this.mode = "audio";
      this.isPlaying = true;
      const el = this.audioEl;
      if (!el || !resolvedUrl) return false;

      const isHttp = typeof window !== "undefined" && (window.location.protocol === "http:" || window.location.protocol === "https:");
      const primaryUrl =
        srcType === "drive" && track.id && isHttp && !String(track.id).startsWith("local-")
          ? "/api/audio?trackId=" + encodeURIComponent(track.id)
          : resolvedUrl;
      const fallbackUrl =
        primaryUrl !== resolvedUrl
          ? resolvedUrl
          : (track.id && isHttp && !String(track.id).startsWith("local-") ? "/api/audio?trackId=" + encodeURIComponent(track.id) : "");

      this.fallbackTried = false;
      el.onerror = () => {
        if (!this.isPlaying) return;
        if (!this.fallbackTried && fallbackUrl && el.src !== fallbackUrl) {
          this.fallbackTried = true;
          el.src = fallbackUrl;
          el.load();
          el.play().catch(() => {});
          return;
        }
        if (typeof cb.onError === "function") {
          cb.onError("Không thể phát âm thanh từ link này.");
        }
      };

      if (el.src !== primaryUrl) {
        el.src = primaryUrl;
        el.load();
      }
      const p = el.play();
      if (p && typeof p.catch === "function") {
        p.catch((err) => {
          if (err && err.name === "NotAllowedError" && typeof cb.onAutoplayBlocked === "function") {
            cb.onAutoplayBlocked(err);
          }
        });
      }
      return true;
    }

    stop() {
      this.isPlaying = false;
      if (this.audioEl) {
        try { this.audioEl.pause(); } catch (_) {}
      }
      if (this.ytIframe) {
        try {
          this.ytIframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "pauseVideo", args: [] }), "*");
        } catch (_) {}
      }
      if (this.scIframe) {
        try {
          this.scIframe.contentWindow.postMessage(JSON.stringify({ method: "pause" }), "*");
        } catch (_) {}
      }
    }
  }

  global.CHRISTMAS_TRACKS = TRACK_LIST;
  global.christmasAudio = new ChristmasMusicBox();
  global.parseUniversalMusicUrl = parseUniversalMusicUrl;
  global.resolveMusicMetadataClient = resolveMusicMetadataClient;
  global.universalLinkAudio = new UniversalLinkAudioPlayer();
})(window);

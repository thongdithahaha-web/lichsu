const ALLOWED_DRIVE_IDS = new Set([
  "1HirhDyqbkCS7now8mlyI1W4FZ-vQbnT_",
  "1XUKH3qh4rzeVkpnYIqZPP-0DJbDTOexN",
  "1QmRj2OCLo8eKDEtfX5yAirJmRx4CJZ7I",
  "1togDXdAyIhdVWMDrntCekHFzxMsbq6up",
  "1S_9VL5NKHc0zk01cLmfbo36SlDkX5Rt-",
  "1NO3tJhKtPb71C-SbN55EiUzerSYO2Yzy",
  "1PswJnktygcWk-w-ZU3sMZuNp3Jzmt8Zz",
  "11ZQAUVvuA6tPQJIT0fUXvYtaXTonDVy1",
  "1Yxt9xkDTyofN-DkaIe0V7ijvH3mgXvCq",
  "1EfntfwP7q2IvZVOL19-_3ehAr0JWEAbf",
  "1pCvDpn8TLPeYNSUjvaQLGpB6qN3WlnHM",
  "1JgOqDjv6_w8OJYLCxCma-k75J9BKcjrw",
  "1hwrcM57Q88cJyly0PzaB6FlmJC2Hfq4Q",
  "1coSATwOioS-BJqKftVHaV832GHlaeBNs"
]);

const CMS_BLOB_PATH = "state/cms.json";
const CMS_REDIS_KEY = "lekimlam:cms:v1";

function jsonRes(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}

function isPrivateOrBlockedHost(hostname) {
  const h = String(hostname || "").toLowerCase().replace(/^\[|\]$/g, "");
  if (!h) return true;
  if (h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") || h.endsWith(".internal")) return true;
  if (h === "::1" || h === "::" || h.startsWith("fe80:") || h.startsWith("fc") || h.startsWith("fd")) return true;
  const ipv4 = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const a = Number(ipv4[1]);
    const b = Number(ipv4[2]);
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
  }
  return false;
}

function parseSafeHttpUrl(rawUrl) {
  let text = String(rawUrl || "").trim();
  if (!text) return null;
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(text)) text = "https://" + text;
  try {
    const u = new URL(text);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    if (isPrivateOrBlockedHost(u.hostname)) return null;
    return u;
  } catch (_) {
    return null;
  }
}

function decodeHtmlEntities(str) {
  return String(str || "")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .trim();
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

function classifyDirectPlatform(u) {
  const host = (u.hostname || "").toLowerCase().replace(/^www\./, "");

  // YouTube
  let ytId = "";
  if (host === "youtu.be") {
    const seg = (u.pathname.split("/").filter(Boolean)[0] || "").trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(seg)) ytId = seg;
  } else if (["youtube.com", "m.youtube.com", "music.youtube.com", "youtube-nocookie.com"].includes(host)) {
    const v = (u.searchParams.get("v") || "").trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(v)) ytId = v;
    else {
      const parts = u.pathname.split("/").filter(Boolean);
      if (parts.length >= 2 && ["shorts", "embed", "live", "v"].includes(parts[0]) && /^[A-Za-z0-9_-]{11}$/.test(parts[1])) {
        ytId = parts[1];
      }
    }
  }
  if (ytId) {
    return {
      sourceType: "youtube",
      embedId: ytId,
      url: "https://www.youtube.com/watch?v=" + ytId,
      title: "Nhạc YouTube (" + ytId + ")",
      artist: "YouTube",
      contentType: "video/youtube",
      providerLabel: "YouTube"
    };
  }

  // SoundCloud
  if (host === "w.soundcloud.com" && u.searchParams.get("url")) {
    const inner = parseSafeHttpUrl(u.searchParams.get("url"));
    if (inner) return classifyDirectPlatform(inner);
  }
  if (host === "soundcloud.com" || host === "m.soundcloud.com") {
    const parts = u.pathname.split("/").filter(Boolean);
    return {
      sourceType: "soundcloud",
      embedId: "",
      url: u.toString().split("#")[0],
      title: parts.length >= 2 ? parts[parts.length - 1].replace(/[-_]+/g, " ") : "SoundCloud Track",
      artist: parts.length >= 2 ? parts[0].replace(/[-_]+/g, " ") : "SoundCloud",
      contentType: "audio/soundcloud",
      providerLabel: "SoundCloud"
    };
  }

  // Google Drive
  if (host === "drive.google.com" || host === "docs.google.com" || host === "drive.usercontent.google.com") {
    const m = u.pathname.match(/\/file\/d\/([A-Za-z0-9_-]{10,})/);
    const qId = (u.searchParams.get("id") || "").trim();
    const driveId = m ? m[1] : /^[A-Za-z0-9_-]{10,}$/.test(qId) ? qId : "";
    if (driveId) {
      return {
        sourceType: "drive",
        embedId: driveId,
        url: "https://drive.usercontent.google.com/download?id=" + encodeURIComponent(driveId) + "&export=download&confirm=t",
        title: "Google Drive Audio",
        artist: "Google Drive",
        contentType: "audio/mpeg",
        providerLabel: "Google Drive"
      };
    }
  }

  // Dropbox
  if (host.includes("dropbox.com") || host.includes("dropboxusercontent.com")) {
    const cloned = new URL(u.toString());
    cloned.searchParams.delete("dl");
    cloned.searchParams.set("raw", "1");
    return {
      sourceType: "audio",
      embedId: "",
      url: cloned.toString(),
      title: cleanUrlTitle(cloned.toString()),
      artist: "Dropbox",
      contentType: "audio/mpeg",
      providerLabel: "Dropbox"
    };
  }

  // GitHub blob -> raw
  if (host === "github.com") {
    const gh = u.pathname.match(/^\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/);
    if (gh) {
      const raw = `https://raw.githubusercontent.com/${gh[1]}/${gh[2]}/${gh[3]}/${gh[4]}`;
      return {
        sourceType: "audio",
        embedId: "",
        url: raw,
        title: cleanUrlTitle(raw),
        artist: "GitHub Raw",
        contentType: "audio/mpeg",
        providerLabel: "GitHub Raw"
      };
    }
  }

  return null;
}

async function fetchFollowingSafeRedirects(startUrl, maxHops = 5) {
  let currentUrl = startUrl;
  for (let hop = 0; hop <= maxHops; hop++) {
    const parsed = parseSafeHttpUrl(currentUrl);
    if (!parsed) throw new Error("URL không hợp lệ hoặc bị chặn.");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    let res;
    try {
      res = await fetch(parsed.toString(), {
        method: "GET",
        redirect: "manual",
        signal: ctrl.signal,
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
          Accept: "text/html,application/xhtml+xml,audio/*;q=0.9,*/*;q=0.8"
        }
      });
    } finally {
      clearTimeout(timer);
    }

    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get("location");
      if (!loc) return { res, finalUrl: parsed.toString() };
      currentUrl = new URL(loc, parsed.toString()).toString();
      continue;
    }
    return { res, finalUrl: parsed.toString() };
  }
  throw new Error("Link chuyển hướng quá nhiều lần.");
}

function extractFilenameFromHeaders(headers, fallbackUrl) {
  const disp = headers.get("content-disposition") || "";
  const utf8 = disp.match(/filename\*\s*=\s*UTF-8''([^;]+)/i);
  if (utf8) {
    try {
      return decodeURIComponent(utf8[1]).replace(/\.[a-z0-9]{2,5}$/i, "").trim();
    } catch (_) {}
  }
  const plain = disp.match(/filename\s*=\s*"?([^";]+)"?/i);
  if (plain) return plain[1].replace(/\.[a-z0-9]{2,5}$/i, "").trim();
  return cleanUrlTitle(fallbackUrl);
}

function extractAudioFromHtml(html, baseUrl) {
  const getMeta = (prop) => {
    const r1 = new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]+content=["']([^"']+)["']`, "i");
    const r2 = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${prop}["']`, "i");
    const m = html.match(r1) || html.match(r2);
    return m ? decodeHtmlEntities(m[1]) : "";
  };

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const pageTitle = getMeta("og:title") || getMeta("twitter:title") || (titleMatch ? decodeHtmlEntities(titleMatch[1]) : "");
  const pageArtist = getMeta("music:musician") || getMeta("author") || getMeta("og:site_name") || "";

  const candidates = [];
  const pushCandidate = (raw, kind) => {
    if (!raw) return;
    const cleaned = decodeHtmlEntities(raw).replace(/\\u002F/gi, "/").replace(/\\\//g, "/");
    try {
      const abs = new URL(cleaned, baseUrl).toString();
      if (parseSafeHttpUrl(abs)) candidates.push({ url: abs, kind });
    } catch (_) {}
  };

  pushCandidate(getMeta("og:audio:secure_url"), "audio");
  pushCandidate(getMeta("og:audio"), "audio");
  pushCandidate(getMeta("twitter:player:stream"), "audio");

  const audioTagRe = /<(?:audio|source)[^>]+src=["']([^"']+)["']/gi;
  let m;
  while ((m = audioTagRe.exec(html))) {
    pushCandidate(m[1], "audio");
  }

  // MediaFire direct button
  const mfMatch = html.match(/href=["'](https:\/\/download[^"']*mediafire\.com\/[^"']+)["']/i);
  if (mfMatch) pushCandidate(mfMatch[1], "audio");

  // Bandcamp / JSON stream URLs
  const bcMatch = html.match(/"mp3-128"\s*:\s*"([^"]+)"/i);
  if (bcMatch) pushCandidate(bcMatch[1], "audio");

  const jsonAudioRe = /"(?:contentUrl|audioUrl|playAddr|playUrl|streamUrl|src)"\s*:\s*"(https?:[^"]+\.(?:mp3|m4a|wav|ogg|aac|flac|opus|mp4)[^"]*)"/gi;
  while ((m = jsonAudioRe.exec(html))) {
    pushCandidate(m[1], "audio");
  }

  // Generic direct audio URLs embedded in page
  const rawAudioRe = /(https?:\/\/[^\s"'<>\\]+\.(?:mp3|m4a|wav|ogg|aac|flac|opus)(?:\?[^\s"'<>\\]*)?)/gi;
  while ((m = rawAudioRe.exec(html))) {
    pushCandidate(m[1], "audio");
  }

  // Embedded YouTube / SoundCloud players inside webpage
  const ytEmbed = html.match(/https?:\/\/(?:www\.)?(?:youtube\.com|youtube-nocookie\.com)\/embed\/([A-Za-z0-9_-]{11})/i);
  if (ytEmbed) pushCandidate("https://www.youtube.com/watch?v=" + ytEmbed[1], "youtube");
  const scEmbed = html.match(/https?:\/\/w\.soundcloud\.com\/player\/\?[^"']*url=([^&"']+)/i);
  if (scEmbed) {
    try {
      pushCandidate(decodeURIComponent(scEmbed[1]), "soundcloud");
    } catch (_) {}
  }

  return { pageTitle, pageArtist, candidates };
}

export async function resolveAnyMusicLink(rawUrl) {
  const initialUrl = parseSafeHttpUrl(rawUrl);
  if (!initialUrl) {
    return { ok: false, error: "Link không hợp lệ hoặc bị chặn (chỉ hỗ trợ http:// hoặc https:// công khai)." };
  }

  let classified = classifyDirectPlatform(initialUrl);

  // Known platforms that enrich nicely via oEmbed or filename check
  if (classified && classified.sourceType === "youtube") {
    try {
      const oe = await fetch("https://www.youtube.com/oembed?url=" + encodeURIComponent(classified.url) + "&format=json");
      if (oe.ok) {
        const meta = await oe.json();
        if (meta && meta.title) classified.title = String(meta.title).trim().slice(0, 120);
        if (meta && meta.author_name) classified.artist = String(meta.author_name).trim().slice(0, 100);
      }
    } catch (_) {}
    return { ok: true, track: { ...classified, sourceUrl: initialUrl.toString() } };
  }

  if (classified && classified.sourceType === "soundcloud") {
    try {
      const oe = await fetch("https://soundcloud.com/oembed?format=json&url=" + encodeURIComponent(classified.url));
      if (oe.ok) {
        const meta = await oe.json();
        if (meta && meta.title) classified.title = String(meta.title).trim().slice(0, 120);
        if (meta && meta.author_name) classified.artist = String(meta.author_name).trim().slice(0, 100);
      }
    } catch (_) {}
    return { ok: true, track: { ...classified, sourceUrl: initialUrl.toString() } };
  }

  if (classified && classified.sourceType === "drive") {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 5000);
      const driveRes = await fetch(classified.url, { method: "GET", redirect: "follow", signal: ctrl.signal });
      clearTimeout(timer);
      const fname = extractFilenameFromHeaders(driveRes.headers, "");
      if (fname && fname !== "download") classified.title = fname.slice(0, 120);
      if (driveRes.body && typeof driveRes.body.cancel === "function") driveRes.body.cancel().catch(() => {});
    } catch (_) {}
    return { ok: true, track: { ...classified, sourceUrl: initialUrl.toString() } };
  }

  // Direct fetch & redirect unwrap for Dropbox/GitHub/Direct/Shortlinks/Any Web Page
  const targetUrl = classified ? classified.url : initialUrl.toString();
  try {
    const { res, finalUrl } = await fetchFollowingSafeRedirects(targetUrl);
    const finalParsed = parseSafeHttpUrl(finalUrl);
    if (finalParsed) {
      const redirectedPlatform = classifyDirectPlatform(finalParsed);
      if (redirectedPlatform && (redirectedPlatform.sourceType === "youtube" || redirectedPlatform.sourceType === "soundcloud" || redirectedPlatform.sourceType === "drive")) {
        if (res.body && typeof res.body.cancel === "function") res.body.cancel().catch(() => {});
        return resolveAnyMusicLink(redirectedPlatform.url);
      }
    }

    const ct = (res.headers.get("content-type") || "").toLowerCase();
    const cl = Number(res.headers.get("content-length") || 0) || 0;

    if (ct.startsWith("audio/") || ct.includes("application/ogg") || ct.startsWith("video/mp4") || ct.startsWith("video/webm")) {
      if (res.body && typeof res.body.cancel === "function") res.body.cancel().catch(() => {});
      const title = (classified && classified.title) || extractFilenameFromHeaders(res.headers, finalUrl);
      const artist = (classified && classified.artist) || (finalParsed ? finalParsed.hostname.replace(/^www\./, "") : "Web Audio");
      return {
        ok: true,
        track: {
          sourceType: "audio",
          embedId: "",
          sourceUrl: initialUrl.toString(),
          url: finalUrl,
          title: String(title || "Nhạc từ link").slice(0, 120),
          artist: String(artist || "Web Audio").slice(0, 100),
          size: cl,
          contentType: ct.split(";")[0].trim() || "audio/mpeg",
          providerLabel: (classified && classified.providerLabel) || "Link Audio"
        }
      };
    }

    if (ct.includes("text/html") || ct.includes("application/xhtml+xml")) {
      const text = (await res.text()).slice(0, 450000);
      const extracted = extractAudioFromHtml(text, finalUrl);
      if (extracted.candidates.length > 0) {
        const first = extracted.candidates[0];
        if (first.kind === "youtube" || first.kind === "soundcloud") {
          return resolveAnyMusicLink(first.url);
        }
        return {
          ok: true,
          track: {
            sourceType: "audio",
            embedId: "",
            sourceUrl: initialUrl.toString(),
            url: first.url,
            title: String(extracted.pageTitle || cleanUrlTitle(first.url)).slice(0, 120),
            artist: String(extracted.pageArtist || (finalParsed ? finalParsed.hostname.replace(/^www\./, "") : "Web Audio")).slice(0, 100),
            size: 0,
            contentType: "audio/mpeg",
            providerLabel: "Trích từ trang web"
          }
        };
      }
      return {
        ok: false,
        error: "Trang web này không công khai file âm thanh trực tiếp. Hãy dán link YouTube, SoundCloud, Google Drive, Dropbox, GitHub Raw hoặc link trực tiếp (.mp3, .m4a, .wav, .ogg)."
      };
    }

    if (res.body && typeof res.body.cancel === "function") res.body.cancel().catch(() => {});
    if (classified && classified.sourceType === "audio") {
      return { ok: true, track: { ...classified, sourceUrl: initialUrl.toString(), size: cl } };
    }
    return {
      ok: false,
      error: "Đường dẫn trả về định dạng không phải âm thanh (" + (ct || "không rõ") + ")."
    };
  } catch (err) {
    if (classified && classified.sourceType === "audio") {
      return { ok: true, track: { ...classified, sourceUrl: initialUrl.toString(), size: 0 } };
    }
    return { ok: false, error: "Không đọc được link này: " + ((err && err.message) || String(err)) };
  }
}

async function readCmsTracksServer() {
  const rUrl = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "").trim().replace(/\/+$/, "");
  const rTok = (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "").trim();
  if (rUrl && rTok) {
    try {
      const r = await fetch(rUrl, {
        method: "POST",
        headers: { Authorization: "Bearer " + rTok, "Content-Type": "application/json" },
        body: JSON.stringify(["GET", CMS_REDIS_KEY]),
        cache: "no-store"
      });
      if (r.ok) {
        const d = await r.json();
        if (d && typeof d.result === "string") {
          const parsed = JSON.parse(d.result);
          if (parsed && parsed.music && Array.isArray(parsed.music.tracks)) return parsed.music.tracks;
        }
      }
    } catch (_) {}
  }

  const blobTok = String(process.env.BLOB_READ_WRITE_TOKEN || "").trim();
  const m = blobTok.match(/^vercel_blob_rw_([a-zA-Z0-9]+)_/);
  if (m) {
    try {
      const bUrl = "https://" + m[1].toLowerCase() + ".public.blob.vercel-storage.com/" + CMS_BLOB_PATH + "?_t=" + Date.now();
      const r = await fetch(bUrl, { cache: "no-store" });
      if (r.ok) {
        const parsed = await r.json();
        if (parsed && parsed.music && Array.isArray(parsed.music.tracks)) return parsed.music.tracks;
      }
    } catch (_) {}
  }
  return [];
}

export async function OPTIONS() {
  return jsonRes({ ok: true }, 200);
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const rawUrl = String(body.url || "").trim();
    if (!rawUrl) return jsonRes({ ok: false, error: "Thiếu đường dẫn URL." }, 400);
    const resolved = await resolveAnyMusicLink(rawUrl);
    return jsonRes(resolved, resolved.ok ? 200 : 400);
  } catch (err) {
    return jsonRes({ ok: false, error: (err && err.message) || "Lỗi phân tích link." }, 500);
  }
}

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const id = (url.searchParams.get("id") || "").trim();
    const trackId = (url.searchParams.get("trackId") || "").trim();

    let upstreamUrl = "";

    if (id) {
      if (!ALLOWED_DRIVE_IDS.has(id)) {
        return new Response(JSON.stringify({ ok: false, error: "Audio ID not allowed." }), {
          status: 400,
          headers: { "Content-Type": "application/json; charset=utf-8" }
        });
      }
      upstreamUrl = `https://drive.usercontent.google.com/download?id=${encodeURIComponent(id)}&export=download&confirm=t`;
    } else if (trackId) {
      const tracks = await readCmsTracksServer();
      const trk = tracks.find((t) => t && t.id === trackId && t.enabled !== false);
      if (!trk || !trk.url) {
        return jsonRes({ ok: false, error: "Không tìm thấy bài nhạc." }, 404);
      }
      const safe = parseSafeHttpUrl(trk.url);
      if (!safe) {
        return jsonRes({ ok: false, error: "URL nhạc không hợp lệ." }, 400);
      }
      upstreamUrl = safe.toString();
    } else {
      return jsonRes({ ok: false, error: "Missing audio id or trackId." }, 400);
    }

    const forwardHeaders = {
      "User-Agent": "Mozilla/5.0"
    };
    const rangeHeader = request.headers.get("range");
    if (rangeHeader) {
      forwardHeaders.Range = rangeHeader;
    }

    const upstream = await fetch(upstreamUrl, {
      method: "GET",
      headers: forwardHeaders,
      redirect: "follow"
    });

    if (!upstream.ok && upstream.status !== 206) {
      console.error("[audio] upstream error:", id || trackId, upstream.status);
      return new Response("Upstream audio unavailable", { status: 502 });
    }

    const headers = new Headers();
    headers.set("Content-Type", upstream.headers.get("content-type") || "audio/mpeg");
    headers.set("Accept-Ranges", "bytes");
    headers.set("Cache-Control", id ? "public, max-age=86400, s-maxage=86400" : "public, max-age=3600");
    headers.set("Access-Control-Allow-Origin", "*");

    const contentLength = upstream.headers.get("content-length");
    if (contentLength) headers.set("Content-Length", contentLength);

    const contentRange = upstream.headers.get("content-range");
    if (contentRange) headers.set("Content-Range", contentRange);

    return new Response(upstream.body, {
      status: upstream.status,
      headers
    });
  } catch (err) {
    console.error("[audio] proxy error:", err);
    return new Response("Audio stream error", { status: 500 });
  }
}

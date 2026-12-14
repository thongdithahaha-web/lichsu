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

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const id = (url.searchParams.get("id") || "").trim();

    if (!ALLOWED_DRIVE_IDS.has(id)) {
      return new Response(JSON.stringify({ ok: false, error: "Audio ID not allowed." }), {
        status: 400,
        headers: { "Content-Type": "application/json; charset=utf-8" }
      });
    }

    const upstreamUrl = `https://drive.usercontent.google.com/download?id=${encodeURIComponent(id)}&export=download&confirm=t`;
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
      console.error("[audio] upstream error:", id, upstream.status);
      return new Response("Upstream audio unavailable", { status: 502 });
    }

    const headers = new Headers();
    headers.set("Content-Type", upstream.headers.get("content-type") || "audio/mpeg");
    headers.set("Accept-Ranges", "bytes");
    headers.set("Cache-Control", "public, max-age=86400, s-maxage=86400");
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

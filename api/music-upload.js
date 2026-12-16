import { handleUpload } from "@vercel/blob/client";

function getExpectedPasscode() {
  const envPass = process.env.ADMIN_PASSCODE;
  return envPass && envPass.trim() ? envPass.trim() : "Lam*2025";
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0"
    }
  });
}

export async function POST(request) {
  try {
    const body = await request.json();

    const jsonResp = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        let meta = {};
        try {
          meta = clientPayload ? JSON.parse(clientPayload) : {};
        } catch (_) {}

        const headerPass = request.headers.get("x-admin-passcode") || "";
        const providedPass = String(headerPass || meta.passcode || "").trim();
        if (!providedPass || providedPass !== getExpectedPasscode()) {
          throw new Error("Sai mã quản trị (401).");
        }

        return {
          allowedContentTypes: [
            "audio/mpeg",
            "audio/mp3",
            "audio/wav",
            "audio/x-wav",
            "audio/ogg",
            "audio/mp4",
            "audio/x-m4a",
            "audio/aac",
            "audio/webm",
            "audio/flac",
            "application/octet-stream"
          ],
          maximumSizeInBytes: 50 * 1024 * 1024, // 50 MB max per audio file
          addRandomSuffix: true
        };
      },
      onUploadCompleted: async ({ blob }) => {
        console.log("[music-upload] completed:", blob && blob.pathname);
      }
    });

    return jsonResponse(jsonResp, 200);
  } catch (err) {
    console.error("[music-upload] error:", err);
    const msg = err && err.message ? err.message : "Upload failed";
    const status = msg.includes("401") || msg.includes("quản trị") ? 401 : 400;
    return jsonResponse({ error: msg }, status);
  }
}

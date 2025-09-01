import { NextRequest } from "next/server";
export const runtime = "edge";

export async function POST(req: NextRequest) {
  const { message, sessionId, mode } = await req.json().catch(() => ({}));
  if (!message || typeof message !== "string") {
    return new Response("Mensaje requerido", { status: 400 });
  }

  const WEBHOOK_URL = process.env.N8N_WEBHOOK_URL;
  if (!WEBHOOK_URL) {
    // Error claro si la env no está cargada
    return new Response("Falta N8N_WEBHOOK_URL en .env.local", { status: 500 });
  }

  const r = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, sessionId, mode }),
  });

  if (!r.ok || !r.body) {
    const txt = await r.text().catch(() => "");
    return new Response(txt || "n8n error", { status: 502 });
  }

  return new Response(r.body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    status: 200,
  });
}

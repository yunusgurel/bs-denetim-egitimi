// Denetçi Asistanı – Vercel sunucu fonksiyonu
// Tarayıcı ile Claude API arasında aracıdır. API anahtarı yalnızca Vercel ortam
// değişkeninde (ANTHROPIC_API_KEY) durur; sayfaya hiçbir zaman gönderilmez.
//
// Ortam değişkenleri (Vercel > Project > Settings > Environment Variables):
//   ANTHROPIC_API_KEY   zorunlu
//   ANTHROPIC_MODEL     isteğe bağlı (varsayılan: claude-sonnet-5-5)
//   ALLOWED_ORIGINS     isteğe bağlı, virgülle ayrılmış (varsayılan: https://yunusgurel.github.io)

const KEY = process.env.ANTHROPIC_API_KEY || "";
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5";
const ORIGINS = (process.env.ALLOWED_ORIGINS || "https://yunusgurel.github.io")
  .split(",").map(s => s.trim()).filter(Boolean);
const MAX_BODY = 400_000;     // bayt
const PER_MIN = 30;           // IP başına dakikada istek
const hits = new Map();

function cors(req, res) {
  const o = req.headers.origin;
  if (o && ORIGINS.includes(o)) {
    res.setHeader("Access-Control-Allow-Origin", o);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }
}
function limited(ip) {
  const now = Date.now();
  const a = (hits.get(ip) || []).filter(t => now - t < 60_000);
  a.push(now); hits.set(ip, a);
  return a.length > PER_MIN;
}
const okBlock = b => b && typeof b === "object" &&
  ["text", "tool_use", "tool_result"].includes(b.type);
function validMessages(m) {
  if (!Array.isArray(m) || !m.length || m.length > 40) return false;
  if (m[0].role !== "user" || m[m.length - 1].role !== "user") return false;
  return m.every(x => x && (x.role === "user" || x.role === "assistant") &&
    ((typeof x.content === "string" && x.content.trim()) ||
     (Array.isArray(x.content) && x.content.length && x.content.every(okBlock))));
}
function validTools(t) {
  return t === undefined || (Array.isArray(t) && t.length <= 8 &&
    t.every(x => x && typeof x.name === "string" && typeof x.description === "string"));
}

export default async function handler(req, res) {
  cors(req, res);
  if (req.method === "OPTIONS") return res.status(204).end();
  // Sayfa bu istekle backend'in hazır olup olmadığını öğrenir.
  if (req.method === "GET") return res.status(200).json({ ok: true, configured: !!KEY });
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  if (!KEY) return res.status(503).json({ error: "not_configured" });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "?";
  if (limited(ip)) return res.status(429).json({ error: "rate_limited" });

  const body = typeof req.body === "string" ? safeParse(req.body) : req.body;
  if (!body || JSON.stringify(body).length > MAX_BODY) return res.status(413).json({ error: "too_large" });
  if (!validMessages(body.messages) || !validTools(body.tools)) return res.status(400).json({ error: "invalid_request" });

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 1500,
        system: typeof body.system === "string" ? body.system.slice(0, 20_000) : undefined,
        messages: body.messages,
        tools: body.tools,
      }),
    });
    if (!r.ok) return res.status(r.status === 429 ? 429 : 502).json({ error: "upstream_error" });
    const j = await r.json();
    const content = (j.content || []).filter(b => b.type === "text" || b.type === "tool_use");
    return res.status(200).json({ stop_reason: j.stop_reason, content });
  } catch {
    return res.status(502).json({ error: "upstream_error" });
  }
}
function safeParse(s) { try { return JSON.parse(s); } catch { return null; } }

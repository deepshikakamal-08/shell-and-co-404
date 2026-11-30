// Answers are always HTTP 200 with an ok/enabled flag, so the 404 page never logs a console error.
// Shell & Co. — "messages in bottles" guestbook (side quest 01: the guestbook of the lost).
// Notes are built from fixed word tiles, so nobody can post free text: the
// guestbook is safe and kind by design. Stored in Upstash Redis (free tier,
// connected through Vercel Storage). No dependencies: Upstash's REST API via fetch.

const TEMPLATES = 8;   // keep in sync with assets/guestbook.js
const WORDS = 12;
const KEY = "bottles";
const MAX_KEEP = 60;

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(...cmd) {
  const r = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
  });
  if (!r.ok) throw new Error("store " + r.status);
  return (await r.json()).result;
}

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") { try { return JSON.parse(req.body); } catch (e) { return {}; } }
  let raw = "";
  for await (const chunk of req) { raw += chunk; if (raw.length > 1000) break; }
  try { return JSON.parse(raw || "{}"); } catch (e) { return {}; }
}

module.exports = async (req, res) => {
  if (!URL_ || !TOKEN) return send(res, 200, { enabled: false, notes: [], total: 0 });
  try {
    if (req.method === "GET") {
      const [raw, total] = await Promise.all([redis("LRANGE", KEY, 0, 11), redis("GET", KEY + ":count")]);
      const notes = (raw || []).map((s) => { try { return JSON.parse(s); } catch (e) { return null; } }).filter(Boolean);
      return send(res, 200, { enabled: true, notes, total: Number(total) || 0 });
    }
    if (req.method === "POST") {
      const b = await readBody(req);
      const t = Number(b.t), w = Number(b.w);
      if (!Number.isInteger(t) || !Number.isInteger(w) || t < 0 || t >= TEMPLATES || w < 0 || w >= WORDS) {
        return send(res, 200, { ok: false, error: "That note doesn’t fit in a bottle." });
      }
      // Gentle rate limit: 3 bottles per visitor per 10 minutes
      const ip = String(req.headers["x-forwarded-for"] || "anon").split(",")[0].trim().slice(0, 64);
      const rk = "rl:" + ip;
      const n = await redis("INCR", rk);
      if (n === 1) await redis("EXPIRE", rk, 600);
      if (n > 3) return send(res, 200, { ok: false, error: "Shelly can only carry three bottles at a time. Try again in a few minutes." });
      const note = JSON.stringify({ t, w, at: Date.now() });
      await redis("LPUSH", KEY, note);
      await redis("LTRIM", KEY, 0, MAX_KEEP - 1);
      const total = await redis("INCR", KEY + ":count");
      return send(res, 201, { ok: true, total });
    }
    res.setHeader("Allow", "GET, POST");
    return send(res, 405, { error: "Method not allowed" });
  } catch (e) {
    return send(res, 200, { ok: false, enabled: false, error: "The bottle rack is closed for a moment." });
  }
};

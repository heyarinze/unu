// The voice agent's calls to Aethex. The key stays here on the server: set AETHEX_API_KEY in Vercel.
// Switch the voice agent off by setting GUIDE_OFF to 1 (then redeploy). GUIDE_DAILY changes how many tours a day the whole site gets.
import { createHmac, timingSafeEqual } from "node:crypto";
const API = "https://api.aethexai.com/api/v1", AGENT = process.env.GUIDE_AGENT || "63bd0a66-64ac-4746-a523-5beb9c7f15a5", VOICE = "52f5a931-0eac-5a77-94e7-aa3053e99739";
const DAILY = +(process.env.GUIDE_DAILY || 40), MINUTES = 7, SPEECH = 12000, spoken = new Map();
const key = () => (process.env.AETHEX_API_KEY || "").trim(), on = () => !!key() && process.env.GUIDE_OFF != "1";
const call = (method, path, body) => fetch(API + path, { method, headers: { "X-API-Key": key(), "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(20000) });
const read = async r => { const t = await r.text(); try { return t ? JSON.parse(t) : {} } catch { return {} } };
const json = (res, code, o, cache) => { res.statusCode = code; res.setHeader("Content-Type", "application/json"); res.setHeader("Cache-Control", cache || "no-store"); res.end(JSON.stringify(o)) };
// Each tour gets a signed pass, so only tours this site started can use the key, and only for a few minutes
const sign = s => createHmac("sha256", key()).update("unu-guide:" + s).digest("base64url");
const pass = id => { const until = Date.now() + MINUTES * 60000; return until + "." + sign(id + "." + until) };
function valid(id, p) { const [until, mac] = String(p || "").split("."), want = Buffer.from(sign(id + "." + until)), got = Buffer.from(mac || ""); return +until > Date.now() && want.length == got.length && timingSafeEqual(want, got) }
// Two tours a day for each browser. The cookie holds only a short mark for each tour had today, and goes at the visitor's own midnight.
// It's set once a tour has run for 30 seconds, so a dropped line or a microphone that won't start doesn't use up the day
const EACH = 2, seen = req => ((/(?:^|;\s*)unu_tour=([\w.-]+)/.exec(req.headers.cookie || "") || [])[1] || "").split(".").filter(Boolean), had = req => seen(req).length >= EACH;
const mark = (req, res, p, left, id) => { const l = seen(req), m = sign("seen." + id).slice(0, 8); if (!l.includes(m)) l.push(m); if (+String(p).split(".")[0] - MINUTES * 60000 + 30000 < Date.now()) res.setHeader("Set-Cookie", "unu_tour=" + l.slice(-EACH).join(".") + "; Path=/api/guide; Max-Age=" + Math.min(86400, Math.max(60, Math.round(+left) || 43200)) + "; HttpOnly; Secure; SameSite=Strict") };
async function body(req) { if (req.body !== undefined) return typeof req.body == "string" ? JSON.parse(req.body || "{}") : req.body || {}; let s = ""; for await (const c of req) { s += c; if (s.length > 200000) throw new Error("too big") } return s ? JSON.parse(s) : {} }
async function today() { const r = await call("GET", "/conversations?limit=100"); if (!r.ok) throw new Error("count " + r.status); const d = new Date().toISOString().slice(0, 10), l = (await read(r)).data; if (!Array.isArray(l)) throw new Error("count"); return l.filter(c => c.agent_id == AGENT && String(c.created_at).startsWith(d)).length }
export default async function handler(req, res) {
  const action = new URL(req.url, "http://x").pathname.split("/").pop();
  try {
    if (action == "status") return json(res, 200, { on: on() }, "public, max-age=0, s-maxage=300");
    let from = ""; try { from = new URL(req.headers.origin).host } catch {}
    if (req.method != "POST" || !from || from != (req.headers["x-forwarded-host"] || req.headers.host)) return json(res, 403, { error: "Not allowed" });
    if (!on()) return json(res, 503, { error: "off" });
    const b = await body(req);
    if (action == "start") {
      if (had(req)) return json(res, 429, { error: "yours" });
      if (await today() >= DAILY) return json(res, 429, { error: "limit" });
      const r = await call("POST", "/conversation/connect", { agent_id: AGENT }), s = await read(r);
      if (!r.ok || !s.session_id) { console.error("connect", r.status); return json(res, 502, { error: "unavailable" }) }
      return json(res, 200, { session_id: s.session_id, ice_config: s.ice_config, pass: pass(s.session_id) });
    }
    const id = String(b.session || ""); if (!id || !valid(id, b.pass)) return json(res, 403, { error: "No such tour" });
    if (action == "say") {
      const text = String(b.text || "").trim(), n = (spoken.get(id) || 0) + text.length; if (!text || text.length > 700 || n > SPEECH) return json(res, 400, { error: "Too much" });
      const r = await call("POST", "/tts/stream", { text, voice_id: VOICE }); if (!r.ok) { console.error("say", r.status); return json(res, r.status == 429 ? 429 : 502, { error: "unavailable" }) }
      if (spoken.size > 500) spoken.clear(); spoken.set(id, n); mark(req, res, b.pass, b.left, id);
      const pcm = Buffer.from(await r.arrayBuffer()); res.statusCode = 200; res.setHeader("Content-Type", "application/octet-stream"); res.setHeader("Cache-Control", "no-store"); return res.end(pcm);
    }
    const to = "/conversation/" + encodeURIComponent(id), send = {
      offer: () => call("POST", to + "/offer", { sdp: b.sdp, type: "offer" }), ice: () => call("PATCH", to + "/ice", { pc_id: b.pc_id, candidates: b.candidates }),
      tool: () => call("POST", to + "/tool-result", { tool_call_id: b.tool_call_id, result: b.result }), end: () => call("POST", to + "/end") };
    if (!Object.hasOwn(send, action)) return json(res, 404, { error: "Unknown" });
    if (action == "end") mark(req, res, b.pass, b.left, id);
    const r = await send[action](), j = await read(r); if (!r.ok) console.error(action, r.status);
    return json(res, r.ok ? 200 : 502, r.ok ? j : { error: "unavailable" });
  } catch (e) { console.error(action, e.message); if (!res.headersSent) json(res, 502, { error: "unavailable" }) }
}

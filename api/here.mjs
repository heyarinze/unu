// How many people are in the gallery now. Each open tab says hello with a random number every 45 seconds, and is forgotten when it closes, or 100 seconds after the last one.
// Nothing about the visitor is kept: no name, address, page or cookie. The database address is VISITORS_REDIS_URL, set by Vercel.
import net from "node:net";
import tls from "node:tls";
const STAY = 100000, KEY = "here", MAX = 5000;
let line = null, opening = null;
// Just enough of Redis's language for four short commands, so the site needs no packages
const pack = a => "*" + a.length + "\r\n" + a.map(x => "$" + Buffer.byteLength(String(x)) + "\r\n" + x + "\r\n").join("");
function open() {
  const u = new URL(process.env.VISITORS_REDIS_URL), o = { host: u.hostname, port: +(u.port || 6379), servername: u.hostname }, s = u.protocol == "rediss:" ? tls.connect(o) : net.connect(o);
  const c = { s, wait: [], buf: "", dead: false };
  const fail = e => { if (c.dead) return; c.dead = true; if (line == c) line = null; s.destroy(); c.wait.splice(0).forEach(w => w.no(e)) };
  s.setNoDelay(true); s.setTimeout(20000, () => fail(new Error("idle"))); s.on("error", fail); s.on("close", () => fail(new Error("closed")));
  // Every reply asked for here is one line long: +OK, :12 or -ERR
  s.on("data", d => { c.buf += d; for (let i; (i = c.buf.indexOf("\r\n")) >= 0;) { const t = c.buf.slice(0, i); c.buf = c.buf.slice(i + 2); const w = c.wait.shift(); if (!w) return fail(new Error("unexpected reply")); t[0] == "-" ? w.no(new Error(t.slice(1).split(" ")[0])) : w.yes(t[0] == ":" ? +t.slice(1) : t.slice(1)) } });
  c.send = l => { if (c.dead) return Promise.reject(new Error("closed")); const p = l.map(() => new Promise((yes, no) => c.wait.push({ yes, no }))); s.write(l.map(pack).join("")); return Promise.all(p) };
  const pass = decodeURIComponent(u.password), user = decodeURIComponent(u.username);
  return (pass ? c.send([user ? ["AUTH", user, pass] : ["AUTH", pass]]) : Promise.resolve()).then(() => (line = c));
}
async function ask(l) {
  if (!line) line = await (opening = opening || open().finally(() => { opening = null }));
  const c = line; let t; try { return await Promise.race([c.send(l), new Promise((_, no) => { t = setTimeout(() => no(new Error("slow")), 4000) })]) } catch (e) { c.s.destroy(); if (line == c) line = null; throw e } finally { clearTimeout(t) }
}
const json = (res, code, o) => { res.statusCode = code; res.setHeader("Content-Type", "application/json"); res.setHeader("Cache-Control", "no-store"); res.end(JSON.stringify(o)) };
export default async function handler(req, res) {
  try {
    let from = ""; try { from = new URL(req.headers.origin).host } catch {}
    if (req.method != "POST" || !from || from != (req.headers["x-forwarded-host"] || req.headers.host)) return json(res, 403, { error: "Not allowed" });
    if (!process.env.VISITORS_REDIS_URL) return json(res, 503, { error: "off" });
    const id = new URL(req.url, "http://x").searchParams.get("t") || ""; if (!/^[a-z0-9]{12}$/.test(id)) return json(res, 400, { error: "Bad request" });
    if (new URL(req.url, "http://x").searchParams.get("bye")) { await ask([["ZREM", KEY, id]]); return json(res, 200, {}) }
    const now = Date.now(), r = await ask([["ZREMRANGEBYSCORE", KEY, 0, now - STAY], ["ZADD", KEY, now, id], ["ZREMRANGEBYRANK", KEY, 0, -MAX - 1], ["PEXPIRE", KEY, STAY], ["ZCARD", KEY]]);
    return json(res, 200, { here: r[4] });
  } catch (e) { console.error("here", e.code || e.message); return json(res, 502, { error: "unavailable" }) }
}

// 사이트가 보내는 익명 사용 기록을 날짜별 횟수로 쌓는다 (Cloudflare Pages Functions + D1).
// D1 데이터베이스를 Pages 프로젝트에 "DB"라는 이름으로 연결해야 동작한다. 연결 전에는 아무것도 안 하고 넘어감.
// 저장하는 것: (날짜, 항목, 횟수) 뿐. 누가 보냈는지(IP 등)는 저장하지 않는다.
const PREFIX = new Set(["visit", "search", "ask", "q", "zero", "relax", "open", "pick", "share", "sort", "page"]);
const KEY = /^([a-z]{1,8})(?::([a-z0-9]{1,16}))?$/;
const CORS = { "Access-Control-Allow-Origin": "*" };

export async function onRequestPost({ request, env }) {
  if (!env.DB) return new Response(null, { status: 204, headers: CORS });
  let body;
  try { body = JSON.parse((await request.text()).slice(0, 4000)); } catch { return new Response(null, { status: 400, headers: CORS }); }
  const keys = [...new Set((Array.isArray(body?.k) ? body.k : [])
    .filter((k) => typeof k === "string" && KEY.test(k) && PREFIX.has(k.match(KEY)[1])))].slice(0, 24);
  if (!keys.length) return new Response(null, { status: 204, headers: CORS });

  const day = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10); // 한국 날짜
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS counts (day TEXT NOT NULL, key TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, key))").run();
  await env.DB.batch(keys.map((k) =>
    env.DB.prepare("INSERT INTO counts (day, key, n) VALUES (?, ?, 1) ON CONFLICT (day, key) DO UPDATE SET n = n + 1").bind(day, k)));
  return new Response(null, { status: 204, headers: CORS });
}

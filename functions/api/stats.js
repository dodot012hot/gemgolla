// 쌓인 사용 기록 합계를 돌려준다. 횟수만 있어서 공개돼도 문제없는 정보.
// 예: /api/stats?days=7 → 최근 7일 (날짜, 항목, 횟수)
export async function onRequestGet({ request, env }) {
  const headers = { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store" };
  if (!env.DB) return new Response(JSON.stringify({ ready: false, note: "D1 데이터베이스가 아직 연결되지 않음" }), { headers });
  const days = Math.min(Math.max(Number(new URL(request.url).searchParams.get("days")) || 7, 1), 90);
  const from = new Date(Date.now() + 9 * 3600000 - (days - 1) * 86400000).toISOString().slice(0, 10);
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS counts (day TEXT NOT NULL, key TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, key))").run();
  const { results } = await env.DB.prepare("SELECT day, key, n FROM counts WHERE day >= ? ORDER BY day, key").bind(from).all();
  return new Response(JSON.stringify({ ready: true, from, rows: results }), { headers });
}

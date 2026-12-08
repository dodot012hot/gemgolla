// 익명 사용 통계: 어떤 조건으로 찾고 어떤 기능을 쓰는지 "횟수"만 센다.
// 검색 문장, IP, 쿠키, 기기 정보는 보내지 않는다. 받는 쪽은 functions/api/log.js (Cloudflare Pages)
import type { Query } from "./logic";

const ENDPOINT = "https://gemgolla.pages.dev/api/log";
const LIVE = /(^|\.)gemgolla\.(pages\.dev|vercel\.app)$/;

export function track(...keys: string[]) {
  if (!LIVE.test(window.location.hostname) || !keys.length) return;
  try { navigator.sendBeacon?.(ENDPOINT, JSON.stringify({ k: keys })); } catch { /* 통계는 실패해도 그만 */ }
}

/** 조건을 짧은 기호로: p4(4명) c20000(2만원 이하) mcoop ltshort dnew k s b gnoinfo thorror */
export function condTokens(q: Query): string[] {
  const t: string[] = [];
  if (q.players) t.push("p" + q.players);
  if (q.price !== null) t.push("c" + q.price);
  if (q.mode) t.push("m" + q.mode);
  if (q.len) t.push("l" + q.len);
  if (q.disc) t.push("d" + q.disc);
  if (q.ko) t.push("k");
  if (q.sale) t.push("s");
  if (q.big) t.push("b");
  if (q.group) t.push("g" + q.group);
  for (const tag of q.tags) t.push("t" + tag);
  return t;
}

// 겜골라 점검: 문장 인식, 필터·정렬·공유 링크, 게임 데이터 검사
// 사용법: npm test   (Node 22.18 이상: src/logic.ts를 바로 불러옴)
// 실패가 하나라도 있으면 종료 코드 1
import { readFile } from "node:fs/promises";
import * as L from "../src/logic.ts";
import { CASES } from "../tests/parse-cases.mjs";

let failed = 0;
const fail = (msg) => { failed++; console.log("✗ " + msg); };
const section = (t) => console.log(`\n## ${t}`);

// 1. 문장 인식
section("문장 인식");
let parseFail = 0;
for (const [t, exp] of CASES) {
  const r = L.parse(t), bad = [];
  for (const [k, v] of Object.entries(exp)) {
    const got = r[k];
    const ok = k === "tags" ? JSON.stringify([...got].sort()) === JSON.stringify([...v].sort()) : got === v;
    if (!ok) bad.push(`${k}: 기대 ${JSON.stringify(v)} / 실제 ${JSON.stringify(got)}`);
  }
  if (bad.length) { parseFail++; fail(`"${t}"  ${bad.join(", ")}`); }
}
console.log(`${CASES.length - parseFail}/${CASES.length} 통과`);

// 2. 게임 데이터
section("게임 데이터");
const { games: G, updatedAt } = JSON.parse(await readFile("public/games.json", "utf8"));
const TAGS = Object.keys(L.TAGN);
const ids = new Set();
let dataFail = 0;
for (const g of G) {
  const e = [];
  if (ids.has(g.appid)) e.push("중복");
  ids.add(g.appid);
  if (!g.name) e.push("이름 없음");
  if (g.group === "single") { if (g.min !== 1 || g.max !== 1 || g.mode !== "solo") e.push("싱글 값"); }
  else if (g.group === "noinfo") { if (!["coop", "pvp", "both"].includes(g.mode)) e.push("mode " + g.mode); }
  else if (g.group !== undefined) e.push("group " + g.group);
  else {
    if (!(g.min >= 1 && g.max >= 2 && g.max >= g.min && g.max <= 100)) e.push(`인원 ${g.min}-${g.max}`);
    if (!["coop", "pvp", "both"].includes(g.mode)) e.push("mode " + g.mode);
  }
  if (!["short", "mid", "long"].includes(g.len)) e.push("len " + g.len);
  if (!g.tags?.length || g.tags.some((t) => !TAGS.includes(t))) e.push("tags " + g.tags);
  if (!g.desc || g.desc.length < 5) e.push("설명");
  if (typeof g.price !== "number" || g.price < 0) e.push("가격");
  if (g.finalPrice !== undefined && (g.finalPrice > g.price || !g.discount)) e.push(`할인 ${g.price}→${g.finalPrice}`);
  if (e.length) { dataFail++; fail(`${g.appid} ${g.name}: ${e.join(", ")}`); }
}
const days = (Date.now() - new Date(updatedAt).getTime()) / 86400000;
if (days > 2) fail(`마지막 갱신이 ${Math.floor(days)}일 전 (${updatedAt})`);
console.log(`게임 ${G.length}개, 문제 ${dataFail}개, 마지막 갱신 ${updatedAt}`);

// 3. 필터: 결과가 조건을 지키는지
section("필터");
const Q = (o) => ({ ...L.EMPTY, tags: [], ...o });
const check = (name, q, pred) => {
  const { list, note } = L.recommend(G, Q(q));
  if (note) return;
  const bad = list.filter((g) => !pred(g));
  if (bad.length) fail(`${name}: 조건에 안 맞는 게임 ${bad.length}개 (예: ${bad.slice(0, 3).map((g) => g.name).join(", ")})`);
};
check("기본", {}, (g) => !g.group && !L.isBig(g));
check("인원 정보 없음", { group: "noinfo", big: true }, (g) => g.group === "noinfo");
check("싱글", { group: "single", big: true }, (g) => g.group === "single");
for (const p of [1, 2, 3, 4, 6, 8, 16]) check(`${p}명`, { players: p }, (g) => g.min <= p && p <= g.max);
for (const c of [0, 10000, 30000]) check(`${c}원 이하`, { price: c }, (g) => L.nowPrice(g) <= c);
check("할인", { sale: true }, L.onSale);
check("경쟁", { mode: "pvp" }, (g) => g.mode === "pvp" || g.mode === "both");
check("협동", { mode: "coop" }, (g) => g.mode === "coop" || g.mode === "both");
for (const l of ["short", "mid", "long"]) check(`길이 ${l}`, { len: l }, (g) => g.len === l);
check("신작", { disc: "new" }, L.isNew);
check("숨은 명작", { disc: "gem" }, L.isGem);
check("유명작 빼기", { disc: "nohit" }, (g) => !L.isHit(g));
check("한국어", { ko: "text" }, (g) => g.ko === "audio" || g.ko === "text");
for (const t of TAGS) check(`태그 ${t}`, { tags: [t] }, (g) => g.tags.includes(t));

// 4. 정렬
section("정렬");
const all = L.recommend(G, Q({ big: true })).list;
const sorted = (key, f) => { const a = L.sortGames(all, key); if (!a.every((g, i) => i === 0 || f(a[i - 1], g))) fail(`정렬 ${key}`); };
sorted("price", (a, b) => L.nowPrice(a) <= L.nowPrice(b));
sorted("sale", (a, b) => (a.discount ?? 0) >= (b.discount ?? 0));
sorted("reviews", (a, b) => (a.reviews ?? -1) >= (b.reviews ?? -1));
sorted("new", (a, b) => (a.release ?? "") >= (b.release ?? ""));

// 5. 공유 링크
section("공유 링크");
for (const q of [Q({ players: 4, mode: "coop", tags: ["horror", "funny"], price: 20000, sale: true, big: true, ko: "text", disc: "new", len: "short", group: "noinfo" }), Q({ group: "single" }), Q({})]) {
  const back = L.fromParams(L.toParams(q)) ?? Q({});
  if (JSON.stringify(back) !== JSON.stringify(q)) fail("링크 왕복 " + JSON.stringify(back));
}

console.log(failed ? `\n실패 ${failed}개` : "\n전부 통과");
process.exit(failed ? 1 : 0);

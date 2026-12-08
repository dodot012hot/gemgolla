# 겜골라 주간 관리 기록

매주 관리 작업이 무엇을 보고 무엇을 바꿨는지 맨 아래에 이어서 적는다. 다음 주 작업은 이 기록을 먼저 읽는다.

## 2026-12-08 시작
- 사용 통계 수집 추가: 사이트 → Cloudflare Pages Functions(/api/log) → D1 "counts" 표(날짜, 항목, 횟수). 검색 문장·IP는 저장 안 함.
- 항목 뜻: visit(방문), visit:shared(공유 링크로 방문), search(문장 검색), search:nocond(문장에서 조건을 하나도 못 읽음), ask:<조건>(문장에서 읽은 조건), q:<조건>(4초 이상 유지한 최종 조건, q:none은 조건 없음), zero(결과 0개), relax(조건을 넓혀서 보여줌), open:<appid>(스팀 페이지 열기), pick(아무거나 골라줘), share(공유), sort:<정렬>, page(페이지 넘김).
- 조건 기호: p4=4명, c20000=2만원 이하, mcoop/mpvp, lshort/lmid/llong, dnew/dgem/dnohit, k=한국어, s=할인 중, b=대작 포함, gnoinfo/gsingle=목록, t<태그>.
- 점검 도구: npm test (문장 인식 71개 + 데이터 + 필터·정렬·공유 링크).

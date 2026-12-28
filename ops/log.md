# 겜골라 주간 관리 기록

매주 관리 작업이 무엇을 보고 무엇을 바꿨는지 맨 아래에 이어서 적는다. 다음 주 작업은 이 기록을 먼저 읽는다.

## 2026-12-08 시작
- 사용 통계 수집 추가: 사이트 → Cloudflare Pages Functions(/api/log) → D1 "counts" 표(날짜, 항목, 횟수). 검색 문장·IP는 저장 안 함.
- 항목 뜻: visit(방문), visit:shared(공유 링크로 방문), search(문장 검색), search:nocond(문장에서 조건을 하나도 못 읽음), ask:<조건>(문장에서 읽은 조건), q:<조건>(4초 이상 유지한 최종 조건, q:none은 조건 없음), zero(결과 0개), relax(조건을 넓혀서 보여줌), open:<appid>(스팀 페이지 열기), pick(아무거나 골라줘), share(공유), sort:<정렬>, page(페이지 넘김).
- 조건 기호: p4=4명, c20000=2만원 이하, mcoop/mpvp, lshort/lmid/llong, dnew/dgem/dnohit, k=한국어, s=할인 중, b=대작 포함, gnoinfo/gsingle=목록, t<태그>.
- 점검 도구: npm test (문장 인식 71개 + 데이터 + 필터·정렬·공유 링크).

## 2026-12-14
- 통계: stats.json ready=false(D1 미연결) → 분석 건너뜀. 수집 자체가 아직 안 되는 상태.
- 점검: npm test(문장 71/71·데이터 문제 0) 통과, build 통과, 지난 7일 워크플로 30회 전부 성공.
- 게임 수: 1479(12-07) → 2051(+572). 남은 후보 25개.
- 신규 추가 10개 표본 확인: 7개 맞음, 3개 확인 불가(Don't Press This SH*T, Whiskers of Yesterday 등 출처 없음). Just Eat Sushi!(4644090)는 온라인 없이 로컬·Remote Play만이라는 자료가 있어 다음 주 재확인 필요.
- 인원 정보 없음 10개 재조사: Stellaris(1~32, 개발사 발표), Assetto Corsa(1~16, 505 Games 지원 페이지), Crusader Kings III(1~64, Paradox FAQ) → 기본 목록으로 이동. ARK·Arma 3·Civ V·EU4·EU5·MSFS 2024는 확실한 출처 없어 그대로.
- 후보 정리 작업 하루 한 번 전환: 예약 작업 변경은 이번 실행에서 승인이 필요해 못 함 → 재훈에게 요청.

## 2026-12-21
- 통계: stats.json ready=false(D1 미연결) 2주째 → 분석 건너뜀. 수동 "사용 통계 가져오기" 실행은 GitHub 대기열에 걸려 있어 12-20 밤 파일로 판단.
- 점검: npm test(문장 71/71·데이터 문제 0)·build 통과. "게임 데이터 매일 갱신" 2번 실패(12-20, 12-21 아침 예비 실행). 두 날 모두 앞 실행이 갱신에 성공해 데이터 피해는 없음.
- 실패 원인: 예비 실행이 앞 실행을 기다린 뒤에도 예약 시점의 옛 커밋을 받아서 "오늘 이미 갱신함"을 못 알아보고 한 시간 다시 돈 뒤 push에서 거절됨 → update-games.yml checkout에 ref: main 한 줄 추가.
- 게임 수: 2051 → 2174. 남은 후보 21개.
- 신규 추가 10개 표본: 상점 설명·카테고리와 대조해 8개는 문제 없음(그중 2개는 인원이 안 적혀 있어 "인원 정보 없음" 유지), Touhou Chihaya Battle Festival은 5v5라 최대 6 → 10으로 수정, Defilade(1~6)는 최대 인원 출처를 못 찾아 그대로 둠(다음 주 재확인).
- 지난주 숙제 Just Eat Sushi!(4644090): 스팀 기능 목록에 온라인 없이 분할 화면·Remote Play만 있음 → 로컬 전용 제외 기준에 따라 목록에서 빼고 skipped.json에 기록.
- 인원 정보 없음 10개 재조사: WRC 7(최대 8, PS·Xbox 상점과 PC 판매처 일치) → 기본 목록. Night of the Dead(4/10/50으로 엇갈림)·The Bus·Road Redemption(PS4판만 10)·DUSK·Old World·Airships·Perfect Heist 2·FOUNDRY(제한 없음)·DeadPoly(제한 없음)는 확실한 수치가 없어 그대로.
- 후보 정리 하루 한 번 전환: 이번에도 예약 실행에서는 승인이 필요해 못 함 → 재훈이 직접 바꾸거나 대화로 요청해야 함.

## 2026-12-28
- 통계: stats.json ready=false(D1 미연결) 3주째 → 분석 건너뜀. 수동 "사용 통계 가져오기"는 16초 만에 성공했지만 결과는 같음.
- 점검: npm test(문장 71/71·데이터 문제 0)·build 통과. 지난 7일 워크플로 전부 성공(지난주 고친 갱신 중복 실행 재발 없음).
- 게임 수: 2174 → 2784(+610). 남은 후보 99개(100개 아래로 내려감).
- 신규 추가 10개 표본: Rock of Ages 2(온라인 4, 2v2)·Moto Racer 4(2~10)·Football, Tactics & Glory(온라인 2)·Call to Arms(협동 8·대전)·FlatOut 4(8)·The Backrooms: Threshold(1~4 협동) 6개 맞음. MudRunner·Long Drive North·Rent A Car Simulator 24·The Coast is Clear는 스팀 페이지를 못 읽어 확인 못 함(다음 주 재확인).
- 인원 정보 없음 10개 재조사: Software Inc.(최대 4, 스팀 상점 "up to 3 other players")·Craft The World(최대 5, 공식 무료 DLC 페이지) → 기본 목록. Descenders(4)·Liftoff(6)는 콘솔 상점 수치뿐이라 그대로. Golf It!·Deadside·Feed and Grow·Imperator·Sniper Ghost Warrior 3는 확실한 수치 없음. Sniper Ghost Warrior Contracts는 PC판에 멀티가 없을 수 있어 다음 주 확인.
- 후보 정리 하루 한 번 전환: 조건 충족(후보 99개)했지만 이번에도 예약 실행에서는 승인이 필요해 못 함 → 재훈이 직접 바꾸거나 대화로 요청해야 함.

# 테스트베드서울 실외이동로봇 실증지 사전검토 데모 (`/testbed/`)

- 배포: https://hr2cgc.github.io/robot-env-seoul-poc/testbed/ (이 브랜치 `testbed-sba`를 배포 워크플로가 빌드)
- 루트(`/`, main)·`/prev/`(backup-poc-v2)는 변경하지 않음. 저장 키 `tb-*`, IndexedDB `robot-testbed-review`
- 메뉴: 실증과제 / 실증장소 / 후보지 비교 / 운행환경 분석 / 현장 확인 / 환경 개선 검토 / 사전검토서 (+ 모의 검증 기록)
- 새 코드: `src/tb.js`(화면·경로·가상 실측·검토서), core.js(가상 실측 출처 `vfield`, 공원 경계 범위 `poly`), real_map.js(경로 레이어)
- 점검: `python3 tests/testbed_e2e.py [URL]` — 로컬 43/43 통과(`e2e_local.json`)
- 사업기획안: `사업기획안_테스트베드서울_실증지사전검토.md` (13장 기획안↔데모 일치표 포함)
- 모든 실증과제·기업·로봇 제원·경로는 가상이며 실제 실증 신청·운영 사실이 아님

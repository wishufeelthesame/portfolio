# REHEARSAL — ProjectStage (상세 페이지 맨 위 소개 연출)

- 시나리오: docs/site-motion/project/scenarios.md (GamerIN G1, 이음 I1, 무한 반복 재생, 다시 보기 버튼 없음. initial = poster 라 하이드레이션 순간 장면 변화 없음)
- 참고한 gold: `device-pair`(창 + 가장자리에 걸친 위성), `close-up`(poster 가 결과. 여기선 play="loop", 루프 시작·끝 = poster)
- 바꾼 것: 화면은 그리지 않고 실제 스크린샷(1440×900 기준 좌표)을 창 안에 넣고 카메라(translate/scale)로 이동. 위성 카드 문구는 src/data/pdf/*.ts 문장만.
- poster: GamerIN = 리포트 화면 + 위성 3줄, 이음 = 문서 상세 + 연차 차감 ✓ 일정 등록 ✓ + 승인 줄로 가는 연결선.
- 서버 렌더·JS 꺼짐·움직임 줄이기: script 없는 Stage 로 poster 만. 높이는 .pss-frame 이 예약(CLS 0 실측).
- film --gate: 1440·375 둘 다 `rehearsal passed`.
- 남은 film 줄(의도적/미해결): Swap 교체 시 폭 3~4px 한 프레임 점프와 이전 문구 소멸(kit Swap), 하이드레이션 순간 poster → 첫 장면으로 바로 바뀜(still 스테이지가 재생 스테이지로 교체).
- 홈 global.css 의 `[data-reveal]` 규칙이 kit Collapse 와 겹쳐 project-stage-scene.css 에서 되돌림.
- 확인 안 한 것: Safari·Firefox, 실기기 터치, 스크린 리더 실제 낭독.

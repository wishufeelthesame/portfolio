# REHEARSAL — ProjectStage (상세 페이지 맨 위 소개 연출)

## 이음 채팅 확장

- B안 확정. 실제 채팅 캡처와 기존 위성 카드로 방 관리, 메시지 전송, 전송 검증을 보여 준다. 이어서 기존 결재 흐름을 재생한다.
- 상세는 방 관리에서 시작해 한 바퀴 약 22초, 홈은 같은 장면에서 시작해 약 17초 뒤 결재 결과를 유지한다. JS 꺼짐과 움직임 줄이기의 상세 포스터는 방 관리 장면이다.
- 상세 1440·1024·375px, 홈 1440·1024px를 Chrome에서 촬영했다. 홈은 키보드 포커스로 촬영하고 마우스 호버의 이미지 요청 4장과 결과 유지도 별도로 확인했다.
- 다섯 촬영에서 `film --gate`가 `rehearsal passed`를 출력했다. 프레임 샘플링 간격이 허용치를 넘은 구간이 있어 도구의 연속 모션 분석은 미완으로 표시됐다.
- 촬영 자료는 로컬 `docs/site-motion/project/ieum-chat-rehearsal/`에 있다. Safari·Firefox와 실기기에서의 재생은 확인하지 않았다.

## 최초 연출 검증 기록

- 시나리오: docs/site-motion/project/scenarios.md (GamerIN G1, 이음 I1, 무한 반복 재생, 다시 보기 버튼 없음. initial = poster 라 하이드레이션 순간 장면 변화 없음)
- 참고한 gold: `device-pair`(창 + 가장자리에 걸친 위성), `close-up`(poster 가 결과. 여기선 play="loop", 루프 시작·끝 = poster)
- 바꾼 것: 화면은 그리지 않고 실제 스크린샷(1440×900 기준 좌표)을 창 안에 넣고 카메라(translate/scale)로 이동. 위성 카드 문구는 src/data/pdf/*.ts 문장만.
- poster: GamerIN = 리포트 화면 + 위성 3줄, 이음 = 문서 상세 + 연차 차감 ✓ 일정 등록 ✓ + 승인 줄로 가는 연결선.
- 서버 렌더·JS 꺼짐·움직임 줄이기: script 없는 Stage 로 poster 만. 높이는 .pss-frame 이 예약(CLS 0 실측).
- film --gate: 1440·375 둘 다 `rehearsal passed`.
- 남은 film 줄(의도적/미해결): Swap 교체 시 폭 3~4px 한 프레임 점프와 이전 문구 소멸(kit Swap), 하이드레이션 순간 poster → 첫 장면으로 바로 바뀜(still 스테이지가 재생 스테이지로 교체).
- 홈 global.css 의 `[data-reveal]` 규칙이 kit Collapse 와 겹쳐 project-stage-scene.css 에서 되돌림.
- 확인 안 한 것: Safari·Firefox, 실기기 터치, 스크린 리더 실제 낭독.

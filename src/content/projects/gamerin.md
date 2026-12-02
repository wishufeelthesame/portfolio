---
title: "GamerIN"
subtitle: "게임 전적을 검증해 프로필에 담는 게이머 커리어 SNS · 에스크로 멘토링 · AI 주간 전적 리포트 플랫폼"
origin: "학교 캡스톤디자인"
organization: "청주대학교 캡스톤디자인"
period: "2026.03 ~ 2026.12"
teamSize: "5명"
role: "풀스택 · 인프라 (인증·결제·미디어 파이프라인·AI 리포트·컨테이너 운영 주도)"
contributionSummary: "인프라 저장소(gamerin_docker) 초기 구축과 실서버 운영을 전담하고, 백엔드와 프론트엔드를 오가며 기능 구현과 버그 수정을 맡음"
status: "live"
draft: false
order: 1
stack:
  - "Java 21"
  - "Spring Boot 3.5"
  - "Spring Data JPA"
  - "PostgreSQL 16"
  - "Next.js 15"
  - "Oracle Cloud (OCI)"
  - "Spring Security"
  - "Flyway"
  - "React 19"
  - "TypeScript"
  - "Tailwind CSS 4"
  - "Docker Compose"
  - "Caddy"
  - "nginx"
  - "GitHub Actions"
metrics:
  - label: "실서비스 운영"
    value: "OCI ARM64 (gamerin.live, 2026.11~)"
  - label: "자동화 테스트"
    value: "Backend 173 · Vitest 115 · E2E 22"
  - label: "시스템 규모"
    value: "DB 47개 테이블(Flyway 52) · API 160여 개"
  # 카드는 앞 3개만 보여 줌: 아래 항목은 상세 페이지·PDF에만 노출
  - label: "AI 리포트 검증"
    value: "14종 모델 113회 실험 · 최종 오류 0/6건"
links:
  - label: "Live Service"
    href: "https://gamerin.live"
  - label: "Demo Page"
    href: "https://gamerin.live/demo"
  - label: "Demo Video"
    href: "https://youtu.be/X_XFwUejBXo"
  - label: "GitHub (Overview)"
    href: "https://github.com/wishufeelthesame/gamerin"
  - label: "GitHub (Backend)"
    href: "https://github.com/wishufeelthesame/gamerin_backend"
  - label: "GitHub (Frontend)"
    href: "https://github.com/wishufeelthesame/gamerin_frontend"
  - label: "GitHub (Docker)"
    href: "https://github.com/wishufeelthesame/gamerin_docker"
architectureId: "gamerin"
highlights:
  - "인프라 저장소(gamerin_docker) 초기 구축·운영을 전담하고, 백엔드·프론트엔드 버그 수정으로 팀 통합·안정화 주도"
  - "202 Accepted 비동기 접수와 upload_jobs SKIP LOCKED 워커로 영상 업로드 504 타임아웃 및 게시물 중복 생성 차단"
  - "SHA-256 해시와 SELECT FOR UPDATE를 적용하고 30초 유예 구간에는 409 Conflict를 반환해 다중 탭의 Refresh Token Rotation 오판 해소"
  - "서버 결정적 계산(9가지 근거·17개 지표) + 14종 모델 113회 실험으로 LLM 주간 리포트 최종 검증 6회 사실 오류 0건 달성"
  - "Caddy 신뢰 IP 고정, DM 첨부 정적 경로 차단, pg_token 로그 마스킹 및 OCI ARM64 실서비스(gamerin.live) 운영"
troubleshooting:
  - title: "영상 업로드 504 타임아웃과 게시물 중복 생성"
    problem: "단일 HTTP 요청 안에서 OpenAI 프레임 검열과 FFmpeg 재인코딩을 동기 처리해 긴 영상 업로드가 60초를 넘기면 nginx 504 Gateway Timeout이 발생했습니다. 처리하는 동안 DB 커넥션을 점유했습니다. 업로드에 실패한 줄 알고 다시 시도하면 같은 게시물이 중복 저장됐습니다."
    analysis: "웹 요청 스레드와 DB 트랜잭션 안에서 외부 AI API 응답을 기다리고 CPU 부하가 큰 FFmpeg 트랜스코딩까지 처리한 것이 원인이었습니다. 요청 단위 멱등 키와 작업 상태 테이블이 없어 재전송을 구분할 수도 없었습니다."
    solution: "접수와 처리를 분리했습니다. 파일 시그니처와 용량을 검증해 임시 저장한 뒤 202 Accepted와 작업 ID를 즉시 반환하도록 했습니다. upload_jobs 테이블과 SELECT ... FOR UPDATE SKIP LOCKED 단일 워커에 처리를 맡겼습니다. OpenAI 검열과 FFmpeg 인코딩은 DB 트랜잭션 밖에서 실행하고 클라이언트 UUID와 파일 SHA-256 해시를 비교해 중복 업로드를 차단했습니다."
    result: "긴 영상을 처리하는 동안에도 서블릿 요청 스레드와 DB 커넥션을 점유하는 문제를 없앴습니다. 네트워크 재시도나 중복 클릭이 있어도 게시물이 한 번만 생성되도록 했습니다."
    evidence: "wishufeelthesame/gamerin · upload_jobs · SELECT ... FOR UPDATE SKIP LOCKED · 202 Accepted + UUID/SHA-256"
  - title: "다중 탭에서 Refresh Token Rotation 중 정상 갱신을 탈취로 오판"
    problem: "매 토큰 갱신 시 Refresh Token을 회전시키고 이미 사용된 토큰이 다시 들어오면 탈취로 간주해 전체 세션을 폐기하도록 구현했습니다. 여러 브라우저 탭이 동시에 만료된 액세스 토큰을 갱신할 때도 두 번째 탭 요청을 재사용으로 오판해 정상 사용자가 로그아웃됐습니다."
    analysis: "동일 사용자가 연 복수 탭의 동시 /auth/refresh 호출과 실제 공격자의 탈취 후 재사용을 시간·잠금 기준으로 구분하지 못해 첫 번째 탭이 회전시킨 직후 도착한 정상 요청까지 세션 폐기 경로로 진입했습니다."
    solution: "토큰을 SHA-256 해시로 저장하고 갱신 트랜잭션을 시작할 때 행 비관적 락(SELECT ... FOR UPDATE)으로 요청을 직렬화한 뒤 rotated_at 시각을 기록했습니다. 회전 후 30초 이내 동일 토큰 요청은 동시 갱신 경합으로 판정해 쿠키를 유지한 채 409 Conflict를 반환하고 프론트엔드 공용 api-client가 최대 3회 재시도하도록 구성했습니다. 30초 이후 재사용만 탈취로 간주해 전체 토큰을 폐기했습니다."
    result: "Refresh Token 재사용 기반 탈취 탐지 보안 정책을 유지하면서도 다중 탭 동시 갱신 환경에서 정상 사용자가 강제 로그아웃되는 현상을 해소했습니다."
    evidence: "SHA-256 해시 · SELECT ... FOR UPDATE · rotated_at 30초 유예 409 Conflict · 공용 api-client 최대 3회 재시도"
  - title: "LLM이 주간 전적 증감 방향을 반대로 서술한 오류"
    problem: "주간 요약 통계 수치만 LLM에 전달해 리포트를 생성하자 지난주 대비 증감 방향을 반대로 서술하는 사실 오류가 6회 중 5회 발생했습니다. 판수가 다르면 비율과 합계를 혼동했고 근거 없이 요원 변경을 권하기도 했습니다."
    analysis: "LLM에게 수치 비교와 방향 판단 계산을 함께 맡기자 도메인 맥락과 표본 크기 차이를 해석하지 못해 방향성 반전과 환각이 반복되었습니다."
    solution: "수치와 증감 방향은 서버에서 결정적으로 계산하도록 했습니다. LLM에는 근거를 문장으로 해설하는 역할만 맡겼습니다. 라운드·킬 원본 데이터에서 9가지 근거(첫 교전, 공수 진영, 스파이크 설치 후, 5초 내 킬 교환, ±1000 크레딧 격차 등)와 17개 지표 증감 방향을 서버가 산출해 프롬프트에 넣었습니다. 닉네임·PUUID·경기 ID는 제외했습니다. 14종 모델 113회 비교 실험으로 기본 모델과 프롬프트를 확정하고 실패 시 규칙 기반 폴백을 적용했습니다."
    result: "주간 전적 리포트 생성 최종 검증 6회에서 수치와 증감 방향의 사실 오류는 0건이었습니다. 외부 LLM에 장애가 나도 규칙 기반 폴백으로 리포트를 계속 제공하도록 했습니다."
    evidence: "9가지 근거·17개 지표 서버 계산 · 14종 모델 113회 실험 · 6회 중 5회 오류 → 최종 6회 0건"
  - title: "프록시·DM 첨부 파일·결제 경로의 정보 노출"
    problem: "클라이언트가 조작한 X-Forwarded-For 헤더로 Rate Limit을 우회할 위험, 공개 /uploads 경로에서 비인가 사용자가 DM 첨부 파일을 직접 열람할 가능성, 카카오페이 콜백 pg_token이 프록시 로그와 Referer 헤더에 남을 위험이 확인됐습니다."
    analysis: "리버스 프록시 계층(Caddy–nginx) 간 신뢰 IP 제한이 느슨했습니다. DM 첨부와 일반 공개 업로드 파일은 같은 정적 경로에 노출됐고 쿼리 파라미터로 받은 결제 토큰의 로깅·전파를 막는 규칙도 빠져 있었습니다."
    solution: "nginx에 Caddy 컨테이너 고정 IP만 신뢰하도록 set_real_ip_from을 적용해 헤더 스푸핑을 차단했습니다. DM 첨부 정적 경로는 필터로 차단하고 대화 참여 여부를 검증하는 인증 다운로드 API만 허용했습니다. Caddy와 nginx 양쪽 액세스 로그에서 pg_token을 제거하고 결제 결과 페이지에 no-referrer 응답 헤더를 적용했습니다."
    result: "전달 헤더를 위조해 Rate Limit을 우회하는 경로, 비인가 사용자의 DM 첨부 열람, 결제 승인 토큰 로그·외부 유출 경로를 코드와 프록시 설정 양면에서 차단했습니다."
    evidence: "nginx set_real_ip_from · DM 첨부 인증 다운로드 API 분리 · Caddy/nginx pg_token 로그 마스킹 · no-referrer"
logo: "../../assets/projects/gamerin/logo.svg"
# 출처: 공개 저장소 wishufeelthesame/gamerin images/
screenshots:
  - src: "../../assets/projects/gamerin/feed.jpg"
    alt: "GamerIN 홈 피드와 추천 친구 목록"
    caption: "홈 피드"
  - src: "../../assets/projects/gamerin/report.jpg"
    alt: "GamerIN 멤버십 콘텐츠의 AI 주간 전적 리포트 화면"
    caption: "AI 주간 전적 리포트"
  - src: "../../assets/projects/gamerin/games.jpg"
    alt: "프로필의 인증된 게임 전적 화면"
    caption: "프로필 · 인증된 전적"
  - src: "../../assets/projects/gamerin/mentoring.jpg"
    alt: "멘토링 신청과 결제 화면"
    caption: "멘토링 신청 · 결제"
  - src: "../../assets/projects/gamerin/dm.jpg"
    alt: "1:1 메시지(DM) 화면"
    caption: "메시지(DM)"
  - src: "../../assets/projects/gamerin/safety.jpg"
    alt: "게시글 신고 대화상자"
    caption: "게시글 신고"
  - src: "../../assets/projects/gamerin/admin.jpg"
    alt: "관리자 콘솔의 신고 관리 화면"
    caption: "관리자 · 신고 관리"
---

## 프로젝트 개요 및 해결하려는 문제

`GamerIN`은 검증된 게임 전적을 프로필로 삼아 게이머 간 커리어 교류, 에스크로 기반 멘토링, AI 주간 전적 리포트를 제공하는 웹 플랫폼입니다. 청주대학교 캡스톤디자인 5인 팀으로 2026년 3월부터 12월까지 개발했습니다. 2026년 11월부터 Oracle Cloud 환경에서 실제 서비스(`gamerin.live`)를 운영하고 있습니다.

단순 커뮤니티와 달리 게임 전적의 신뢰성, 다중 탭에서도 안정적인 인증, 대용량 미디어 처리 중 서버 가용성, 실제 결제와 멘토링 정산 상태의 정합성을 함께 보장해야 했습니다. 특히 다수의 외부 API(OpenAI, KakaoPay, HenrikDev 등)와 대용량 영상 업로드가 결합되면서 동시 요청 경합과 외부 서비스의 지연이나 장애가 서비스 전반으로 번지지 않도록 처리 경계를 분리해야 했습니다.

---

## 본인 역할과 기여 범위

기획과 테스트 담당으로 출발해 프론트엔드, 백엔드, 인프라·배포 전반으로 역할을 넓히며 팀 내 코드 통합과 서비스 안정화를 주도했습니다.

- **인프라·CI/CD 전담**: `gamerin_docker` 저장소를 초기 구축하고 실서버 배포, 리버스 프록시 보안 설정, 영상 인코딩 벤치마크, 블록 스토리지 마운트 스크립트를 단독 운영했습니다.
- **도메인 소유 범위**: 인증·계정 플로우, 카카오페이 단건 결제·지연 복구, 비동기 미디어 파이프라인 및 DM 안정화·보안, 발로란트 전적 연동·AI 주간 전적 리포트·2촌 추천, 디자인 시스템 v2와 전시용 `/demo` · PWA를 담당했습니다.

---

## 아키텍처 및 기술적 의사결정

### 1. OCI 단일 노드 컨테이너 구성과 리버스 프록시 신뢰 경계

Oracle Cloud `VM.Standard.A1.Flex`(Ampere ARM64, 2 OCPU, 12GB RAM, 도쿄 리전, Ubuntu 24.04)와 150GB 데이터 전용 블록 볼륨 위에 Docker Compose로 Caddy, nginx, Frontend(Next.js 15), Backend(Spring Boot 3.5), PostgreSQL 16을 분리 배치했습니다. 외부 TLS 종단과 인증서 자동 갱신은 Caddy가 맡습니다. 내부 라우팅, 정적 경로 제어, 실제 클라이언트 IP 검증(`set_real_ip_from`)은 nginx가 담당하도록 나눠 보안 경계를 분리했습니다.

### 2. 별도 메시지 브로커 대신 PostgreSQL 16 `SKIP LOCKED` 워커와 `JSONB` 선택

한정된 ARM64 12GB 메모리 환경에서 Redis·RabbitMQ·Kafka 같은 별도 브로커를 추가하면 운영 복잡도와 메모리 오버헤드가 커집니다. 이미 운영 중인 PostgreSQL 16의 `upload_jobs` 테이블에 `SELECT ... FOR UPDATE SKIP LOCKED`를 적용해 단일 DB 안에서 원자적인 비동기 작업 큐를 구현했습니다. 게임마다 전적 스키마가 달라 `user_profiles.game_stats` JSONB 컬럼에 담고 47개 정규화 테이블은 유지했습니다.

### 3. 결정적 서버 계산과 LLM 해설 생성의 역할 분리

AI 주간 전적 리포트에서 LLM이 수치 계산과 비교 판단까지 수행하면 증감 방향 반전과 표본 오독이 반복되었습니다. 이를 해결하기 위해 모든 통계 집계, 9가지 교전 근거, 17개 지표의 증감 방향은 Java 서버 코드가 결정적으로 계산해 프롬프트에 넣었습니다. LLM은 검증된 근거를 자연어로 해설하는 데만 사용했습니다.

---

## 핵심 구현 상세

- **인증·보안 및 프론트 공용 클라이언트**: 일반/소셜 로그인(Google OAuth2), 계정 복구, 이메일 인증번호 검증, 약관 및 만 14세 동의, 회원 탈퇴를 구현하고 비로그인 공개 탐색 구조를 정립했습니다. 공용 `api-client`에서 `409 Conflict` 응답 시 최대 3회 자동 재시도하도록 연결해 다중 탭 토큰 갱신 충돌을 흡수했습니다.
- **카카오페이 결제 및 지연 주문 복구**: 단건 결제 준비·승인·취소 플로우와 이용권 결제 기반 멤버십 부여·회수를 연동했습니다. 콜백 지연이나 중간 이탈 주문을 복구하는 경로를 구현했습니다. 프록시 로그의 `pg_token` 제거와 `no-referrer` 헤더 적용으로 민감 토큰 잔존을 차단했습니다.
- **비동기 미디어·DM 안정화**: 업로드 접수와 처리를 분리한 뒤 OpenAI 프레임 검열을 병렬화하고 FFmpeg 등급별 H.264 재인코딩을 수행했습니다. DM에는 `clientMessageId` 기반 멱등 처리, 일회용 스트림 토큰 기반 SSE 연결 및 동시 연결 수 제한, 채팅방·전체 안 읽은 메시지 수 분리를 적용했습니다.
- **발로란트 전적·AI 주간 리포트·소셜 추천**: HenrikDev API 기반 발로란트 전적 연동과 대표 게임 티어 표시, 2촌 기반 추천 친구, 게시글 숫자 URL 및 조회수 집계를 구현했습니다. AI 주간 리포트의 프롬프트에서는 닉네임·PUUID·경기 ID를 뺐습니다. 14종 모델 113회 실험을 바탕으로 실패 시 적용할 규칙 기반 폴백도 구현했습니다.
- **디자인 시스템 v2·운영 자동화**: 라이트/다크 토큰, 반응형 레이아웃, 모바일 하단 탭을 반영한 디자인 시스템 v2와 전시용 `/demo`, PWA를 구현했습니다. GitHub Actions CI와 Docker 기반 실서버 배포 파이프라인을 완성했습니다.

---

## 검증 및 테스트

| 검증 항목 | 규모 및 범위 | 확인 결과 |
| --- | --- | --- |
| 백엔드 테스트 | 173개 테스트 파일 (PostgreSQL 16 동시성 통합 테스트 포함) | JUnit 5 · Mockito 기반 도메인 및 동시성 검증 |
| 프론트엔드 · E2E 테스트 | Vitest 115개 파일 · Playwright E2E 22개 스펙 | 주요 사용자 플로우 및 토큰 갱신 회귀 방지 |
| 스키마 · API 규모 | DB 47개 테이블 (Flyway 52개 마이그레이션) · REST API 160여 개 | 스키마 변경 이력 추적 및 일관된 계약 유지 |
| AI 리포트 정합성 검증 | 14종 모델 113회 비교 실험 | 초기 6회 중 5회 오류 → 최종 검증 6회 사실 오류 0건 |

---

## 한계 및 향후 개선 방향

- **수평 확장 시 인메모리 상태와 로컬 파일 저장소의 한계**: 현재 SSE 연결 상태와 일부 동시성 제어·미디어 저장이 단일 OCI 노드의 JVM 메모리와 150GB 블록 볼륨에 의존하고 있어 다중 인스턴스 확장 시 상태 불일치가 발생할 수 있습니다. 다중 인스턴스로 확장할 때는 Redis Pub/Sub로 이벤트를 브로드캐스트하고 S3 호환 오브젝트 스토리지로 전환해 무상태(Stateless)로 스케일 아웃할 계획입니다.
- **공식 게임사 OAuth(RSO) 전환 필요성**: 현재 발로란트 전적 연동은 서드파티 HenrikDev API에 의존하므로 외부 API 정책 변경이나 쿼터 변동에 영향을 받습니다. 상용 수준으로 확장 시 Riot Sign On(RSO) 공식 OpenID Connect 인증으로 전환해 계정 연동 신뢰성과 Rate Limit 안정성을 높일 필요가 있습니다.

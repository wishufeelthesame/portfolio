import type { PdfProject } from '../../types/pdf';
import logo from '../../assets/projects/gamerin/logo.svg';
import feed from '../../assets/projects/gamerin/feed.jpg';
import report from '../../assets/projects/gamerin/report.jpg';
import mentoring from '../../assets/projects/gamerin/mentoring.jpg';

// 초안(코디네이터 시드). 문안 담당 워커가 산문 필드를 다듬는다. 사실 근거: docs/pdf-redesign/brief.md
export const gamerinPdf: PdfProject = {
  slug: 'gamerin',
  title: 'GamerIN',
  badge: '약 10개월 · 캡스톤디자인 · Spring Boot 프로젝트',
  logo,
  brandColor: '#FFC542',
  summary: '게임 전적을 검증해 프로필에 담는 게이머 커리어 SNS',
  intro: '게이머가 게임 API로 검증된 티어와 전적을 프로필에 걸고, 피드와 DM으로 교류하는 SNS입니다. 상위 티어 유저가 여는 멘토링(수업료 에스크로 보관)과 발로란트 AI 주간 전적 리포트를 함께 제공합니다.',
  heroShot: { src: feed, alt: 'GamerIN 홈 피드와 추천 친구 목록', caption: '홈 피드 · 2촌 추천 친구' },
  env: {
    period: '2026.03 ~ 2026.12',
    team: '5명 (본인: 풀스택 · 인프라)',
    platform: '확인 필요 · 운영 서버 OCI Ampere ARM64 (Ubuntu 24.04)',
    tools: '확인 필요 · GitHub, GitHub Actions, Docker Compose',
    languages: 'Java 21, TypeScript, SQL',
    tech: 'Spring Boot 3.5, Spring Security, Spring Data JPA, JWT, Flyway, Next.js 15, React 19, PostgreSQL 16, Docker Compose, Caddy, nginx',
  },
  data: {
    caption: '전체 47개 테이블(Flyway 마이그레이션 52개) 중 핵심 흐름 테이블만 추렸습니다. 강조는 담당 기능과 맞닿은 테이블입니다. 주간 리포트는 PUUID로 조회하며 회원 테이블 외래키가 없습니다.',
    diagram: {
      height: 320,
      tables: [
        { id: "user_profiles", label: "프로필 · 전적", mine: true, position: [18, 8],
          columns: ["PK/FK user_id", "game_stats JSONB", "verified_badge", "updated_at"] },
        { id: "users", label: "회원", position: [360, 8],
          columns: ["PK id", "handle", "nickname", "status"] },
        { id: "mileage_wallets", label: "마일리지 지갑", position: [702, 8],
          columns: ["PK/FK user_id", "balance", "updated_at"] },
        { id: "payments", label: "결제 주문", mine: true, position: [18, 179],
          columns: ["PK id", "FK buyer_id", "purpose", "status"] },
        { id: "upload_jobs", label: "비동기 업로드 작업", mine: true, position: [360, 179],
          columns: ["PK id", "FK user_id", "client_key", "status"] },
        { id: "weekly_game_reports", label: "주간 전적 리포트", mine: true, position: [702, 179],
          columns: ["PK id", "puuid", "week_start", "analysis JSONB"] },
      ],
      relations: [
        { path: "M360 70 H298", cardinality: "1:1", labelAt: [329, 58] },
        { path: "M640 70 H702", cardinality: "1:1", labelAt: [671, 58] },
        { path: "M444 141 V155 H158 V179", cardinality: "1:N", labelAt: [335, 150] },
        { path: "M528 141 V179", cardinality: "1:N", labelAt: [554, 163] },
      ],
    },
    notes: [
      '게임마다 형식이 다른 전적은 user_profiles.game_stats JSONB 한 컬럼에 담고 나머지 테이블은 정규화를 유지했습니다.',
      '별도 메시지 브로커 대신 upload_jobs 테이블과 SELECT ... FOR UPDATE SKIP LOCKED로 비동기 작업 큐를 만들었습니다.',
    ],
  },
  features: [
    {
      title: 'AI 주간 전적 리포트',
      screen: { src: report, alt: 'GamerIN 멤버십 콘텐츠의 AI 주간 전적 리포트 화면', caption: 'AI 주간 전적 리포트' },
      role: '발로란트 주간 전적 리포트의 배치 스케줄링, 서버 지표 계산, LLM 해설·폴백, 저장과 조회 API까지 파이프라인 전체를 단독 구현했습니다. 긴 외부 API 호출을 트랜잭션 밖으로 빼고 매주 월요일 멤버십 회원별 리포트를 자동 생성하도록 구성했습니다.',
      work: [
        'WeeklyReportScheduler가 매주 월요일 04:00 KST에 전용 단일 스레드(weekly-report-worker)와 AtomicBoolean으로 중복 실행 없이 배치를 돌립니다.',
        'WeeklyReportService가 30초 간격으로 활성 멤버의 직전 주 경쟁전을 수집하고 WeeklyStatsCalculator·WeeklyInsightCalculator로 라운드 지표를 집계합니다.',
        'WeeklyReportAiClient는 닉네임·PUUID·경기 ID를 제외한 집계 숫자만 최대 2회 요청해 응답 필드를 검증하고 실패 시 WeeklyAnalysisFallback으로 대체합니다.',
        'WeeklyReportPersistenceService가 외부 호출이 끝난 뒤에만 짧은 트랜잭션으로 weekly_game_reports 저장과 알림을 처리하고 조회 API는 생성 없이 반환합니다.',
      ],
      troubleshooting: {
        problem: '초기에는 주간 요약 통계만 LLM에 넘기자 지난주 대비 증감 방향을 반대로 서술하는 사실 오류가 6회 중 5회 발생했습니다. 판수가 다르면 비율과 합계를 혼동하거나 근거 없이 요원 변경을 권하는 환각도 반복됐습니다.',
        cause: 'LLM에 수치 비교와 증감 방향 판단 계산까지 함께 맡긴 구조가 원인이었습니다. 모델이 라운드 표본 크기 차이와 도메인 맥락을 정확히 해석하지 못해 방향 반전과 과잉 해석이 반복됐습니다.',
        solution: [
          '9가지 근거(첫 교전·공수 진영·스파이크 설치 후·5초 내 킬 교환·±1000 크레딧 격차 등)와 17개 지표 증감 방향을 서버가 결정적으로 계산해 프롬프트에 넣었습니다.',
          'LLM 역할은 검증된 근거를 문장으로 해설하는 범위로 제한하고 닉네임·PUUID·경기 ID는 입력에서 제외했습니다.',
          '14종 모델 113회 비교 실험으로 기본 모델과 프롬프트를 확정하고 2회 호출이 모두 실패하면 WeeklyAnalysisFallback 규칙 기반 문장을 쓰도록 연결했습니다.',
        ],
        result: '최종 검증 6회에서 수치와 증감 방향 사실 오류를 0건으로 줄였습니다. 외부 LLM 호출이 실패해도 규칙 기반 폴백으로 주간 리포트를 끊김 없이 생성합니다.',
      },
    },
    {
      title: '카카오페이 결제와 멤버십',
      screen: { src: mentoring, alt: '멘토링 신청과 결제 화면', caption: '멘토링 신청 · 결제' },
      role: '카카오페이 단건 결제(준비·승인·취소) 연동과 미확정 주문 복구, 결제 결과에 따른 30일 멤버십 부여·회수 연결을 맡았습니다. 프록시 계층에서 결제 승인 토큰(pg_token) 노출 경로를 차단하는 설정까지 함께 구현했습니다.',
      work: [
        'PaymentService에서 requestId 멱등 키로 단건 결제 준비·승인·취소를 처리하고 외부 카카오페이 API 호출은 DB 트랜잭션 밖에서 실행했습니다.',
        'PaymentStateService가 (status, status_changed_at) 조건부 갱신으로 처리권을 확보해 APPROVED 전환과 30일 멤버십 부여·마일리지 적립을 한 트랜잭션에 묶었습니다.',
        '결제 취소는 APPROVED → CANCELING 전환과 내부 회수(membershipService.revoke)를 선반영한 뒤 외부 취소를 호출하고 금액 불일치 시 NEEDS_REVIEW로 분기했습니다.',
        'PaymentRecoveryService와 5분 주기 스케줄러가 1분 이상 멈춘 진행 주문과 15분 만료 READY 주문을 카카오페이 주문 조회로 정리해 조회·배치 경로를 일원화했습니다.',
      ],
      troubleshooting: {
        problem: '카카오페이 결제 복귀 URL(/payments/result) 쿼리에 실린 pg_token이 Caddy·nginx 액세스 로그와 오류 로그에 그대로 기록될 위험이 있었습니다. 결제 결과 페이지에서 이어지는 요청의 Referer 헤더로 토큰이 외부에 전파될 가능성도 확인됐습니다.',
        cause: '리버스 프록시 로그 포맷이 원본 $request_uri와 $http_referer를 가공 없이 남기고 있었습니다. 결제 결과 페이지 응답에도 Referer 전파를 막는 헤더 규칙이 빠져 있었습니다.',
        solution: [
          'Caddyfile의 log format filter에서 요청 쿼리의 pg_token과 Referer 헤더를 삭제하도록 설정했습니다.',
          'nginx/default.conf에 map 규칙을 추가해 /payments/result 쿼리와 pg_token이 포함된 Referer를 액세스 로그 포맷에서 제거했습니다.',
          '결제 결과 페이지에 no-referrer 응답 헤더를 적용해 브라우저가 후속 요청에 쿼리 포함 Referer를 싣지 못하게 막았습니다.',
        ],
        result: 'Caddy·nginx 양쪽 로그와 외부 요청 Referer에서 결제 승인 토큰(pg_token)이 노출되는 경로를 모두 차단했습니다. 프록시 설정과 앱 응답 헤더 양면에서 민감 파라미터 잔존을 막았습니다.',
      },
    },
    {
      title: '인프라 구축과 비동기 영상 업로드',
      screen: { diagram: 'gamerin', caption: '시스템 구성' },
      role: 'gamerin_docker 저장소 초기 구축부터 OCI 실서버 배포·운영, GitHub Actions CI까지 인프라 전반을 단독으로 맡았습니다. 긴 영상 업로드의 타임아웃과 중복 저장 문제를 해결하려고 동기 미디어 처리 파이프라인도 비동기 작업 큐 구조로 개편했습니다.',
      work: [
        'Docker Compose로 Caddy·nginx·Frontend·Backend·PostgreSQL 16을 분리 배치하고 scripts/deploy.sh로 빌드·기동·nginx -t·reload를 실행했습니다.',
        'nginx/default.conf에서 set_real_ip_from으로 Caddy 고정 IP만 신뢰하게 두고 Forwarded 헤더를 초기화해 Rate Limit 우회를 막았습니다.',
        'GitHub Actions CI로 빌드·테스트 자동 검증을 붙이고 게시물·DM 멀티파트 업로드 경로에 용량 제한과 요청 제한(limit_req_zone)을 적용했습니다.',
        '업로드 영상의 OpenAI 프레임 검열을 병렬화하고 FFmpeg로 등급별 H.264 재인코딩을 수행해 저장 용량과 재생 호환성을 맞췄습니다.',
      ],
      troubleshooting: {
        problem: '한 HTTP 요청 안에서 OpenAI 프레임 검열과 FFmpeg 재인코딩을 동기 처리하자 60초를 넘는 영상 업로드에서 nginx 504가 발생했습니다. 처리 중 DB 커넥션을 점유했고 실패로 오인한 사용자가 재시도하면 같은 게시물이 중복 저장됐습니다.',
        cause: '웹 요청 스레드와 DB 트랜잭션 안에서 느린 외부 AI API 응답과 CPU 부하가 큰 FFmpeg 인코딩을 기다린 것이 원인이었습니다. 요청 단위 멱등 키와 비동기 작업 상태 테이블이 없어 재전송을 구분할 수도 없었습니다.',
        solution: [
          '접수 시 파일 시그니처와 임시 저장 용량(VideoTemporaryStorageGuard)을 검증한 뒤 임시 저장하고 202 Accepted와 작업 ID만 즉시 반환했습니다.',
          'UploadJobRepository.findOldestForUpdate에 lock.timeout -2(SKIP LOCKED)를 적용해 upload_jobs 큐를 단일 워커가 선점하게 나눴습니다.',
          'OpenAI 검열과 FFmpeg 재인코딩은 DB 트랜잭션 밖에서 처리하고 완료·실패 상태 전환만 짧은 트랜잭션으로 분리했습니다.',
          '클라이언트 UUID(clientKey)와 업로드 페이로드 SHA-256 지문을 비교해 네트워크 재시도나 중복 클릭을 차단했습니다.',
        ],
        result: '긴 영상을 처리하는 동안에도 서블릿 요청 스레드와 DB 커넥션이 점유되지 않도록 분리했습니다. 네트워크 재시도나 중복 클릭이 발생해도 게시물이 한 번만 생성됩니다.',
      },
    },
  ],
  reflection: {
    title: '제약 안에서 역할 경계를 나누고 실서버까지 운영한 10개월',
    body: [
      'AI 주간 리포트에서는 수치와 증감 방향 계산을 서버로 옮기고 LLM은 해설만 맡겼습니다. 12GB ARM 단일 노드 조건에서는 별도 브로커 대신 PostgreSQL SKIP LOCKED로 작업 큐를 만들었습니다. 외부 모델이나 추가 인프라에 의존하기 전에 서버가 직접 통제할 범위를 먼저 정했습니다.',
      '기획과 테스트 담당으로 출발해 프론트엔드, 백엔드, OCI 실서버 인프라까지 역할을 넓혔습니다. 각자 개발한 기능을 합치는 단계에서는 팀원 기능의 결함을 수정하며 통합과 안정화를 맡았습니다. 기능 구현만이 아니라 프록시 설정과 배포 스크립트까지 함께 다뤄야 실서비스 장애를 줄일 수 있었습니다.',
      '현재 구조는 단일 OCI 노드의 JVM 메모리와 로컬 볼륨에 의존합니다. 다중 인스턴스로 확장하려면 Redis Pub/Sub와 S3 호환 저장소를 도입해 상태와 미디어를 노드 밖으로 빼야 합니다. 발로란트 전적 연동은 서드파티 HenrikDev API에 의존하고 있어 상용 확장 시 공식 RSO 전환을 다음 과제로 남겼습니다.',
      '확인 필요 · 초안: 본인 표현으로 검토',
    ],
  },
};

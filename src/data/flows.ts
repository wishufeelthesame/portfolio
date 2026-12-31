// 처리 흐름 그림(PDF·웹 공용). 그림: src/components/FlowDiagram.astro
// 모든 단계는 공개 저장소 코드로 확인했다. 근거 파일·줄은 각 그림 위 주석에 적는다.

export type FlowTone = 'ok' | 'bad' | 'wait';

export type SeqStep =
  | { msg: [from: number, to: number]; text: string[]; reply?: boolean }
  | { notes: { lanes: [number, number]; lines: string[]; tone?: FlowTone }[] }
  | { band: string }
  | { frame: string; steps: SeqStep[] };

export interface SequenceFlow {
  kind: 'sequence';
  title: string;
  desc: string;
  caption: string;
  lanes: { title: string; sub?: string; accent?: boolean }[];
  steps: SeqStep[];
}

export interface CompareFlow {
  kind: 'compare';
  title: string;
  desc: string;
  caption: string;
  columns: {
    title: string;
    sub: string;
    accent?: boolean;
    zones: { label: string; steps: string[][] }[];
    /** 마지막 구역 바로 아래 상자 */
    note?: { lines: string[]; tone?: FlowTone };
  }[];
}

/** 시간이 왼쪽에서 오른쪽으로 흐르는 잠금 그림. 칸 번호 from~to(끝 미포함)에 상자를 놓는다 */
export interface TimelineFlow {
  kind: 'timeline';
  title: string;
  desc: string;
  caption: string;
  cols: number;
  lanes: { title: string; sub?: string; accent?: boolean }[];
  items: { lane: number; from: number; to: number; lines: string[]; tone?: FlowTone | 'hold' }[];
  /** 잠금이 넘어가는 칸 경계에 세로 점선과 이름표 */
  handoff: { col: number; label: string };
}

export type FlowId = 'gamerin-upload' | 'gamerin-payment' | 'ieum-leave' | 'tour-seat';

export const flows: Record<FlowId, SequenceFlow | CompareFlow | TimelineFlow> = {
  // gamerin_backend: 기존 = c827d63^1 PostService.create(클래스 @Transactional, 검열·prepareVideo),
  // 1단계 = #154 c827d63 PostService.create·PostVideoJobService, 현재 = #194 ff0b386
  // PostController.createWithFiles(202), UploadJobService.enqueue·processNextJob·complete,
  // UploadJobRepository.findOldestForUpdate(lock.timeout -2), PostService.createProcessedUpload,
  // PostVideoJobWorker(단일 스레드). gamerin_frontend src/lib/upload-jobs.ts UPLOAD_POLL_INTERVAL_MS = 3000
  'gamerin-upload': {
    kind: 'compare',
    title: 'GamerIN 영상 업로드 처리 방식 비교',
    desc: '기존에는 업로드 요청 하나가 OpenAI 검열, FFmpeg 변환, 게시물 저장을 모두 끝낸 뒤 응답했고, 검열부터 게시물 저장까지 한 DB 트랜잭션을 열어 두었다. 1단계에서는 검열 뒤 영상 작업만 저장하고 202와 작업 ID로 응답했으며 워커가 재인코딩과 게시물 저장을 맡았다. 현재는 요청이 파일 검사와 임시 저장을 마친 뒤, 새 요청 키면 upload_jobs에 작업을 저장하고 202로 응답한다. 이미 받은 키면 본문과 파일의 지문을 비교해 같으면 기존 작업을 돌려주고 다르면 409로 거절한다. 워커 하나가 가장 오래된 작업을 SKIP LOCKED로 가져와 트랜잭션 밖에서 검열과 FFmpeg 변환을 하고, 게시물 저장과 작업 완료를 한 트랜잭션으로 처리한다. 화면은 3초마다 작업 상태를 조회한다.',
    caption: '1단계에서 재인코딩을, 현재 구조(2026-11-09 병합)에서 검열까지 워커로 옮겼습니다.',
    columns: [
      {
        title: '기존',
        sub: '요청 안에서 모두 처리',
        zones: [{ label: '업로드 요청', steps: [['파일 받기'], ['OpenAI 검열', 'DB 트랜잭션 안'], ['FFmpeg 변환', 'DB 트랜잭션 안'], ['게시물 저장', 'DB 트랜잭션 안'], ['응답 (200)']] }],
        note: { tone: 'bad', lines: ['프록시 대기 60초를 넘기면 504', '다시 올리면 중복 저장될 수 있음'] },
      },
      {
        title: '1단계',
        sub: '재인코딩만 워커로',
        zones: [
          { label: '업로드 요청', steps: [['OpenAI 검열'], ['영상 작업 저장'], ['202 + 작업 ID']] },
          { label: '워커', steps: [['FFmpeg 재인코딩'], ['게시물 저장']] },
        ],
        note: { lines: ['검열은 아직 요청 안에서 기다림'] },
      },
      {
        title: '현재',
        sub: '접수와 처리를 분리',
        accent: true,
        zones: [
          { label: '업로드 요청', steps: [['파일 검사 · 임시 저장'], ['요청 키 · 내용 지문 확인', '같은 키, 같은 내용이면 기존 작업', '같은 키, 다른 내용이면 409'], ['새 키면 upload_jobs 저장 → 202', '화면은 3초마다 작업 상태 조회']] },
          { label: '워커 1개', steps: [['가장 오래된 작업 1건', '행 잠금 (SKIP LOCKED)'], ['검열 · FFmpeg 변환', 'DB 트랜잭션 밖'], ['게시물 저장 + 작업 완료', '한 트랜잭션']] },
        ],
      },
    ],
  },

  // gamerin_backend fa90d21 domain/payment: PaymentService.ready(110-168)·approve(171-231),
  // PaymentStateService.completeApproval(91-120), PaymentRecoveryService(32, 53-114),
  // PaymentRecoveryScheduler(22-26: 최초 60초, 이후 300000ms), Payment.READY_TTL(32)
  'gamerin-payment': {
    kind: 'sequence',
    title: 'GamerIN 카카오페이 테스트 결제 흐름',
    desc: '결제 준비 요청이 오면 백엔드가 주문을 CREATED로 저장하고 트랜잭션 밖에서 카카오페이 ready를 호출한 뒤 READY와 TID를 저장하고 결제 창 주소를 돌려준다. 사용자가 결제 창에서 승인하면 결과 페이지가 pg_token으로 승인을 요청하고, 백엔드는 상태와 변경 시각이 그대로일 때만 APPROVING으로 바꾼 뒤 트랜잭션 밖에서 approve를 호출한다. 승인 확정과 혜택 반영은 한 트랜잭션이다. 다시 해도 실패할 오류는 롤백 뒤 별도 트랜잭션에서 NEEDS_REVIEW로 바꾸고, 일시적인 DB 오류는 APPROVING으로 둔다. 1분 넘게 APPROVING으로 멈춘 주문만 5분마다 또는 주문을 조회할 때 카카오페이에 상태를 물어 다시 처리한다.',
    caption: '카카오페이 호출은 DB 트랜잭션 밖에서 하고, 승인 확정과 혜택 반영만 한 트랜잭션으로 묶었습니다.',
    lanes: [
      { title: '브라우저' },
      { title: '백엔드', sub: 'Spring Boot', accent: true },
      { title: 'DB', sub: 'PostgreSQL' },
      { title: '카카오페이', sub: '테스트 결제' },
    ],
    steps: [
      { msg: [0, 1], text: ['결제 준비 (요청 키)'] },
      { msg: [1, 2], text: ['주문 저장 · CREATED'] },
      { msg: [1, 3], text: ['ready 호출 (트랜잭션 밖)'] },
      { msg: [3, 1], text: ['TID · 결제 창 주소'], reply: true },
      { msg: [1, 2], text: ['READY · TID 저장'] },
      { msg: [1, 0], text: ['결제 창 주소'], reply: true },
      { notes: [{ lanes: [0, 3], lines: ['결제 창에서 승인하면 결과 페이지가 pg_token을 받음'] }] },
      { msg: [0, 1], text: ['승인 요청 (pg_token)'] },
      { msg: [1, 2], text: ['READY → APPROVING', '상태·변경 시각이 같을 때만'] },
      { msg: [1, 3], text: ['approve 호출 (트랜잭션 밖)'] },
      { msg: [3, 1], text: ['승인 결과'], reply: true },
      { frame: '한 트랜잭션', steps: [{ msg: [1, 2], text: ['APPROVED + 30일 멤버십 또는 마일리지'] }] },
      { band: '혜택 반영에서 예외가 나면' },
      {
        notes: [
          { lanes: [0, 1], tone: 'bad', lines: ['다시 해도 실패할 오류', '롤백 → 별도 트랜잭션에서', 'NEEDS_REVIEW (수동 확인)'] },
          { lanes: [2, 3], tone: 'wait', lines: ['DB 연결 오류 같은 일시 오류', 'APPROVING으로 둠'] },
        ],
      },
      // NEEDS_REVIEW는 복구 대상이 아니다(PaymentRecoveryService.needsRecovery). 그래서 일시 오류 칸 아래에만 둔다
      { notes: [{ lanes: [2, 3], tone: 'ok', lines: ['복구: 5분마다, 또는 주문을 조회할 때', '1분 넘게 멈췄으면 카카오페이에 물어 다시 처리'] }] },
    ],
  },

  // IEUM 6538993: ApprovalService.submit(254-255 @Transactional)·submitLeave(334 잠금, 337-349 검사, 353-364 저장),
  // LeaveService.lockLeaveForSubmit(240-250)·lockGrant(368-379), LeaveMapper.xml selectCycleOnForUpdate(33-41)
  'ieum-leave': {
    kind: 'timeline',
    title: '이음 휴가 동시 상신 흐름',
    desc: '같은 직원의 휴가 상신 A와 B가 동시에 들어온다. A가 연차 부여 행(LEAVE_CYCLE)을 SELECT FOR UPDATE로 먼저 잠그면 B는 같은 행에서 기다린다. A는 잠근 뒤 남은 연차와 겹치는 날짜를 검사하고 문서와 휴가 날짜를 저장한 뒤 커밋해 잠금을 푼다. 그다음 잠금을 얻은 B는 검사에서 A의 결재 중 휴가와 날짜가 겹쳐 거절된다.',
    caption: '같은 직원이 같은 날짜 휴가를 동시에 올리면, 뒤 요청은 앞 요청이 저장한 날짜를 보고 거절됩니다. 잠그는 메서드는 근태 담당 팀원이 만들었습니다.',
    cols: 4,
    lanes: [
      { title: '상신 A' },
      { title: '연차 행', sub: 'LEAVE_CYCLE', accent: true },
      { title: '상신 B' },
    ],
    items: [
      { lane: 0, from: 0, to: 1, lines: ['연차 행 잠금', 'FOR UPDATE'] },
      { lane: 0, from: 1, to: 2, lines: ['남은 연차와', '겹치는 날짜 검사'] },
      { lane: 0, from: 2, to: 3, lines: ['문서 · 휴가 날짜', '저장 후 커밋'], tone: 'ok' },
      { lane: 1, from: 0, to: 3, lines: ['A가 잠근 구간'], tone: 'hold' },
      { lane: 1, from: 3, to: 4, lines: ['B가 잠근 구간'], tone: 'hold' },
      { lane: 2, from: 0, to: 1, lines: ['같은 행 잠금 요청'] },
      { lane: 2, from: 1, to: 3, lines: ['A가 끝날 때까지 대기'], tone: 'wait' },
      { lane: 2, from: 3, to: 4, lines: ['검사: 날짜 겹침', '상신 거절'], tone: 'bad' },
    ],
    handoff: { col: 3, label: 'A 커밋 · 잠금 해제' },
  },

  // ieum-tour-team 2a242e17 backend: ReservationApplyService.apply(88-238, 117 lockDeparture, 121 occupySeats,
  // 124-125 상품 다시 읽기, 129 접수 시각, 157-162 금액 계산·409), DepartureSeatService.occupySeats(52-62)·lock(105-112)·
  // isBookable(119-130), DepartureRepository.findByIdForUpdate(44-50), ProductErrorCode(42 DEPARTURE_NOT_BOOKABLE 409)
  'tour-seat': {
    kind: 'timeline',
    title: '이음여행 마지막 좌석 동시 신청 흐름',
    desc: '남은 좌석이 1개인 출발건에 신청 A와 B가 동시에 들어온다. A가 출발건 행을 비관적 잠금(SELECT FOR UPDATE)으로 먼저 잡으면 B는 같은 행에서 기다린다. A는 판매 상태와 마감을 확인하고 좌석을 잡은 뒤 상품을 다시 읽고 서버에서 금액을 계산해 예약을 저장하고 커밋한다. 잠금을 얻은 B는 좌석 수를 다시 읽고, 남은 좌석이 없어 409로 거절된다.',
    caption: '출발건 행을 잠근 뒤 판매 상태·마감·남은 좌석을 확인하고, 이어서 상품을 다시 읽어 금액을 계산합니다.',
    cols: 4,
    lanes: [
      { title: '신청 A' },
      { title: '출발건 행', sub: 'travel_departure', accent: true },
      { title: '신청 B' },
    ],
    items: [
      { lane: 0, from: 0, to: 1, lines: ['출발건 잠금', 'FOR UPDATE'] },
      { lane: 0, from: 1, to: 2, lines: ['판매 · 마감 확인', '좌석 잡기 (남은 0)'] },
      { lane: 0, from: 2, to: 3, lines: ['상품 다시 읽기', '금액 계산 · 저장'], tone: 'ok' },
      { lane: 1, from: 0, to: 3, lines: ['A가 잠근 구간 · 남은 좌석 1 → 0'], tone: 'hold' },
      { lane: 1, from: 3, to: 4, lines: ['B가 잠근 구간'], tone: 'hold' },
      { lane: 2, from: 0, to: 1, lines: ['같은 출발건', '잠금 요청'] },
      { lane: 2, from: 1, to: 3, lines: ['A가 끝날 때까지 대기'], tone: 'wait' },
      { lane: 2, from: 3, to: 4, lines: ['남은 좌석 없음', '409로 거절'], tone: 'bad' },
    ],
    handoff: { col: 3, label: 'A 커밋 · 잠금 해제' },
  },
};

import type { PdfProject } from '../../types/pdf';
import logo from '../../assets/projects/ieum-tour/logo-mark.svg';
import apply from '../../assets/projects/ieum-tour/apply.png';
import detail from '../../assets/projects/ieum-tour/detail.png';
import refunds from '../../assets/projects/ieum-tour/refunds.png';
import beforeLogin from '../../assets/projects/ieum-tour/ba-before-login.png';
import afterLogin from '../../assets/projects/ieum-tour/ba-after-login.png';
import beforeSignup from '../../assets/projects/ieum-tour/ba-before-signup.png';
import afterSignup from '../../assets/projects/ieum-tour/ba-after-signup.png';
import beforeLoggedin from '../../assets/projects/ieum-tour/ba-before-loggedin.png';
import afterLoggedin from '../../assets/projects/ieum-tour/ba-after-loggedin.png';
import beforeMypage from '../../assets/projects/ieum-tour/ba-before-mypage.png';
import afterMypage from '../../assets/projects/ieum-tour/ba-after-mypage.png';
import beforeProduct from '../../assets/projects/ieum-tour/ba-before-product.png';
import afterProduct from '../../assets/projects/ieum-tour/ba-after-product.png';
import beforeAdminPayment from '../../assets/projects/ieum-tour/ba-before-admin-payment.png';
import afterAdminPayment from '../../assets/projects/ieum-tour/ba-after-admin-payment.png';
import beforeAdminDeparture from '../../assets/projects/ieum-tour/ba-before-admin-departure.png';
import afterAdminDeparture from '../../assets/projects/ieum-tour/ba-after-admin-departure.png';
import beforeAdminSave from '../../assets/projects/ieum-tour/ba-before-admin-save.png';
import afterAdminSave from '../../assets/projects/ieum-tour/ba-after-admin-save.png';
import beforeAdminMobile from '../../assets/projects/ieum-tour/ba-before-admin-mobile.png';
import afterAdminMobile from '../../assets/projects/ieum-tour/ba-after-admin-mobile.png';

// 사실 근거: 팀 저장소 fds213/ieum-tour-team의 PR·이슈·docs, 본인 작업 기록(2026-12-21 기준)
// 팀 담당표(AGENTS.md)상 본인 영역: 예약·결제 고객 쪽·금액 계산·좌석 잠금 방식·조회 확인·환불(C-10~C-14, A-35)·예약 옵션 표
export const ieumTourPdf: PdfProject = {
  slug: 'ieum-tour',
  title: '이음여행 (IEUM Tour)',
  badge: '약 3주 · 국비 팀 프로젝트 · 예약·결제(고객 쪽) 담당',
  logo,
  brandColor: '#486689',
  summary: '상품 예약부터 비회원 조회·입금·환불 처리까지 한 사이트에서 끝내는 여행사 홈페이지',
  intro: '여행사가 상품과 출발일을 올리면 고객이 사이트에서 예약을 신청하고 관리자가 입금 확인·확정·취소·환불까지 처리하는 팀 프로젝트입니다. 회원이 아니어도 예약번호와 휴대폰 번호로 예약을 조회할 수 있습니다. 결제는 실제 송금 없이 가짜 데이터와 테스트 연동으로만 다룹니다.',
  heroShot: { src: apply, alt: '예약 신청서 화면', caption: '예약 신청서 (목업 데이터)' },
  env: {
    period: '2026.12.01 ~ 2026.12.24',
    team: '6명 — 상품 2, 예약·결제 2, 콘텐츠·운영 1, 팀장·공통 1',
    platform: 'macOS · 팀 테스트 서버 AWS EC2 (Ubuntu 24.04, ARM) · Docker Compose',
    tools: 'GitHub 이슈·PR·코드 리뷰, Docker(OrbStack), Claude Code, Codex, Orca, OpenCode, Antigravity',
    languages: 'Java 21, JavaScript(React), SQL',
    tech: 'Spring Boot 4.2, Spring Data JPA, Spring Security, PostgreSQL 18, React 19, Vite, Gradle, JUnit 6, Testcontainers, Docker Compose, Caddy, nginx',
  },
  data: {
    caption: '전체 MVP 테이블 중 예약 신청·환불 흐름에 쓰이는 테이블만 추렸습니다.',
    diagram: {
      height: 320,
      tables: [
        { id: "RESERVATION_TRAVELER", label: "예약 여행자", position: [18, 8],
          columns: ["PK id", "FK reservation_id", "age_type", "price (신청 시점 스냅샷)"] },
        { id: "RESERVATION", label: "예약", position: [360, 8],
          columns: ["PK id", "UK reservation_no", "FK departure_id", "total_amount"] },
        { id: "TRAVEL_DEPARTURE", label: "출발건", position: [702, 8],
          columns: ["PK id", "FK product_id", "reserved_pax", "booking_deadline"] },
        { id: "RESERVATION_OPTION", label: "예약 옵션 (1인실)", mine: true, position: [18, 179],
          columns: ["FK reservation_id", "FK option_id", "name · qty", "price (신청 시점 스냅샷)"] },
        { id: "PAYMENT", label: "입금 기록", position: [360, 179],
          columns: ["PK id", "FK reservation_id", "payment_type", "amount"] },
        { id: "REFUND", label: "환불 기록", mine: true, position: [702, 179],
          columns: ["PK id", "FK reservation_id", "refund_amount", "status (PENDING / DONE)"] },
      ],
      relations: [
        { path: "M360 70 H298", cardinality: "1:N", labelAt: [329, 58] },
        { path: "M702 70 H640", cardinality: "1:N", labelAt: [671, 58] },
        { path: "M444 141 V155 H158 V179", cardinality: "1:N", labelAt: [335, 150] },
        { path: "M528 141 V179", cardinality: "1:N", labelAt: [554, 163] },
        { path: "M612 141 V155 H842 V179", cardinality: "1:N", labelAt: [671, 150] },
      ],
    },
    notes: [
      '신청 시점의 연령별 1인 가격과 옵션 이름·단가를 행에 스냅샷으로 저장해 이후 가격이 바뀌어도 접수한 예약 금액은 변하지 않습니다.',
      '환불 테이블은 예약 한 건에 여러 건을 기록하는 구조로 두고 대기·완료 상태만 구분했습니다. 환불액이 0원이면 행을 만들지 않습니다.',
    ],
  },
  features: [
    {
      title: '예약 금액 계산·신청 검증',
      screen: { src: apply, alt: '예약 신청서 화면: 선택한 여행, 예약자 입력, 결제 금액', caption: '예약 신청서' },
      outcome: '서버에서 예약 금액을 다시 계산해 변경된 가격 접수를 막고, 출발건 잠금 방식을 정해 남은 좌석을 초과한 동시 신청을 차단',
      role: '고객 예약 신청의 금액 계산과 신청 검증을 맡았습니다. AI가 제안한 금액 상한을 승인한 뒤 팀장 동의를 받아 확정하고 출발건을 비관적 잠금으로 묶는 방식을 정했습니다. 좌석을 잡고 푸는 메서드는 상품 담당 팀원이 구현했습니다.',
      work: [
        '화면 예상 금액과 같은 연령별 요금·예약금(정액·비율) 규칙을 서버에 구현하고 화면이 보낸 금액과 다르면 409로 응답합니다.',
        '좌석 확보 뒤 판매 상태·연령별 가격표·금액을 검증해 저장하고 실패하면 롤백으로 좌석을 복원합니다.',
        '신청 시점의 연령별 요금을 여행자 행에 스냅샷으로 저장했습니다.',
        '팀장이 제안한 예약당 최대 99명 상한에 합의해 적용했습니다. 성인 1명 이상 조건을 검사하고 좌석을 쓰지 않는 무료 유아도 인원에 포함합니다.',
        '1인실 옵션명·단가를 스냅샷으로 저장하고 신청·상세 화면에 옵션 포함 금액을 반영했습니다.',
        '예약 총액이 1,000억 원을 넘으면 서버와 신청서에서 신청을 막습니다.',
      ],
      troubleshooting: {
        problem: '여러 AI에 담당 예약 코드 전체를 리뷰하게 해 시점 불일치를 찾고 이슈로 정리했습니다. 출발건 잠금을 기다리는 사이 자정을 넘기면 잠금 전 날짜로 만든 예약번호·입금 기한과 저장되는 접수 시각이 어긋날 수 있었습니다. 판매가 중지된 상품도 잠금 전 값으로 접수될 위험이 있었습니다. 코드 리뷰에서는 좌석을 잡은 뒤 상품을 다시 읽는 사이 마감돼도 접수되는 경우를 지적받았습니다.',
        cause: '상품 상태와 날짜는 잠금 전에, 마감은 좌석을 잡을 때, 접수 시각은 저장할 때 따로 구한 것이 원인이었습니다. 화면 예약금 불일치는 결제 방식 검사 뒤에 판정해 400이 409를 가리는 문제도 있었습니다.',
        solution: [
          '출발건을 잠근 직후 상품을 다시 읽어 판매 상태와 예약금 규칙을 최신 값으로 확인하고 판매 중이 아니면 404를 반환했습니다. 상품 행까지 잠그면 잠금 순서 때문에 데드락 위험이 생겨 다시 읽기만 택했습니다.',
          '상품을 다시 읽은 뒤 접수 시각과 한국 날짜를 한 번만 구해 마감 재확인, 예약번호, 첫 입금 기한, 접수 시각에 같은 값을 적용했습니다.',
          '화면 예상 예약금과 서버 계산이 다르면 결제 방식 검사보다 먼저 409를 판정해 화면의 금액 재확인 흐름을 유지했습니다.',
        ],
        result: '상품 상태와 마감 재확인은 수정 전 코드에서 테스트가 실패하는 것을 먼저 확인했습니다. 접수 시점과 금액 재검증 동작, 마지막 좌석에 동시 신청이 들어와도 한 요청만 접수됨을 테스트로 확인했습니다. 12월 22일에는 배포 서버에서도 가짜 데이터로 신청이 접수되는 것을 확인했습니다.',
      },
    },
    {
      title: '비회원 예약 조회 확인',
      screen: { src: detail, alt: '고객 예약 상세 화면: 예약 상태, 잔금 입금 안내, 금액, 여행자', caption: '고객 예약 상세' },
      outcome: '반복되는 비회원 조회 시도를 차단하고 동시 요청에도 예약번호별 실패 기록이 저장 상한을 넘지 않도록 제어',
      role: '비회원 예약 조회 확인과 고객 예약 상세 조회 API를 맡았습니다. 토큰의 유효 기간과 만료 기록 정리 방식을 고려해 서버 메모리에 저장하기로 했습니다.',
      work: [
        '예약번호와 예약자 휴대폰을 확인해 조회 토큰을 발급하고 토큰으로 예약 상세를 조회합니다.',
        '단일 서버 운영을 가정해 유효 기간 30분인 토큰을 서버 메모리에 저장하고 만료 기록을 주기적으로 정리합니다.',
        '예약번호별 5회 연속 실패 시 10분 차단하고 실패 기록은 최대 1만 건을 24시간 보관합니다.',
        '휴대폰 입력 안내와 예약 상세 배치를 수정하고 고객 예약 화면의 이중 제출 방지·입력 검증·오류 처리를 보강했습니다.',
      ],
      troubleshooting: {
        problem: '코드 리뷰에서 서로 다른 예약번호가 동시에 들어오면 실패 기록이 저장 상한을 넘을 수 있다는 지적을 받았습니다. 상한에 닿을 때마다 만료 기록을 찾으려고 전체를 순회하는 비용도 확인했습니다.',
        cause: '기록 개수 확인과 새 기록 추가가 따로 실행돼 둘 사이에 다른 요청이 끼어들 수 있었습니다. 상한에 닿았을 때 만료 기록을 찾는 정리도 매번 전체를 순회하는 방식이었습니다.',
        solution: [
          '상한 확인과 기록 추가를 하나의 동기화 구간으로 묶고 진행 중 시도 맵으로 자리를 원자적으로 확보했습니다. 마지막 한 자리에 여러 번호가 와도 자리를 얻은 번호 하나만 휴대폰 확인을 진행합니다.',
          '보관 기간이 남은 잠금·누적 실패 기록과 확인 중인 기록을 유지해 반복 실패 차단 규칙을 지켰습니다.',
          '만료 순서대로 정리 대상을 관리해 가장 오래된 기록이 아직 유효하면 순회를 멈춥니다.',
        ],
        result: '동시 요청에도 저장 상한을 지키고 자리를 확보하지 못한 번호에 429를 반환하는 동작을 테스트로 확인했습니다. 실패 기록이 상한에 닿으면 새 예약번호 조회가 막히는 한계가 있어 배포 입구의 IP별 요청 제한을 팀장에게 요청했고, 팀장이 nginx에 적용했습니다.',
      },
    },
    {
      title: '관리자 환불 등록·이체 완료',
      screen: { src: refunds, alt: '관리자 환불 목록 화면: 환불 대기 목록과 이체 확인 버튼', caption: '관리자 환불 목록·이체 완료' },
      outcome: '동시 환불 등록의 상태·좌석 중복 갱신을 막고 대기 중인 환불에만 이체 완료를 기록',
      role: '관리자 환불의 테이블 상세 정의, 서버 API, 환불 목록·이체 완료·등록 화면을 맡았습니다. 팀 ERD 초안의 컬럼을 바탕으로 타입·제약·인덱스와 미정 항목을 정리해 DB 담당에게 스크립트를 요청했습니다.',
      work: [
        '환불 테이블의 타입·제약·인덱스를 정리하고 팀 명세의 수수료 규칙을 서버 검증으로 구현했습니다.',
        '환불 등록·이체 완료·목록 API를 구현하고 환불 등록 시 출발건과 예약을 잠가 상태·이력·좌석·결제 상태를 함께 갱신했습니다.',
        '잠금을 확보한 뒤 예약 상태를 다시 검사해 중복 환불 등록을 막고 대기 상태에서만 이체 완료를 허용합니다.',
        '은행명·계좌번호·예금주는 가린 값만 저장하며 남길 글자 수는 명세에서 미확정 상태입니다.',
        '환불 목록·이체 완료 화면과 거절·취소 환불 등록 양식을 구현했습니다.',
      ],
      troubleshooting: {
        problem: 'PR을 올리기 전에 돌린 Codex 리뷰에서 다른 PR과 필드가 겹쳐 생긴 컴파일 오류, 유아 좌석 과다 반환, 은행명 원문 저장이 나왔습니다.',
        cause: '좌석 반환 처리가 설정과 무관하게 유아를 합산했습니다. 계좌 세 컬럼 중 은행명이 가림 대상에서 빠져 있었습니다. 컴파일 오류는 병합된 다른 PR과 같은 필드를 추가해 생겼습니다.',
        solution: [
          '사이트 설정(infant_occupies_seat)이 참일 때만 성인·아동에 유아를 더해 반환 좌석 수를 계산했습니다. 예약 쪽에서 좌석 수를 직접 바꾸지 않고 상품 서비스의 좌석 반환 메서드를 한 번만 호출합니다. 신청과 환불의 유아 좌석 수가 어긋나던 문제는 별도 이슈로 나눠 고쳤고, 이후 신청 때 확보한 좌석 수를 저장해 그대로 반환하도록 바꿨습니다.',
          '은행명·계좌번호·예금주 세 컬럼 모두 가린 값만 저장하고 DB 행 전체에 원문이 없는지 테스트했습니다.',
          '팀원 리뷰 지적에 따라 환불용 상태 변경 메서드에 이전 상태 인자와 전이 검사를 더했습니다.',
        ],
        result: '환불 API 통합 테스트로 상태 변경, 좌석 반환, 계좌 정보 가림과 동시에 두 번 등록해도 한 건만 처리되는 것을 검증했습니다. 병합된 코드를 로컬에서 실행해 신청, 입금, 취소, 이체 완료 기록까지 가짜 데이터로 확인했습니다. 실제 송금은 없었습니다.',
      },
    },
  ],
  extraCases: [
    {
      title: '로그인 회원이 작성 중 다른 계정으로 바뀌는 경우',
      problem: '로그인한 회원이 신청서를 작성하는 동안 다른 계정으로 바뀌어도 이름만 비교해 동명이인 계정을 감지하지 못했습니다. 계정 식별값이 응답에 없을 때 비회원으로 처리하면 회원이 비회원 신청서로 넘어가 의도치 않은 예약이 접수될 수 있었습니다.',
      cause: '회원 재확인이 이름 비교에 의존했고 식별값 누락을 비회원과 구분하지 않았습니다.',
      solution: [
        '팀장이 회원 API에 추가한 식별값(accountKey)을 문자열 그대로 비교해 큰 정수 정밀도 손실을 피하고 동명이인 계정 변경을 감지했습니다.',
        '식별값이 없거나 형식이 틀리면 오류로 멈춰 신청 요청을 보내지 않습니다. 식별값은 요청 본문과 헤더에서 제외했습니다.',
      ],
      result: '단위·서버 렌더링·헤드리스 Chrome 테스트로 검증했습니다. 회원 API 병합 뒤 리뷰에서도 체험 모드로 같은 이름의 다른 계정 전환이 막히는 것을 확인받았습니다.',
    },
  ],
  // 근거: 팀 저장소 PR #600·#605(본인 계정), #597 본문의 비밀번호 규칙 경위. 상품 상세는 #600의 302b6cb0·571fb675. 전후는 본인 첫 커밋 직전(8c3770d8)과 #605 병합(f79c52ef)을 목 서버로 촬영
  screenChanges: [{
    title: '회원·상품 상세 화면 개선',
    intro: '팀원이 먼저 만들어 둔 회원·상품 상세 화면을 보며 불편한 점을 찾고 수정 방향을 정했습니다. 코드는 AI가 작성했습니다. 수정 후 화면은 병합 시점(12월 23일) 기준이며 목업 데이터로 촬영했습니다.',
    items: [
      {
        title: '로그인',
        points: [
          '로고와 소제목을 덜고 칸 이름을 입력칸 안에 넣어 입력칸과 버튼 위주로 정리했습니다.',
          '입력칸 테두리를 진하게 바꿨습니다.',
          '머리글 「로그인」의 누르는 영역을 옆 「고객지원」과 같은 높이로 넓혔습니다.',
        ],
        before: { src: beforeLogin, alt: '수정 전 로그인 화면', caption: '수정 전' },
        after: { src: afterLogin, alt: '수정 후 로그인 화면', caption: '수정 후' },
      },
      {
        title: '회원가입',
        points: [
          '이전에는 조건을 모두 채우기 전까지 가입 버튼이 꺼져 있었습니다. 버튼을 누르면 틀린 칸 아래에 이유를 보이고 첫 번째 칸으로 이동하게 했습니다.',
          '비밀번호 조건을 15자 이상에서 영문·숫자·특수문자 8~32자로 바꿨습니다.',
          '긴 안내문을 덜어 냈습니다.',
        ],
        before: { src: beforeSignup, alt: '수정 전 회원가입 화면', caption: '수정 전: 가입 버튼이 꺼진 상태' },
        after: { src: afterSignup, alt: '수정 후 회원가입 화면', caption: '수정 후: 빈 칸으로 가입을 눌렀을 때' },
      },
      {
        title: '로그인 뒤 이동과 머리글 메뉴',
        points: [
          '「로그인 완료」 화면에 머무르던 것을 바로 홈으로 가게 했습니다.',
          '머리글의 「마이페이지」 링크를 「이름 님」 메뉴로 바꾸고 마이페이지와 로그아웃을 담았습니다.',
        ],
        before: { src: beforeLoggedin, alt: '수정 전 로그인 직후 화면', caption: '수정 전: 로그인 완료 화면' },
        after: { src: afterLoggedin, alt: '수정 후 로그인 직후 화면', caption: '수정 후: 홈과 머리글 메뉴' },
      },
      {
        title: '마이페이지',
        points: ['목록 화면은 그대로 두고, 아래의 「로그인 정보·로그아웃」 링크를 없애고 로그아웃을 머리글 메뉴로 옮겼습니다.'],
        before: { src: beforeMypage, alt: '수정 전 마이페이지 화면', caption: '수정 전' },
        after: { src: afterMypage, alt: '수정 후 마이페이지 화면', caption: '수정 후' },
      },
      {
        title: '상품 상세',
        points: [
          '사진 여러 칸을 한 번에 보이던 것을 한 장씩 넘겨 보게 했습니다.',
          'PC에서 사진 아래에 있던 출발일 선택 칸을 사진 오른쪽에 나란히 뒀습니다.',
          'PC에서 출발편을 고른 뒤 아래 띠에서 바로 예약을 이어 가게 했습니다.',
        ],
        before: { src: beforeProduct, alt: '수정 전 상품 상세 화면: 사진 아래에 출발일 선택', caption: '수정 전' },
        after: { src: afterProduct, alt: '수정 후 상품 상세 화면: 사진 한 장과 오른쪽 출발일 선택', caption: '수정 후' },
      },
    ],
  }, {
    // 근거: 이슈 #376(문제 목록 댓글 7720217948, 팀장 결정 7720933594)·#335·#445, PR #359·#363·#409·#411·#446. 전후는 각 병합 시점을 목 서버로 촬영
    title: '관리자 화면 개선',
    intro: '팀원이 만든 관리자 화면에서 불편한 점을 정리해 이슈로 올리고 고쳤습니다. 예약 상세와 출발건 상세는 제가 문제 목록을 올리고 팀장이 정한 항목을 반영했습니다. 수정 전은 고치기 직전, 수정 후는 PR이 병합된 시점의 화면이며 목업 데이터로 촬영했습니다.',
    items: [
      {
        title: '예약 상세의 입금 패널',
        points: [
          { why: '가장 먼저 봐야 할 남은 잔금이 입금 표와 입력 양식 사이에 있어 입금이 늘수록 아래로 밀렸습니다.', change: '남은 잔금·총액·받은 돈을 패널 맨 위에 모았습니다.' },
          { why: '총액이 화면 두 곳에 서로 다른 형식으로 나왔습니다.', change: '총액과 산출 내역을 입금 패널에서 한 번만 보이게 했습니다.' },
        ],
        before: { src: beforeAdminPayment, alt: '수정 전 관리자 입금 패널: 입금 표 아래에 남은 잔금', caption: '수정 전' },
        after: { src: afterAdminPayment, alt: '수정 후 관리자 입금 패널: 맨 위에 남은 잔금·총액·받은 돈', caption: '수정 후' },
      },
      {
        title: '출발건 상세',
        points: [
          { why: '날짜·인원·입금액이 이름표 없이 한 줄에 이어졌고, 막대의 빨간 선은 뜻이 적혀 있지 않았습니다.', change: '일정·인원·금액 카드로 나누고 최소 출발 인원 설명을 붙였습니다.' },
          { why: '상태를 바꾸는 버튼이 인쇄·수정 버튼과 모양이 같고, 누르면 확인 없이 바로 바뀌었습니다.', change: '색과 구분선으로 나누고, 바꾸기 전에 출발일과 상태를 한 번 확인하게 했습니다.' },
          { why: '같은 예약 상태가 예약 목록과 달리 글자로만 보였습니다.', change: '목록과 같은 상태 배지를 썼습니다.' },
        ],
        before: { src: beforeAdminDeparture, alt: '수정 전 출발건 상세: 정보가 한 줄에 이어진 요약', caption: '수정 전' },
        after: { src: afterAdminDeparture, alt: '수정 후 출발건 상세: 일정·인원·금액 카드와 상태 배지', caption: '수정 후' },
      },
      {
        title: '상품 수정과 저장 알림',
        points: [
          { why: '입력 칸이 카드 네 개에 넓게 퍼져 있어 다른 곳을 보고 돌아오면 고치던 칸을 찾기 어려웠습니다.', change: '카드 하나에 두 칸으로 모으고 이름표와 입력 칸을 한 줄에 맞췄습니다.' },
          { why: '저장 안내가 연한 배경의 글로만 나와 저장됐는지 잘 띄지 않았습니다.', change: '화면 위에 뜨는 초록색 알림으로 바꿨습니다.' },
        ],
        before: { src: beforeAdminSave, alt: '수정 전 상품 수정: 카드 네 개와 연한 저장 안내', caption: '수정 전: 저장 직후' },
        after: { src: afterAdminSave, alt: '수정 후 상품 수정: 카드 하나와 초록색 저장 알림', caption: '수정 후: 저장 직후' },
      },
      {
        title: '모바일 관리자 메뉴',
        points: [
          { why: '휴대폰 너비에서 메뉴가 늘 펼쳐져 화면을 채우는데 닫기 버튼이 없었습니다.', change: '왼쪽에서 밀려 나오는 메뉴로 바꾸고 닫기 버튼, 바깥 영역, Esc, 메뉴 선택으로 닫히게 했습니다.' },
        ],
        before: { src: beforeAdminMobile, alt: '수정 전 휴대폰 너비 관리자 화면: 펼쳐진 메뉴', caption: '수정 전: 메뉴가 먼저 화면을 채움' },
        after: { src: afterAdminMobile, alt: '수정 후 휴대폰 너비 관리자 화면: 메뉴 버튼 아래 예약 검색', caption: '수정 후: 본문이 바로 보임' },
      },
    ],
  }],
  aiUsage: {
    title: '방식은 제가 정하고, AI가 구현한 코드를 직접 검토했습니다',
    intro: '이음여행에서는 예약·결제의 고객 쪽을 맡았습니다. 핵심 방식은 AI의 비교와 제안을 받아 제가 정하고, 이슈에 적어 팀과 합의했습니다. 코드는 대부분 Claude Code, Codex, Antigravity로 작성했고, 제가 직접 읽으며 검토했습니다.',
    table: {
      columns: ['먼저 정한 것', '고른 방식', '이유', '정한 과정'],
      rows: [
        ['좌석 동시 신청', '출발건 행을 비관적 락으로 잠금', '마감까지 함께 확인하고 실패 이유를 구분하기 쉬움', 'AI가 비교한 두 방식 중에서 선택'],
        ['비회원 조회 토큰', '서버 메모리에 저장', '30분짜리 짧은 키이고 API 서버가 1대', 'AI는 DB 표를 권했지만 메모리로 결정'],
        ['예약 금액 상한', '1인 1억 원, 총액 1,000억 원', '금액이 아주 크면 화면과 서버의 예약금이 1원 어긋남', 'AI 제안을 승인하고 팀장 동의를 받음'],
      ],
      note: '좌석을 잡고 푸는 메서드는 상품 담당 팀원이 구현했습니다.',
    },
    practices: [
      {
        title: 'AI에 맡기기 전에 기준을 글로 남겼습니다.',
        body: '고른 방식과 이유, 전제를 이슈에 적었습니다. 조회 토큰은 서버가 늘어나면 Redis로 옮긴다는 조건까지 정했습니다.',
      },
      {
        title: '테스트가 실제로 오류를 잡는지 확인했습니다.',
        body: '예약 신청과 조회 기록의 버그는 수정 전 코드에서 테스트가 실패하는 것을 먼저 확인했습니다. 관리자 화면은 AI가 코드를 일부러 망가뜨려 테스트가 실패하는지 확인했습니다.',
      },
      {
        title: 'PR을 올리기 전에 다른 AI에게 검토를 맡겼습니다.',
        body: '환불 PR은 Codex 리뷰를 먼저 돌려, 좌석을 더 많이 돌려주는 문제와 은행명이 그대로 저장되는 문제를 고친 뒤 올렸습니다.',
      },
    ],
    cases: [
      {
        title: '기록이 1만 개가 되면 깨지던 조회 차단',
        steps: [
          { label: '규칙', text: '비회원 조회는 같은 예약번호로 5번 틀리면 10분 동안 막습니다. 실패 기록은 1만 개까지만 저장합니다.' },
          { label: '발견', text: '저는 한도가 차면 잠기지 않은 오래된 기록부터 지우기로 정했고, AI가 만든 코드는 테스트를 통과했습니다. 그런데 팀원 리뷰에서 한도가 찼을 때 여섯 번째 조회가 막히지 않는 것이 재현됐습니다.' },
          { label: '수정', text: '처음 정한 방식을 버리고, 만료되지 않은 기록은 지우지 않도록 했습니다. 휴대폰 번호를 확인하기 전에 기록할 자리부터 확보합니다.' },
          { label: '결과', text: '한도 직전과 한도에 닿았을 때를 모두 테스트에 넣었습니다. 한 자리만 남았을 때 새 예약번호 10개가 동시에 와도 하나만 확인합니다.' },
        ],
      },
      {
        title: '잠금을 기다리는 사이 바뀌는 예약 조건',
        steps: [
          { label: '발견', text: '여러 AI에 예약 코드 전체를 나눠 리뷰하게 했고, 잠금을 기다리는 동안 상품 상태나 예약금이 바뀌어도 예전 값으로 접수되는 문제가 나왔습니다.' },
          { label: '수정', text: '문제를 테스트로 재현한 뒤, 잠금을 얻은 직후 상품을 다시 읽도록 고쳤습니다.' },
          { label: '추가 발견', text: '팀원 리뷰에서 상품을 다시 읽는 사이 마감되면 여전히 접수되는 경우가 나와, 마감을 한 번 더 확인하도록 했습니다.' },
          { label: '결과', text: '마감 직전 신청은 접수되고, 마감 뒤 신청은 거절되며 좌석도 원래대로 돌아갑니다.' },
        ],
      },
    ],
    lesson: '캡스톤 초기와 비교하면 AI를 훨씬 많이 활용하게 됐고, AI의 제안을 고칠 일도 눈에 띄게 줄었습니다. 그렇다고 모두 그대로 받아들이지는 않았습니다. AI는 비회원 조회 토큰을 DB 표에 저장하자고 했지만, 저는 서버 메모리를 골랐습니다. 30분이면 만료되는 키라 DB에 남길 필요가 없고, 서버가 재시작돼 사라져도 고객이 다시 조회하면 되기 때문입니다. 구현을 AI에 맡길수록, 무엇을 왜 그렇게 만드는지는 제가 판단해야 한다고 느꼈습니다.',
  },
  reflection: {
    title: '규칙을 정하는 일과 동시에 오는 요청을 견디는 일',
    body: [
      '예약·결제 고객 쪽을 맡으면서 좌석 잠금 방식과 조회 토큰 저장 위치를 정하고, AI가 제안한 금액 상한을 승인했습니다. 신청 인원 상한은 팀장 제안에 합의해 확정했습니다. 결정한 이유를 이슈에 적고 팀과 규칙을 맞췄습니다.',
      '실패 기록이 상한에 가까울 때 새 번호가 동시에 들어오는 경우와 마지막 좌석에 신청이 겹치는 경우를 테스트로 재현했습니다. 수정 전 코드에서 테스트가 실패하는 것을 먼저 확인하니 어떤 조건에서 규칙이 깨지는지 확인할 수 있었습니다.',
      '조회 기록을 서버 한 대의 메모리에 두어 서버를 늘릴 때는 저장 방식을 다시 살펴야 합니다. 기록 상한에 도달하면 새 번호 조회가 제한됩니다. 환불 계좌를 가릴 때 남길 글자 수도 명세에서 정하지 못했습니다. 다음에는 저장 방식을 정할 때 서버 확장까지 함께 검토하고 싶습니다.',
    ],
  },
};

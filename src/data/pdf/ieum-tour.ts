import type { PdfProject } from '../../types/pdf';
import logo from '../../assets/projects/ieum-tour/logo-mark.svg';
import home from '../../assets/projects/ieum-tour/home.png';
import apply from '../../assets/projects/ieum-tour/apply-crop.png';
import detail from '../../assets/projects/ieum-tour/detail.png';
import refunds from '../../assets/projects/ieum-tour/refunds-crop.png';
import beforeLogin from '../../assets/projects/ieum-tour/ba-before-login.png';
import afterLogin from '../../assets/projects/ieum-tour/ba-after-login.png';
import beforeSignup from '../../assets/projects/ieum-tour/ba-before-signup.png';
import afterSignup from '../../assets/projects/ieum-tour/ba-after-signup.png';
import beforeLoggedin from '../../assets/projects/ieum-tour/ba-before-loggedin.png';
import afterLoggedin from '../../assets/projects/ieum-tour/ba-after-loggedin.png';
import beforeMypage from '../../assets/projects/ieum-tour/ba-before-mypage.png';
import afterMypage from '../../assets/projects/ieum-tour/ba-after-mypage.png';
import beforeProduct from '../../assets/projects/ieum-tour/ba-before-product-crop.png';
import afterProduct from '../../assets/projects/ieum-tour/ba-after-product-crop.png';
import beforeAdminPayment from '../../assets/projects/ieum-tour/ba-before-admin-payment.png';
import afterAdminPayment from '../../assets/projects/ieum-tour/ba-after-admin-payment.png';
import beforeAdminDeparture from '../../assets/projects/ieum-tour/ba-before-admin-departure.png';
import afterAdminDeparture from '../../assets/projects/ieum-tour/ba-after-admin-departure.png';
import beforeAdminSave from '../../assets/projects/ieum-tour/ba-before-admin-save-crop.png';
import afterAdminSave from '../../assets/projects/ieum-tour/ba-after-admin-save-crop.png';
import beforeAdminMobile from '../../assets/projects/ieum-tour/ba-before-admin-mobile.png';
import afterAdminMobile from '../../assets/projects/ieum-tour/ba-after-admin-mobile.png';

// PDF와 웹 상세가 함께 쓰는 이음여행 내용. 근거: 팀 저장소 fds213/ieum-tour-team의 PR·이슈·docs
export const ieumTourPdf: PdfProject = {
  slug: 'ieum-tour',
  title: '이음여행 (IEUM Tour)',
  badge: '약 3주 · 쌍용교육센터 팀 프로젝트 · 고객 예약·환불 담당',
  logo,
  brandColor: '#486689',
  summary: '예약 신청부터 비회원 조회, 입금 확인, 환불까지 한곳에서 처리하는 여행사 홈페이지',
  intro: '여행사가 상품과 출발일을 올리면 고객이 사이트에서 예약을 신청하고 관리자가 입금 확인·확정·취소·환불까지 처리하는 팀 프로젝트입니다. 회원이 아니어도 예약번호와 휴대폰 번호로 예약을 조회할 수 있습니다. 결제는 실제 송금 없이 예시 데이터와 테스트 연동으로만 다룹니다.',
  heroShot: { src: home, alt: '이음여행 홈 화면: 여행 검색과 추천 상품', caption: '홈 (팀원 담당 기능, 예시 데이터)' },
  env: {
    period: '2026.12.01 ~ 2026.12.24',
    team: '6명 (상품 2, 예약·결제 2, 콘텐츠·운영 1, 팀장·공통 1)',
    platform: 'macOS · 팀 테스트 서버 AWS EC2 (Ubuntu 24.04, ARM) · Docker Compose',
    tools: 'GitHub, Docker(OrbStack), Claude Code, Codex, Orca, OpenCode, Antigravity',
    languages: 'Java 21, JavaScript(React), SQL',
    tech: 'Spring Boot 4.2, Spring Data JPA, Spring Security, PostgreSQL 18, React 19, Vite, Gradle, JUnit 6, Testcontainers, Docker Compose, Caddy, nginx, GitHub Actions',
  },
  data: {
    caption: '전체 테이블 중 예약 신청과 환불에 쓰이는 것만 골랐습니다. 색 테두리는 제가 상세 정의를 맡은 테이블입니다.',
    diagram: {
      height: 320,
      tables: [
        { id: "RESERVATION_TRAVELER", label: "예약 여행자", position: [18, 8],
          columns: ["PK id", "FK reservation_id", "age_type", "price (신청 시점)"] },
        { id: "RESERVATION", label: "예약", position: [360, 8],
          columns: ["PK id", "UK reservation_no", "FK departure_id", "total_amount"] },
        { id: "TRAVEL_DEPARTURE", label: "출발건", position: [702, 8],
          columns: ["PK id", "FK product_id", "reserved_pax", "booking_deadline"] },
        { id: "RESERVATION_OPTION", label: "예약 옵션 (1인실)", mine: true, position: [18, 179],
          columns: ["PK id", "FK reservation_id", "FK option_id", "name·qty·price (신청 시점)"] },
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
      '신청할 때의 1인 가격과 옵션 이름·단가를 예약과 함께 저장해, 나중에 가격이 바뀌어도 이미 받은 예약 금액은 그대로입니다.',
      '환불 상태는 대기와 완료로만 나눴습니다. 환불액이 0원이면 기록을 만들지 않습니다.',
    ],
  },
  features: [
    {
      title: '예약 금액 계산·신청 검증',
      screen: { src: apply, alt: '예약 신청서 화면: 결제 방식, 약관 동의, 결제 금액과 예약금', caption: '예약 신청서' },
      outcome: '화면 금액이 서버 계산과 다르면 접수하지 않고, 마지막 좌석에 신청이 겹쳐도 한 건만 받게 함',
      role: '고객 예약 신청의 금액 계산과 신청 검증을 맡았습니다. 금액이 아주 크면 화면과 서버의 예약금이 어긋나는 것을 찾아 팀장과 금액 상한을 정했고, 출발건을 비관적 잠금으로 묶는 방식을 골랐습니다. 좌석을 잡고 푸는 메서드는 상품 담당 팀원이 구현했습니다.',
      work: [
        '화면과 같은 규칙으로 서버에서 요금과 예약금을 다시 계산하고, 화면이 보낸 금액과 다르면 409로 거절합니다.',
        '좌석을 잡은 뒤 판매 상태와 가격을 확인하고, 문제가 있으면 롤백해 좌석을 되돌립니다.',
        '팀장 제안대로 한 예약은 성인 1명 이상을 포함해 최대 99명까지 받습니다. 좌석을 쓰지 않는 무료 유아도 인원에 셉니다.',
        '1인실 옵션을 고르면 신청서와 예약 상세의 금액에 함께 반영됩니다.',
      ],
      troubleshooting: {
        problem: '여러 AI에 예약 코드를 리뷰하게 해 찾은 문제입니다. 출발건 잠금을 기다리는 사이 판매가 중지되거나 자정이 지나도, 잠금 전에 읽은 값으로 접수될 수 있었습니다. 팀원 리뷰에서는 좌석을 잡은 뒤 마감돼도 접수되는 경우를 지적받았습니다.',
        cause: '상품 상태와 날짜는 잠금 전에, 마감은 좌석을 잡을 때, 접수 시각은 저장할 때 따로 구하고 있었습니다.',
        solution: [
          '출발건을 잠그고 마감을 확인해 좌석을 잡은 뒤, 상품을 다시 읽어 판매 상태와 예약금 규칙을 확인합니다. 상품 행까지 잠그면 데드락 위험이 있어 다시 읽기만 택했습니다.',
          '접수 시각은 한 번만 구해 마감 확인, 예약번호, 첫 입금 기한에 똑같이 씁니다.',
          '화면의 예약금이 서버 계산과 다르면 먼저 409를 돌려줘, 고객이 금액을 다시 확인하게 합니다.',
        ],
        result: '기다리는 동안 판매가 중지되거나 마감된 출발건은 접수하지 않습니다. 마지막 한 자리에 두 신청을 동시에 보낸 테스트에서도 한 건만 접수됐습니다.',
      },
      flow: { id: 'tour-seat' },
    },
    {
      title: '비회원 예약 조회와 실패 제한',
      screen: { src: detail, alt: '고객 예약 상세 화면: 예약 상태, 잔금 입금 안내, 금액, 여행자', caption: '고객 예약 상세' },
      outcome: '같은 예약번호로 5번 틀리면 10분 동안 조회를 막고, 요청이 몰려도 이 규칙이 깨지지 않게 함',
      role: '비회원 예약 조회의 본인 확인과 고객 예약 상세 조회 API를 맡았습니다. 조회 토큰은 30분만 쓰는 짧은 키라 서버 메모리에 저장하기로 했습니다.',
      work: [
        '예약번호와 예약자 휴대폰 번호가 맞으면 조회 토큰을 주고, 토큰으로 예약 상세를 보여 줍니다.',
        '서버가 한 대라고 보고 토큰을 메모리에 저장했고, 만료된 토큰은 주기적으로 지웁니다.',
        '같은 예약번호로 5번 연속 틀리면 그 번호의 조회를 10분 동안 막습니다. 여기에 쓰는 실패 기록은 24시간 보관하고, 최대 1만 건까지만 저장합니다.',
        '신청 버튼을 두 번 눌러도 한 번만 보내게 하고, 예약 화면의 입력 안내와 오류 처리를 다듬었습니다.',
      ],
      troubleshooting: {
        problem: '코드 리뷰에서, 서로 다른 예약번호가 동시에 들어오면 실패 기록이 저장 한도(1만 건)를 넘을 수 있다는 지적을 받았습니다. 기록이 가득 차면 만료된 것을 찾느라 매번 전체를 훑는 문제도 있었습니다.',
        cause: '기록 개수를 세는 일과 새 기록을 추가하는 일이 따로 실행돼, 그 사이에 다른 요청이 끼어들 수 있었습니다.',
        solution: [
          '팀원 의견대로 개수를 세고 기록을 추가하는 일을 하나로 묶고, 휴대폰 번호를 확인하기 전에 기록할 자리부터 잡게 했습니다. 한 자리만 남았으면 먼저 잡은 예약번호 하나만 확인합니다.',
          '아직 유효한 실패 기록과 확인 중인 기록은 지우지 않아, 기록이 가득 차도 차단이 풀리지 않습니다.',
          '기록을 만료 순서대로 정리해, 가장 오래된 기록이 아직 유효하면 더 찾지 않고 멈춥니다.',
        ],
        result: '한 자리만 남았을 때 새 예약번호 10개를 동시에 조회한 테스트에서도 저장 한도를 넘지 않았습니다. 대신 기록이 가득 차면 처음 조회하는 예약번호는 자리가 날 때까지 429로 거절됩니다. 그래서 배포 서버 입구에 IP별 요청 제한을 두자고 팀장에게 요청했고, 팀장이 nginx에 적용했습니다.',
      },
    },
    {
      title: '관리자 환불 등록·이체 완료 기록',
      screen: { src: refunds, alt: '관리자 환불 목록 화면: 환불 대기 목록과 이체 확인 버튼', caption: '환불 대기 목록과 이체 확인 버튼' },
      outcome: '같은 예약의 환불이 두 번 등록되지 않게 하고, 대기 중인 환불만 이체 완료로 바꾸게 함',
      role: '관리자 환불의 테이블 상세 정의와 서버 API, 환불 목록·등록·이체 완료 화면을 맡았습니다. 팀 ERD 초안을 바탕으로 테이블을 정리하고, DB 담당 팀원에게 스크립트를 요청했습니다. 이체 완료는 실제 송금이 아니라, 담당자가 송금을 마쳤다고 상태를 기록하는 기능입니다.',
      work: [
        '팀 명세의 수수료 규칙을 서버에서 검사합니다.',
        '환불을 등록할 때 출발건과 예약을 잠그고 예약 상태, 이력, 좌석, 결제 상태를 함께 바꿉니다.',
        '잠근 뒤 예약 상태를 다시 확인해 환불이 두 번 등록되지 않게 하고, 대기 중인 환불만 이체 완료로 바꿀 수 있습니다.',
        '은행명·계좌번호·예금주는 가린 값만 저장합니다.',
      ],
      troubleshooting: {
        problem: 'PR을 올리기 전 Codex 리뷰에서 문제가 나왔습니다. 유아가 좌석을 쓰지 않는 설정인데도 환불할 때 유아 몫까지 좌석을 돌려줬고, 은행명이 그대로 저장됐습니다.',
        cause: '좌석을 돌려줄 때 유아 좌석 설정을 보지 않았고, 가릴 항목에서 은행명이 빠져 있었습니다.',
        solution: [
          '유아가 좌석을 쓰는 설정일 때만 유아 몫을 돌려주도록 고쳤습니다. 신청과 환불의 유아 좌석 수가 어긋나던 문제는 이슈를 나눠 고쳤고, 이후 신청할 때 잡은 좌석 수를 저장해 그대로 돌려주게 바꿨습니다.',
          '은행명도 계좌번호·예금주처럼 가린 값만 저장합니다.',
          '팀원 리뷰를 받아, 정해진 이전 상태일 때만 환불 상태를 바꿀 수 있게 했습니다.',
        ],
        result: '환불하면 신청할 때 잡은 좌석 수만 돌아갑니다. 같은 예약의 환불을 동시에 두 번 등록해도 한 건만 처리되고, 좌석도 한 번만 돌아갑니다. 계좌 정보는 가린 값만 남습니다.',
      },
    },
  ],
  extraCases: [
    {
      title: '신청서를 쓰는 도중 로그인 계정이 바뀌는 문제',
      problem: '제가 처음 만든 신청서는 쓰는 도중 로그인 계정이 바뀌었는지를 이름으로만 비교해, 이름이 같으면 알아채지 못했습니다. 계정 정보를 받지 못하면 비회원으로 처리돼 의도하지 않은 예약이 접수될 수도 있었습니다.',
      cause: '회원을 다시 확인할 때 이름만 비교했고, 계정 정보가 빠진 경우와 비회원을 구분하지 않았습니다.',
      solution: [
        '팀장이 회원 API에 추가한 계정 식별값(accountKey)을 비교해, 이름이 같아도 다른 계정이면 알아챕니다.',
        '식별값이 없거나 형식이 틀리면 신청을 보내지 않고 멈춥니다.',
      ],
      result: '신청서를 쓰는 도중 계정이 바뀌면 이름이 같아도 알아채고 신청을 멈춥니다.',
    },
  ],
  // 팀 저장소 PR #600·#605. 목 서버로 촬영
  screenChanges: [{
    title: '회원·상품 상세 화면 개선',
    intro: '팀원이 만든 회원·상품 상세 화면에서 불편한 점을 찾아 고칠 방향을 정했습니다. 화면은 예시 데이터로 찍었습니다.',
    pdfIntro: '팀원이 만든 회원·상품 상세 화면에서 불편한 점을 찾아 고칠 방향을 정했습니다.',
    pdfPages: [[0, 1, 2, 3, 4]],
    items: [
      {
        title: '로그인',
        points: [
          '로고와 소제목을 빼고 입력 칸과 버튼 위주로 정리했습니다.',
          '입력 칸 테두리를 진하게 바꿔 눈에 잘 띄게 했습니다.',
        ],
        pdfLine: '로고와 소제목을 빼 입력 칸과 버튼 위주로 정리하고, 입력 칸이 눈에 잘 띄게 테두리를 진하게 했습니다.',
        before: { src: beforeLogin, alt: '수정 전 로그인 화면', caption: '수정 전' },
        after: { src: afterLogin, alt: '수정 후 로그인 화면', caption: '수정 후' },
      },
      {
        title: '회원가입',
        points: [
          '조건을 모두 채우기 전에는 가입 버튼이 꺼져 있었습니다. 이제 버튼을 누르면 틀린 칸 아래에 이유를 보여 주고 첫 번째 틀린 칸으로 이동합니다.',
          '긴 안내문을 줄였습니다.',
        ],
        pdfLine: '조건을 모두 채워야 켜지던 가입 버튼을 바로 누를 수 있게 하고, 누르면 틀린 칸 아래에 이유를 보여 주며 첫 번째 틀린 칸으로 이동하게 했습니다. 긴 안내문도 줄였습니다.',
        before: { src: beforeSignup, alt: '수정 전 회원가입 화면', caption: '수정 전: 가입 버튼이 꺼진 상태' },
        after: { src: afterSignup, alt: '수정 후 회원가입 화면', caption: '수정 후: 빈 칸으로 가입을 눌렀을 때' },
      },
      {
        title: '로그인 뒤 이동과 상단 메뉴',
        points: [
          '“로그인 완료” 화면에 머무르던 것을 바로 홈으로 가게 했습니다.',
          '상단의 “마이페이지” 링크를 “이름 님” 메뉴로 바꾸고, 그 안에 마이페이지와 로그아웃을 넣었습니다.',
        ],
        pdfLine: '“로그인 완료” 화면에 머무르던 것을 바로 홈으로 가게 하고, 상단의 “마이페이지” 링크는 마이페이지와 로그아웃이 든 “이름 님” 메뉴로 바꿨습니다.',
        before: { src: beforeLoggedin, alt: '수정 전 로그인 직후 화면', caption: '수정 전: 로그인 완료 화면' },
        after: { src: afterLoggedin, alt: '수정 후 로그인 직후 화면', caption: '수정 후: 홈과 상단 메뉴' },
      },
      {
        title: '마이페이지',
        points: ['목록은 그대로 두고, 아래에 있던 “로그인 정보·로그아웃” 링크를 상단 메뉴로 옮겼습니다.'],
        pdfLine: '목록은 그대로 두고, 아래에 있던 “로그인 정보·로그아웃” 링크를 상단 메뉴로 옮겼습니다.',
        before: { src: beforeMypage, alt: '수정 전 마이페이지 화면', caption: '수정 전' },
        after: { src: afterMypage, alt: '수정 후 마이페이지 화면', caption: '수정 후' },
      },
      {
        title: '상품 상세',
        points: [
          '큰 사진 한 칸과 작은 사진 두 칸을 한꺼번에 보여 주던 것을, 한 장씩 크게 넘겨 보게 했습니다.',
          'PC에서 사진 아래에 있던 출발일 선택 칸을 사진 오른쪽에 나란히 뒀습니다.',
        ],
        pdfLine: '한꺼번에 보여 주던 사진 세 칸을 한 장씩 크게 넘겨 보게 하고, PC에서 사진 아래에 있던 출발일 선택 칸을 사진 오른쪽에 나란히 뒀습니다.',
        before: { src: beforeProduct, alt: '수정 전 상품 상세 화면: 사진 아래에 출발일 선택', caption: '수정 전' },
        after: { src: afterProduct, alt: '수정 후 상품 상세 화면: 사진 한 장과 오른쪽 출발일 선택', caption: '수정 후' },
      },
    ],
  }, {
    // 팀 저장소 이슈 #376·#335·#445, PR #359·#363·#409·#411·#446. 목 서버로 촬영
    title: '관리자 화면 개선',
    intro: '팀원이 만든 관리자 화면의 불편한 점을 이슈로 올리고 고쳤습니다. 예약 상세와 출발건 상세는 제 문제 목록에서 팀장이 정한 항목을 반영했습니다. 화면은 예시 데이터로 찍었습니다.',
    pdfPages: [[0], [1, 2, 3]],
    pdfJoin: true,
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
          { why: '날짜·인원·입금액이 한 줄에 이어져 어디까지가 한 묶음인지 알기 어려웠고, 막대의 빨간 선은 뜻이 적혀 있지 않았습니다.', change: '일정·인원·금액 카드로 나누고 최소 출발 인원 설명을 붙였습니다.' },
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
        pdfLine: '고치던 칸을 찾기 쉽게 카드 네 개를 하나로 모으고, 잘 띄지 않던 저장 안내를 화면 위에 뜨는 초록색 알림으로 바꿨습니다.',
        before: { src: beforeAdminSave, alt: '수정 전 상품 수정: 카드 네 개와 연한 저장 안내', caption: '수정 전: 저장 직후' },
        after: { src: afterAdminSave, alt: '수정 후 상품 수정: 카드 하나와 초록색 저장 알림', caption: '수정 후: 저장 직후' },
      },
      {
        title: '모바일 관리자 메뉴',
        points: [
          { why: '휴대폰 너비에서 메뉴가 늘 펼쳐져 화면을 채우는데 닫기 버튼이 없었습니다.', change: '왼쪽에서 밀려 나오는 메뉴로 바꾸고 닫기 버튼, 바깥 영역, Esc, 메뉴 선택으로 닫히게 했습니다.' },
        ],
        pdfLine: '휴대폰 너비에서 늘 펼쳐져 화면을 채우던 메뉴를, 왼쪽에서 밀려 나오고 닫을 수 있는 메뉴로 바꿨습니다.',
        before: { src: beforeAdminMobile, alt: '수정 전 휴대폰 너비 관리자 화면: 펼쳐진 메뉴', caption: '수정 전: 메뉴가 먼저 화면을 채움' },
        after: { src: afterAdminMobile, alt: '수정 후 휴대폰 너비 관리자 화면: 메뉴 버튼 아래 예약 검색', caption: '수정 후: 본문이 바로 보임' },
      },
    ],
  }],
  aiUsage: {
    title: '방식은 제가 정하고, AI가 구현한 코드를 직접 검토했습니다',
    intro: '이음여행에서는 고객 예약과 환불을 맡았습니다. 핵심 방식은 제가 정하고, 이유를 이슈에 적어 팀과 합의했습니다. 코드는 대부분 Claude Code, Codex, Antigravity로 작성했고, 제가 직접 읽으며 검토했습니다.',
    table: {
      columns: ['먼저 정한 것', '고른 방식', '이유', '정한 과정'],
      rows: [
        ['좌석 동시 신청', '출발건 행을 비관적 잠금으로 묶음', '마감까지 함께 확인하고 실패 이유를 구분하기 쉬움', '팀 규칙에 있던 두 방식 중에서 선택'],
        ['비회원 조회 토큰', '서버 메모리에 저장', '30분짜리 짧은 키이고 API 서버가 1대', '팀 초안은 DB 표였지만 메모리로 바꾸자고 제안'],
      ],
    },
    practices: [
      {
        title: 'AI에 맡기기 전에 기준을 글로 남겼습니다.',
        body: '고른 방식과 이유, 전제를 이슈에 적었습니다. 조회 토큰은 서버가 늘어나면 Redis로 옮긴다는 조건까지 정했습니다.',
      },
      {
        title: '고치기 전 코드에서 테스트가 실패하는지 먼저 봤습니다.',
        body: '예약 신청과 조회 기록의 버그를 고칠 때 이렇게 확인했습니다.',
      },
      {
        title: 'PR을 올리기 전에 다른 AI에게 검토를 맡겼습니다.',
        body: '환불 PR은 Codex 리뷰를 먼저 받아, 좌석을 더 많이 돌려주는 문제와 은행명이 그대로 저장되는 문제를 고친 뒤 올렸습니다.',
      },
    ],
    cases: [],
    lesson: '캡스톤 초기와 비교하면 AI를 훨씬 많이 활용하게 됐고, AI의 제안을 고칠 일도 눈에 띄게 줄었습니다. 그래도 무엇을 어떻게 만들지는 제가 정했습니다. 팀 초안에는 비회원 조회 토큰을 DB 표에 저장하게 되어 있었지만, 저는 서버 메모리를 골랐습니다. 30분이면 만료되는 키라 DB에 남길 필요가 없고, 서버가 재시작돼 사라져도 고객이 다시 조회하면 되기 때문입니다. 구현을 AI에 맡길수록, 무엇을 왜 그렇게 만드는지는 제가 판단해야 한다고 느꼈습니다.',
  },
  reflection: {
    title: '규칙을 정하는 일, 요청이 몰려도 지키는 일',
    body: [
      '고객 예약과 환불을 맡으면서 좌석을 잠그는 방식과 조회 토큰을 저장할 곳을 고르고, 금액 상한은 팀장과 정했습니다. 왜 그렇게 정했는지 이슈에 적어 팀과 규칙을 맞췄습니다.',
      '실패 기록이 거의 찼을 때 새 번호가 몰리는 경우와 마지막 좌석에 신청이 겹치는 경우를 테스트로 재현했습니다. 재현해 보니 개수를 세고 기록을 추가하는 사이에 다른 요청이 끼어들면 한도가 깨졌습니다.',
      '조회 기록을 서버 한 대의 메모리에 두어, 기록이 가득 차면 처음 조회하는 예약번호는 자리가 날 때까지 막힙니다. 서버를 늘리게 되면 저장 방식부터 다시 정해야 한다는 숙제가 남았습니다.',
    ],
  },
};

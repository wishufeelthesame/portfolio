import type { PdfProject } from '../../types/pdf';
import logo from '../../assets/projects/ieum/logo-mark.svg';
import landing from '../../assets/projects/ieum/landing.png';
import write from '../../assets/projects/ieum/write-crop.png';
import detail from '../../assets/projects/ieum/detail-crop.png';
import chat from '../../assets/projects/ieum/chat-crop.png';

// PDF와 웹 상세가 함께 쓰는 이음 내용
export const ieumPdf: PdfProject = {
  slug: 'ieum',
  title: '이음 (IEUM)',
  badge: '18일 · 쌍용교육센터 팀 프로젝트 · 백엔드 리드',
  logo,
  brandColor: '#2563EB',
  summary: '여러 회사가 함께 쓰는 멀티테넌트 그룹웨어 (결재·근태·IT 지원·채팅)',
  intro: '여러 회사에 그룹웨어를 제공하고 무료 체험·구독·이용 인원을 관리하는 멀티테넌트 Spring MVC 웹 프로젝트입니다. 직원은 휴가·장비 지급을 신청하고 결재자는 승인·반려하며 IT 담당자는 요청을 처리합니다. 직원끼리는 사내 채팅으로 대화합니다.',
  heroShot: { src: landing, alt: '이음 서비스 소개 페이지', caption: '서비스 소개 페이지 (팀 공통 화면)' },
  env: {
    period: '2026.10.26 ~ 2026.11.12',
    team: '6명 (기능별 분담)',
    platform: 'Windows 11, macOS',
    tools: 'STS4, IntelliJ IDEA, SQL Developer, Claude Code, Codex, Orca, OpenCode, Antigravity',
    languages: 'Java 11, SQL, JSP/JSTL, JavaScript',
    tech: 'Spring MVC (Spring Framework 5.3.39), Spring Security 5.8.16, MyBatis 3.5.19, Oracle XE 21c, HikariCP 7.1.0, JSR-356 WebSocket, Maven, Tomcat 9, JUnit 5',
  },
  data: {
    caption: '팀 전체 테이블 60개 중 전자결재·휴가와 채팅에 쓰이는 것만 골랐습니다. 색 테두리는 제가 맡은 기능의 중심 테이블입니다.',
    diagram: {
      height: 654,
      tables: [
        { id: "APPROVAL_STEP", label: "결재 단계", position: [18, 8],
          columns: ["PK APPROVAL_STEP_ID", "FK COMPANY_ID", "FK APPROVAL_DOCUMENT_ID", "STATUS_CODE"] },
        { id: "APPROVAL_DOCUMENT", label: "결재 문서", mine: true, position: [360, 8],
          columns: ["PK APPROVAL_DOCUMENT_ID", "FK COMPANY_ID", "FK ORIGINAL_DOCUMENT_ID", "STATUS_CODE"] },
        { id: "APPROVAL_HISTORY", label: "결재 처리 이력", position: [702, 8],
          columns: ["PK APPROVAL_HISTORY_ID", "FK COMPANY_ID", "FK APPROVAL_DOCUMENT_ID", "ACTION_CODE"] },
        { id: "LEAVE_REQUEST", label: "휴가 신청", position: [18, 167],
          columns: ["PK/FK APPROVAL_DOCUMENT_ID", "FK COMPANY_ID", "REQUESTED_DAYS"] },
        { id: "LEAVE_REQUEST_DAY", label: "휴가 신청 일자", position: [360, 167],
          columns: ["PK LEAVE_REQUEST_DAY_ID", "FK COMPANY_ID", "FK APPROVAL_DOCUMENT_ID", "LEAVE_DATE"] },
        { id: "LEAVE_CYCLE", label: "연차 부여 주기", position: [702, 167],
          columns: ["PK LEAVE_CYCLE_ID", "FK COMPANY_ID", "FK EMPLOYEE_ID", "GRANTED_DAYS"] },
        { id: "LEAVE_LEDGER", label: "연차 사용·복원 원장", position: [360, 326],
          columns: ["PK LEAVE_LEDGER_ID", "FK COMPANY_ID", "FK LEAVE_CYCLE_ID", "FK LEAVE_REQUEST_DAY_ID", "DELTA_DAYS"] },
        { id: "CHAT_ROOM", label: "채팅방", position: [18, 492],
          columns: ["PK CHAT_ROOM_ID", "FK COMPANY_ID", "FK ROOM_TYPE", "ROOM_NAME"] },
        { id: "CHAT_MEMBER", label: "채팅 참여자", position: [360, 492],
          columns: ["PK/FK CHAT_ROOM_ID", "PK/FK EMPLOYEE_ID", "FK COMPANY_ID", "FK LAST_READ_MESSAGE_ID"] },
        { id: "CHAT_MESSAGE", label: "채팅 메시지", mine: true, position: [702, 492],
          columns: ["PK CHAT_MESSAGE_ID", "FK COMPANY_ID", "FK CHAT_ROOM_ID", "FK SENDER_EMPLOYEE_ID", "CLIENT_MESSAGE_KEY"] },
      ],
      relations: [
        { path: "M360 70 H298", cardinality: "1:N", labelAt: [329, 58] },
        { path: "M640 70 H702", cardinality: "1:N", labelAt: [671, 58] },
        { path: "M444 141 V153 H158 V167", cardinality: "1:1", labelAt: [313, 147] },
        { path: "M298 234 H360", cardinality: "1:N", labelAt: [329, 221] },
        { path: "M500 300 V326", cardinality: "1:N", labelAt: [527, 318] },
        { path: "M842 300 V392 H640", cardinality: "1:N", labelAt: [715, 380] },
        { path: "M298 558 H360", cardinality: "1:N", labelAt: [329, 546] },
        { path: "M640 536 H702", cardinality: "1:N", labelAt: [671, 525] },
        { path: "M702 583 H640", cardinality: "1:N", labelAt: [671, 574] },
        { path: "M158 625 V645 H842 V625", cardinality: "1:N", labelAt: [500, 638] },
      ],
    },
    notes: [
      '회사별 자료 테이블에는 모두 company_id가 있습니다(테이블 설계는 DB 담당 팀원). 제가 맡은 전자결재와 채팅 쿼리에도 company_id 조건을 넣어 다른 회사 데이터가 섞이지 않게 했습니다.',
    ],
  },
  features: [
    {
      title: '전자결재 상신과 결재함',
      screen: { src: write, alt: '휴가 신청서 기안 작성 화면과 남은 연차', caption: '휴가 신청서 기안' },
      outcome: '같은 날짜 휴가를 동시에 올려도 연차 행 잠금으로 잔여 연차와 날짜 중복을 한 건씩 검사',
      role: '결재를 올리는 상신과 결재함 조회 서버를 맡았습니다. 동시에 올린 휴가가 중복 접수되는 문제는 근태 담당 팀원과 함께 연차 행 잠금으로 풀었습니다. 전자결재 화면과 임시저장·첨부 기능은 팀원이 구현했습니다.',
      work: [
        '결재를 올리는 화면에 결재자 목록, 지점, 남은 연차(진행 중인 휴가를 뺀 값)를 함께 보냅니다.',
        '휴가(연차·오전/오후 반차)와 장비 신청을 나눠 처리하고, 남은 연차와 겹치는 날짜를 확인한 뒤 결재선을 만듭니다.',
        '결재함은 내가 올린 문서, 내 차례가 온 문서, 이미 처리한 문서를 내 순번 대기·진행·완료·반려 탭으로 나눠 보여 줍니다.',
      ],
      troubleshooting: {
        problem: '상신 기능을 합친 뒤 팀원이 같은 날짜 휴가 4건을 동시에 요청해 보니 모두 접수됐습니다.',
        cause: '최종 승인은 연차 행을 잠그지만 상신할 때는 잠그지 않았습니다. 여러 요청이 아직 저장되지 않은 상태의 연차와 날짜를 함께 보고 모두 검사를 통과했습니다.',
        solution: [
          '근태 담당 팀원에게 연차 행을 잠그는 메서드(lockLeaveForSubmit)를 요청해, 상신 검사 직전에 호출했습니다.',
          '상신끼리는 물론 상신과 최종 승인도 같은 연차 행을 잠그므로 차례로 처리됩니다.',
          '잠근 뒤 남은 연차와 겹치는 날짜를 다시 검사하고, 문서를 저장할 때까지 잠금을 풀지 않습니다.',
        ],
        result: '같은 날짜로 동시에 상신해도 한 건만 저장되고, 남은 연차를 넘는 상신은 거절됩니다. 최종 승인과 상신이 겹치면 뒤에 온 쪽이 기다렸다가 다시 검사합니다.',
      },
    },
    {
      title: '결재 승인과 후속 업무 연동',
      screen: { src: detail, alt: '전자결재 문서 상세와 결재 이력', caption: '문서 상세 · 결재 이력' },
      outcome: '같은 문서에 승인·반려가 겹쳐도 5초 넘게 기다리지 않고 처리 중이라는 안내를 받게 함',
      role: '결재선 단계별 승인·반려와 최종 승인 뒤의 연동을 맡았습니다. 최종 승인되면 팀원이 만든 연차·일정·장비 티켓·알림 서비스를 호출하고, 결재자가 비활성 계정이 되면 그 결재자 차례에 있던 문서를 자동으로 반려합니다. 전자결재 화면과 임시저장·첨부 기능은 팀원이 구현했습니다.',
      work: [
        '내 결재 차례인지, 앞 단계가 모두 승인됐는지 확인한 뒤 결재 결과와 이력을 함께 저장합니다.',
        '최종 승인과 뒤따르는 일(휴가는 연차 차감·일정 등록, 장비는 지급 티켓 생성, 알림 발송)을 한 트랜잭션으로 묶었습니다.',
        '결재자가 비활성 계정이 되면 기다리던 문서를 자동으로 반려하고 기안자에게 알림을 보냅니다.',
        '팀 규칙에 맞춰 결재 쿼리마다 company_id 조건을 넣어 회사끼리 데이터가 섞이지 않게 했습니다.',
      ],
      troubleshooting: {
        problem: '같은 문서에 승인과 반려가 동시에 들어오면 뒤 요청이 끝없이 기다릴 수 있었습니다. 상신과 최종 승인이 문서와 연차를 서로 다른 순서로 잠그면 데드락이 생길 위험도 설계 단계에서 찾았습니다.',
        cause: '문서를 잠그는 쿼리에 대기 시간 제한이 없었고, 잠금에 실패했을 때 돌려줄 응답도 정해 두지 않았습니다.',
        solution: [
          '상신은 연차 행만, 최종 승인은 문서 행 다음에 연차 행을 잠그도록 순서를 맞춰 데드락이 생기지 않게 했습니다.',
          '문서를 잠그는 쿼리(FOR UPDATE ... WAIT 5)는 최대 5초만 기다립니다.',
          'Oracle 잠금 오류(ORA-00054·ORA-30006)는 409로 바꿔 다른 요청이 처리 중이라고 안내합니다.',
        ],
        result: '앞 요청이 오래 걸려도 5초가 지나면 기다림을 끝내고, 다른 요청이 처리 중이라고 안내합니다.',
      },
    },
    {
      title: '실시간 채팅 서버',
      screen: { src: chat, alt: '실시간 채팅 방 목록과 그룹 대화 화면', caption: '실시간 채팅 (예시 데이터)' },
      outcome: '한 사람의 연결이 느려도 채팅방 전체가 멈추지 않고, 같은 메시지가 두 번 퍼지지 않게 함',
      role: '사내 채팅의 WebSocket 서버와 REST API를 맡았습니다. 채팅 화면은 팀원이 만들었고, 저는 그 전에 쓸 임시 화면만 맡았습니다.',
      work: [
        '1:1 대화는 기존 방이 있으면 다시 쓰고, 그룹 방과 참여자 목록도 지원합니다. 모든 채팅 쿼리에 company_id 조건을 넣었습니다.',
        '텍스트는 WebSocket으로, 10MB 이하 JPG·PNG 이미지는 별도 HTTP API로 받습니다.',
        '이전 대화를 나눠 불러오고, 다시 접속하면 놓친 메시지를 채웁니다. 1:1에서는 상대가 읽은 위치도 맞춥니다.',
        '안 읽은 메시지 수가 바뀌면 별도 채널(/chat/updates)로 바로 알립니다.',
      ],
      troubleshooting: {
        problem: '팀원이 PR 리뷰에서 한 사람의 느린 연결이 방 전체 전송을 늦추는 문제를 재현해 알려 줬습니다. 같은 메시지를 다시 보내면 방 전체에 또 퍼지는 문제도 있었습니다. 처음 고친 코드에서는 새 문제가 나왔습니다. 누가 나가는 순간에 보낸 메시지를 일부 참여자가 받지 못할 때가 있었습니다.',
        cause: '접속자 목록을 잠근 채 한 명씩 차례로 보냈고, 새 메시지와 다시 보낸 메시지를 구분하지 않았습니다. 처음 고친 코드에서는 나가는 연결에서 난 오류가 전체 전송을 끊었습니다.',
        solution: [
          '접속자 목록을 잠그지 않아도 되는 구조로 바꾸고, 사람마다 전송 대기열(제한 5초, 최대 64건)을 두었습니다.',
          'DB에 저장된 뒤에만 방에 보냅니다. 같은 키(clientMessageKey)로 다시 온 메시지는 보낸 사람에게만 답합니다.',
          '나가는 중인 연결에서 난 오류는 그 연결에서만 처리해, 다른 사람에게 보내는 일이 멈추지 않게 했습니다.',
          '메시지를 받을 때 회사의 이용 기간과 방 참여 권한을 확인하고, 방에 보낼 때 참여 권한을 한 번 더 확인합니다.',
        ],
        result: '한 사람의 연결이 느리거나 도중에 끊겨도 나머지 참여자는 메시지를 받고, 같은 메시지가 방에 두 번 퍼지지 않습니다.',
      },
    },
  ],
  aiUsage: {
    title: '결재 흐름과 채팅 저장은 직접 쓰고, 조회와 테스트는 주로 AI에 맡겼습니다',
    intro: '전자결재와 채팅 서버를 맡았습니다. 결재 규칙과 처리 흐름, 채팅방 입장 검사와 메시지 저장은 제가 썼습니다. 결재함 조회, 채팅방 전체 전송의 첫 코드, 접속자 목록과 테스트 대부분은 AI가 썼습니다. 제가 쓴 코드도 AI에 검토를 맡겼습니다. 도구는 주로 Claude Code와 Codex를 썼습니다.',
    table: {
      columns: ['기능', '제가 한 일', 'AI가 한 일'],
      rows: [
        ['프로젝트 공통 설정', '구성 방향 결정, 설정 XML 수정', '파일 선별, 충돌 수정, 리뷰'],
        ['결재 상신·조회', '상신 검증, 상신 처리 흐름', '결재함 조회 SQL·DTO·서비스, 테스트'],
        ['결재 승인·반려', '승인·반려 흐름, 휴가 연동', '장비 최종 승인 분기, 상태값 enum 적용, 잠금 대기 제한, 테스트'],
        ['반려 문서 재기안', '재기안 로직, 테스트', '없음 (코드 리뷰만)'],
        ['채팅 첫 버전', '방 입장 검사, 보낸 사람 확인, 메시지 저장', '방 전체 전송, 접속자 목록, 메시지 형식(JSON), 임시 화면 일부'],
        ['채팅 확장', '1:1·그룹 방, 이미지 전송, 이전 대화와 읽음 처리, 전송 대기열(AI 도움)', '일부 서버 코드, 자동 테스트 작성 보조'],
      ],
      note: '직접 쓴 코드와 AI가 쓴 코드의 비율은 전자결재 55:45, 채팅 65:35 정도입니다. AI가 쓴 코드는 대부분 제가 읽고 검토했습니다.',
    },
    practices: [
      {
        title: '직접 쓴 코드를 AI에게 검토받았습니다.',
        body: '첫 채팅 서버를 AI에 검토받으니, 화면이 보낸 값을 그대로 믿는 문제와 외래키 위반이 나왔습니다. 완성한 코드는 보낸 사람을 화면이 아니라 로그인 정보에서 가져옵니다.',
      },
      {
        title: '손으로 확인하기 어려운 상황은 AI로 테스트했습니다.',
        body: '같은 날짜 휴가를 동시에 올리는 상황과 승인 도중 실패하는 상황을 Codex로 테스트했습니다. 휴가는 한 건만 저장되고, 승인이 실패하면 연차와 일정까지 모두 되돌아갔습니다. 연차 행 잠금은 제가 요청해 근태 담당 팀원이 만들었습니다.',
      },
      {
        title: 'AI를 쓴 범위를 PR마다 남겼습니다.',
        body: '팀 규칙에 따라 병합한 PR에 모두 적었습니다. 첫 채팅 PR에는 AI가 작성한 메서드와 AI가 검토만 한 코드를 나눠 적었습니다.',
      },
    ],
    cases: [
      {
        title: 'AI 리뷰는 통과했지만 두 번 올라가던 재기안',
        steps: [
          { label: '제가 쓴 코드', text: '반려 문서를 다시 올리는 기능과 테스트를 직접 작성했습니다.' },
          { label: 'AI 리뷰', text: 'Codex 리뷰에서는 뚜렷한 결함이 없다는 결과가 나왔습니다.' },
          { label: '발견', text: '팀원 리뷰에서 같은 반려 문서를 여러 번 재기안할 수 있다는 지적을 받았습니다.' },
          { label: '수정', text: '원본 문서를 잠근 상태에서 이미 재기안한 문서가 있는지 확인해 거절하도록 하고, 이 상황을 테스트로 추가했습니다.' },
          { label: '결과', text: '같은 요청이 동시에 여러 번 와도 1건만 저장됩니다.' },
        ],
      },
    ],
    lesson: '채팅 서버의 입장 검사와 메시지 저장은 직접 코딩해 보기로 했습니다. STOMP, `WebSocketHandler`, `@ServerEndpoint` 중 무엇을 쓸지부터 고민했고, 공부했던 `@ServerEndpoint`로 정했습니다. 시간은 더 걸렸지만, 배운 내용을 다시 찾아보며 하나씩 완성하는 재미가 있었습니다. AI를 쓰면 훨씬 빠르다는 것도 분명히 느꼈습니다. 그래도 직접 구현해 본 경험은 AI가 쓴 코드를 검토할 때 기준이 되고 있습니다.',
  },
  reflection: {
    title: '자동 설정 없이 직접 세우고 팀과 맞춘 18일',
    body: [
      '백엔드 리드를 맡아 6명이 함께 개발할 수 있도록 공통 설정과 매퍼 구조를 정리했습니다. 이전 프로젝트에서는 프레임워크가 알아서 해 주던 설정과 쿼리를 XML과 MyBatis로 하나씩 맞추려니 처음에는 손이 많이 갔습니다. 덕분에 당연하게 쓰던 자동 설정이 어떤 순서로 움직이는지 훨씬 또렷하게 이해했습니다.',
      '전자결재에서는 같은 휴가가 동시에 들어오면 중복으로 올라가는 문제를 겪었습니다. 팀원이 요청을 동시에 보내 보고 찾아 준 문제였고, 코드만 읽어서는 이런 경합을 놓치기 쉽다는 것을 배웠습니다. 채팅에서도 한 사람의 느린 연결이 방 전체를 늦출 수 있다는 것을 팀원 리뷰로 알고 고쳤습니다.',
      '최종 승인 뒤에 이어지는 여러 작업을 한 흐름에 묶어 두어, 하나가 다른 작업에 영향을 줄 수 있는 점이 아쉽습니다. 다음에는 일정이 빠듯하더라도 이런 작업은 처음부터 나눠 두고 싶습니다.',
    ],
  },
};

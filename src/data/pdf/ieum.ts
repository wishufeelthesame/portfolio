import type { PdfProject } from '../../types/pdf';
import logo from '../../assets/projects/ieum/logo-mark.svg';
import landing from '../../assets/projects/ieum/landing.png';
import write from '../../assets/projects/ieum/12_approval_write.png';
import detail from '../../assets/projects/ieum/11b_approval_detail.png';
import chat from '../../assets/projects/ieum/33_chat_room.png';

// 초안(코디네이터 시드). 문안 담당 워커가 산문 필드를 다듬는다. 사실 근거: docs/pdf-redesign/brief.md
export const ieumPdf: PdfProject = {
  slug: 'ieum',
  title: '이음 (IEUM)',
  badge: '약 3주 · 쌍용교육센터 팀 프로젝트 · 백엔드 리드',
  logo,
  brandColor: '#2563EB',
  summary: '사내 그룹웨어와 IT Service Hub를 합친 멀티테넌트 B2B 운영 플랫폼',
  intro: '여러 업체에 그룹웨어를 제공하고 무료 체험·구독·이용 인원을 관리하는 멀티테넌트 Spring MVC 웹 프로젝트입니다. 직원은 휴가·장비 지급을 신청하고 결재자는 승인·반려하며 IT 담당자는 요청을 처리합니다. 직원끼리는 사내 채팅으로 대화합니다.',
  heroShot: { src: landing, alt: '이음 서비스 소개 페이지', caption: '서비스 소개 페이지 (팀 공통 화면)' },
  env: {
    period: '2026.10.26 ~ 2026.11.12',
    team: '6명 — 프론트엔드 2, 백엔드 3, 본인 백엔드 리드',
    platform: 'Windows 11, macOS',
    tools: 'STS4, IntelliJ IDEA, SQL Developer, Claude Code, Codex, Orca, OpenCode, Antigravity',
    languages: 'Java 11, SQL, JSP/JSTL, JavaScript',
    tech: 'Spring MVC (Spring Framework 5.3.39), Spring Security 5.8.16, MyBatis 3.5.19, Oracle XE 21c, HikariCP 7.1.0, JSR-356 WebSocket, Maven, Tomcat 9, JUnit 5',
  },
  data: {
    caption: '전체 Oracle 60개 테이블(10개 업무 영역, 팀 전체 스키마) 중 전자결재·휴가와 채팅 영역을 추렸습니다.',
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
      '팀 규칙에 따라 모든 업체 자료 테이블에 company_id를 두고 사번 고유 제약을 (company_id, 사번)으로 묶어 업체 데이터를 격리했습니다.',
      '상신은 연차 주기 행만, 최종 승인은 문서 행 다음에 연차 행을 잠그도록 근태 담당 팀원과 맞춰 두 행을 반대 순서로 잠그는 경로가 생기지 않게 했습니다.',
    ],
  },
  features: [
    {
      title: '전자결재 상신과 결재함',
      screen: { src: write, alt: '휴가 신청서 기안 작성 화면과 남은 연차', caption: '휴가 신청서 기안' },
      outcome: '같은 날짜 휴가 4건 동시 상신 결함을 연차 행 직렬화 잠금으로 막아 잔여 연차와 날짜 중복 검사가 한 번에 하나씩만 실행',
      role: '전자결재의 기안 옵션 조회, 휴가·장비 지급 상신, 결재함 조회 서버 로직을 담당했습니다. 팀원 검증에서 드러난 동시 상신 경합을 막기 위해 근태 담당 팀원과 연차 행 잠금 연동을 설계·적용했습니다. 전자결재 화면과 임시저장·첨부 기능은 팀원이 구현했습니다.',
      work: [
        '기안 옵션 조회에서 활성 결재자, 업체 지점, 남은 연차(잔여 연차에서 진행 중 휴가 차감)를 함께 계산해 화면에 전달했습니다.',
        '휴가(연차·오전/오후 반차)와 장비 지급 상신을 분기 처리하고 사원별 잔여 연차와 휴가 날짜 겹침을 검증한 뒤 결재선을 생성했습니다.',
        '결재함 조회에서 기안했거나 결재선에 포함된 문서를 내 순번 대기·진행·완료·반려 탭으로 나눠 돌려주도록 구현했습니다.',
      ],
      troubleshooting: {
        problem: '상신 기능 병합 후 팀원 검증에서 같은 날짜 휴가 4건을 동시에 요청하자 모두 상신되는 결함이 발견됐습니다. 같은 시점의 잔여 연차와 날짜 겹침을 여러 요청이 함께 조회해 같은 날짜 휴가 문서가 중복 상신될 수 있었습니다.',
        cause: '최종 승인은 연차 부여 행을 잠그지만 상신 검사는 잠금 없이 잔여 연차, 진행 중 일수, 날짜 겹침만 조회하는 구조가 원인이었습니다. 두 요청이 커밋되기 전에 검사를 마치면 중복 상신이 그대로 통과했습니다.',
        solution: [
          '근태 담당 팀원에게 사원의 연차 부여 행을 잠그는 공개 메서드(lockLeaveForSubmit)를 요청해 상신 검사 직전에 호출하도록 연동했습니다.',
          '상신끼리뿐 아니라 상신과 최종 승인이 같은 연차 행을 두고 한 줄로 서도록 트랜잭션을 직렬화했습니다.',
          '잠금을 획득한 뒤 최신 잔여 연차와 승인·대기 휴가 날짜 겹침을 다시 검사하고 문서 저장이 끝날 때까지 잠금을 유지했습니다.',
        ],
        result: '로컬 Oracle 통합 테스트에서 같은 날짜 동시 상신, 연차 초과 상신, 최종 승인과 상신 사이의 대기·재검사가 정상 동작함을 확인했습니다.',
      },
    },
    {
      title: '결재 승인과 후속 업무 연동',
      screen: { src: detail, alt: '전자결재 문서 상세와 결재 이력', caption: '문서 상세 · 결재 이력' },
      outcome: '동시 승인·반려 요청의 잠금 대기를 5초로 제한하고 초과하면 409로 안내',
      role: '결재선 단계별 승인·반려, 최종 승인 시 팀원이 구현한 연차·일정·장비 티켓·알림 서비스를 호출하는 결재 쪽 연동, 결재자 비활성화 시 자동 반려를 담당하고, 결재 SQL에 company_id 격리와 행 잠금 대기 제한을 적용했습니다. 전자결재 화면과 임시저장·첨부 기능은 팀원이 구현했습니다.',
      work: [
        '승인·반려 시 현재 결재 순번 대기 상태와 이전 단계 승인 완료 여부를 검증한 뒤 단계 상태와 결재 이력을 함께 기록했습니다.',
        '최종 승인 시 휴가는 연차 차감·일정 등록, 장비는 지급 티켓 생성과 알림 발송까지 팀원 서비스 호출을 한 트랜잭션으로 묶었습니다.',
        '결재 대상자가 비활성 계정이 되면 대기 문서를 잠가 자동 반려하고 기안자에게 반려 알림을 보내도록 결재 쪽 처리를 구현했습니다.',
        '팀 규칙에 맞춰 결재 매퍼의 모든 조회·갱신·잠금 쿼리에 company_id 조건을 넣어 업체 데이터 혼입을 막았습니다.',
      ],
      troubleshooting: {
        problem: '같은 결재 문서에 승인·반려가 동시에 들어오면 뒤 요청이 앞 트랜잭션이 끝날 때까지 끝없이 기다릴 수 있었습니다. 상신과 최종 승인이 문서 행과 연차 행을 서로 다른 순서로 잠그면 교착 상태가 생길 위험도 설계 단계에서 확인됐습니다.',
        cause: '결재 문서 잠금 쿼리에 대기 시간 제한이 없었습니다. 잠금 경합 시 빠르게 실패하고 충돌 응답을 돌려주는 예외 변환 규칙도 빠져 있었습니다.',
        solution: [
          '상신은 연차 행만, 최종 승인은 문서 행 다음에 연차 행을 잠그도록 맞춰 두 행을 반대 순서로 잠그는 교차 잠금(데드락) 경로가 생기지 않게 했습니다.',
          '결재 문서 잠금 쿼리에 FOR UPDATE ... WAIT 5를 적용해 행 잠금 대기 시간을 최대 5초로 제한했습니다.',
          'Oracle 잠금 오류(ORA-00054·ORA-30006)가 발생하면 409 Conflict로 변환해 다른 요청이 처리 중임을 안내했습니다.',
        ],
        result: '로컬 Oracle에서 문서 잠금 대기가 5.07초 뒤 시간 초과로 끊기는 것을 확인했고, 잠금 오류를 409로 바꾸는 동작은 단위 테스트로 확인했습니다.',
      },
    },
    {
      title: '실시간 채팅 서버',
      screen: { src: chat, alt: '실시간 채팅 방 목록과 그룹 대화 화면', caption: '실시간 채팅' },
      outcome: '세션별 비동기 대기열과 메시지 멱등 키로 느린 연결의 방 전체 지연 위험과 중복 전송을 제거',
      role: '사내 실시간 채팅의 WebSocket 서버와 REST API를 맡아 구현했습니다. 채팅 화면은 팀원이 만들었고 본인은 화면이 나오기 전 임시 화면만 맡았습니다.',
      work: [
        '1:1 기존 방 재사용, 그룹 방 생성, 참여자 목록 조회를 구현하고 모든 채팅 쿼리에 company_id 격리를 적용했습니다.',
        'WebSocket으로 텍스트 메시지를 전송하고 별도 HTTP API로 10MB 이하 JPG·PNG 이미지를 업로드·저장했습니다.',
        '기준 메시지 ID로 이전 대화 페이징과 재접속 시 누락 구간 복구, 1:1 상대방 읽음 위치 동기화 API를 구현했습니다.',
        '별도 갱신 채널(/chat/updates)로 참여자에게 안 읽은 수 변경 이벤트를 푸시하고 방별·전체 안 읽은 수 조회 API를 구현했습니다.',
      ],
      troubleshooting: {
        problem: '채팅 PR 리뷰에서 팀원이 세션 집합 락 안의 동기 전송 때문에 느린 연결 하나가 방 전체 전송을 지연시키는 문제를 재현해 알려 줬습니다. 같은 키 재전송이 방 전체에 다시 전파되는 문제도 지적받았습니다. 1차 수정 뒤 재검토에서는 종료 중 세션 예외로 전달이 누락되는 문제가 추가로 발견됐습니다.',
        cause: '동기화된 세션 집합 락을 잡은 채 블로킹 I/O를 실행했고 메시지 저장 결과를 구분하지 않고 전체에 전파한 것이 원인이었습니다. 종료 중인 세션에서 발생한 예외를 세션 단위로 격리하지 못해 전파 루프가 끊길 수 있었습니다.',
        solution: [
          '동시성 세션 집합으로 교체하고 세션별 비동기 Outbox(전송 제한 5초, 대기열 상한 64)를 두어 느린 연결을 격리했습니다.',
          'DB 커밋 후에만 전송하되 clientMessageKey 저장 결과로 중복 재전송을 걸러 기존 메시지는 보낸 사람에게만 단건 응답했습니다.',
          '종료 중 세션에서 발생하는 상태 예외는 해당 세션에서만 처리해 다른 수신자 전송이 중단되지 않도록 격리했습니다.',
          '전송 시 업체 이용 만료 여부와 방 참여 권한을, 브로드캐스트 시 방 참여 권한을 다시 확인해 만료·비인가 접근을 차단했습니다.',
        ],
        result: '느린 연결이 다른 수신자를 막지 않고 중복 전파와 종료 중 누락을 막는 구조를 채팅 권한·전송 단위 테스트로 검증했습니다.',
      },
    },
  ],
  extraCases: [
    {
      title: '반려 문서를 여러 번 재기안할 수 있던 결함',
      problem: '전자결재 재기안 PR 리뷰에서 팀원이 같은 반려 문서를 여러 번 재기안할 수 있는 결함을 지적했습니다. 중복 재기안이 허용되면 같은 휴가나 장비 요청이 여러 결재 문서로 복제될 수 있었습니다.',
      cause: '결재함의 재기안 가능 여부 판정이 기안자 본인인지만 확인하고 해당 반려 문서에서 이미 파생된 재기안 문서가 존재하는지는 검사하지 않았습니다.',
      solution: [
        '재기안 요청 시 먼저 원본 반려 문서 행을 잠가 동시 재기안 요청을 직렬화했습니다.',
        '원본 문서 번호(originalDocumentId)로 이미 재기안된 문서가 있는지 조회해 중복 요청이면 409 Conflict로 차단했습니다.',
      ],
      result: '중복 재기안 차단 테스트를 추가하고 팀원 재검증을 거쳐 승인을 받았습니다.',
    },
  ],
  aiUsage: {
    title: '결재 흐름과 채팅 저장은 제가, 결재함 조회와 테스트 대부분은 AI가 작성했습니다',
    intro: '이음에서는 전자결재와 채팅 서버를 맡았습니다. 결재 규칙과 처리 흐름, 채팅의 입장 검사와 메시지 저장은 제가 작성했습니다. 결재함 조회, 채팅방 전체 전송의 첫 코드, 접속자 목록과 테스트 대부분은 AI가 작성했고, 제가 쓴 코드의 검토도 AI에 맡겼습니다. 도구는 Claude Code와 Codex를 주로 쓰고 Orca, OpenCode, Antigravity도 함께 썼습니다.',
    table: {
      columns: ['기능', '제가 작성한 코드', 'AI가 작성한 코드'],
      rows: [
        ['결재 상신·조회', '상신 검증, 상신 처리 흐름', '결재함 조회 SQL·DTO·서비스, 테스트'],
        ['결재 승인·반려', '승인·반려 흐름, 휴가 연동', '장비 최종 승인 분기, 상태값 enum 적용, 잠금 대기 제한, 테스트'],
        ['반려 문서 재기안', '재기안 로직, 테스트', '없음 (코드 리뷰만)'],
        ['채팅 첫 버전', '방 입장 검사, 보낸 사람 확인, 메시지 저장', '방 전체 전송, 접속자 목록, 메시지 형식(JSON), 임시 화면 일부'],
        ['채팅 확장', '1:1·그룹 방, 이미지 전송, 이전 대화와 읽음 처리, 전송 대기열(AI 도움)', '일부 서버 코드, 자동 테스트 작성 보조'],
      ],
      note: '직접 작성과 AI 작성의 비율은 전자결재 55:45, 채팅 65:35입니다. 프로젝트를 마치며 제가 적어 제출한 값이고, AI가 작성한 코드는 90%를 검토하고 이해했다고 적었습니다.',
    },
    practices: [
      {
        title: '직접 쓴 코드를 AI에게 검토받았습니다.',
        body: '첫 채팅 서버에서 AI는 화면이 보낸 값을 그대로 믿는 문제와 외래키 위반을 지적했습니다. 완성한 코드는 보낸 사람을 화면이 아니라 로그인 정보에서 가져옵니다.',
      },
      {
        title: '손으로 확인하기 어려운 상황을 AI로 검증했습니다.',
        body: '같은 날짜 휴가를 동시에 올리는 상황과 승인 중 실패하는 상황을 Codex로 테스트했습니다. 실제 Oracle에서 통합 테스트를 돌려, 같은 날짜 휴가는 한 건만 저장되고 승인이 실패하면 연차와 일정까지 모두 되돌아가는 것을 확인했습니다. 휴가 동시 상신을 막는 연차 행 잠금은 제가 요청해 근태 담당 팀원이 만들었습니다.',
      },
      {
        title: 'AI를 쓴 범위를 PR마다 남겼습니다.',
        body: '팀 규칙에 따라 병합한 PR에 모두 적었습니다. 첫 채팅 PR에는 AI가 작성한 메서드와 AI가 검토만 한 코드를 나눠 적었습니다.',
      },
    ],
    cases: [
      {
        title: '한 사람의 느린 연결이 채팅방 전체를 멈추는 코드',
        steps: [
          { label: 'AI가 쓴 코드', text: '채팅방 전체에 메시지를 보내는 부분을 AI가 작성했습니다. 접속자 목록을 잠근 채 한 명씩 차례로 보내는 구조였습니다.' },
          { label: '발견', text: '팀원 리뷰에서 메시지를 읽지 않는 연결 하나가 방 전체를 20초 동안 멈추는 것이 재현됐습니다.' },
          { label: '수정', text: 'AI의 도움을 받아 제가 고쳤습니다. 사람마다 전송 대기열을 따로 두고, 실제 전송은 잠금 밖에서 하도록 바꿨습니다. 재검토에서 나온 전송 누락도 고쳤습니다.' },
          { label: '결과', text: '상대가 나가는 순간에 메시지를 반복해 보내도 남은 참여자가 모두 받는 것을 확인했습니다. 텍스트와 이미지 모두 확인했고, 팀원이 따로 한 시험에서도 결과가 같았습니다.' },
        ],
      },
      {
        title: 'AI 리뷰는 통과했지만 두 번 올라가던 재기안',
        steps: [
          { label: '제가 쓴 코드', text: '반려 문서를 다시 올리는 기능과 테스트를 직접 작성했습니다.' },
          { label: 'AI 리뷰', text: 'Codex 리뷰에서는 뚜렷한 결함이 없다는 결과가 나왔습니다.' },
          { label: '발견', text: '팀원 리뷰에서 같은 반려 문서를 여러 번 재기안할 수 있다는 지적을 받았습니다.' },
          { label: '수정', text: '원본 문서를 잠근 뒤 이미 재기안한 문서가 있으면 거절하도록 하고, 이 상황을 테스트로 추가했습니다.' },
          { label: '결과', text: '팀원이 같은 요청 5건을 동시에 보내 1건만 저장되는 것을 확인했습니다.' },
        ],
      },
    ],
    lesson: '캡스톤 최종 발표 준비와 겹쳐 Codex와 Claude Code의 토큰이 빠듯하던 시기라, 이 기회에 채팅 서버의 입장 검사와 메시지 저장은 직접 코딩해 보기로 했습니다. STOMP, `WebSocketHandler`, `@ServerEndpoint` 중 무엇을 쓸지부터 고민했고, 공부했던 `@ServerEndpoint`로 정했습니다. AI로 빠르게 진행하는 팀원들보다 시간은 오래 걸렸지만, 배운 내용을 다시 찾아보고 구글링도 해 가며 하나씩 완성하는 재미가 있었습니다. 한편으로는 AI를 활용한 개발이 이제 압도적으로 효율적이라는 것도 분명히 느꼈습니다. 그래도 직접 구현해 본 경험은 AI가 쓴 코드를 검토할 때 기준이 되고 있습니다.',
  },
  reflection: {
    title: '자동 설정 없이 직접 세우고 팀과 맞춘 3주',
    body: [
      '백엔드 리드를 맡아 6명이 약 3주 동안 동시에 개발할 수 있도록 프로젝트 공통 설정과 매퍼 구조를 정리했습니다. 이전 프로젝트에서는 프레임워크가 자동으로 처리해 주던 설정과 쿼리를 XML과 MyBatis로 하나씩 직접 맞추려니 처음에는 손이 많이 갔습니다. 그 과정을 거치며 평소 당연하게 쓰던 자동 설정의 흐름을 훨씬 또렷하게 이해했습니다.',
      '전자결재에서는 요청이 겹칠 때 중복 상신이나 중복 승인이 생길 수 있는 동시성 문제를 겪었습니다. 잠금 순서를 맞추고 테스트로 직접 확인해 보니 코드만 읽어서는 놓치기 쉬운 경합을 미리 잡을 수 있었습니다. 실시간 채팅에서는 최종 화면은 팀원이 맡고 저는 서버 구현에 집중하면서 느린 접속 한 명이 방 전체 전송을 늦출 수 있던 구조를 고쳤습니다.',
      '3주라는 짧은 일정에 맞추다 보니 서버 한 대를 기준으로 설계해 서버를 늘릴 때의 확장까지는 챙기지 못했습니다. 최종 승인 뒤에 실행되는 여러 후속 작업이 한 흐름에 묶여 있어 서로 영향을 줄 수 있는 점도 아쉽습니다. 다음에는 일정이 빠듯하더라도 다중 서버 확장과 작업 분리를 염두에 두고 구조를 잡아 보고 싶습니다.',
    ],
  },
};

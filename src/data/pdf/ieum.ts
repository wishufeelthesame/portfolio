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
  badge: '약 3주 · 국비 팀 프로젝트 · Spring MVC 프로젝트',
  logo,
  brandColor: '#2563EB',
  summary: '사내 그룹웨어와 IT Service Hub를 합친 B2B 운영 플랫폼',
  intro: '여러 업체에 그룹웨어를 제공하고 무료 체험·구독·이용 인원을 관리하는 Spring MVC 웹 프로젝트입니다. 직원은 휴가·장비 지급을 신청하고, 결재자는 승인·반려하며, IT 담당자는 요청을 처리합니다. 직원끼리는 사내 채팅으로 대화합니다.',
  heroShot: { src: landing, alt: '이음 서비스 소개 페이지', caption: '서비스 소개 페이지' },
  env: {
    period: '2026.10.26 ~ 2026.11.12',
    team: '6명 (본인: 백엔드 리드)',
    platform: '확인 필요',
    tools: '확인 필요',
    languages: 'Java 11, SQL, JSP/JSTL, JavaScript',
    tech: 'Spring MVC (Spring Framework 5.3.39), Spring Security 5.8.16, MyBatis 3.5.19, Oracle XE 21c, HikariCP 7.1.0, JSR-356 WebSocket, Maven, Tomcat 9, JUnit 5',
  },
  data: {
    caption: '전체 Oracle 60개 테이블(10개 업무 영역) 중 본인이 맡은 전자결재·휴가와 채팅 영역만 추렸습니다. 화살표는 참조 대상에서 외래키를 가진 테이블을 가리킵니다. 1:1은 최대 한 건을 뜻합니다.',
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
        { id: "LEAVE_CYCLE", label: "연차 부여 주기", mine: true, position: [702, 167],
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
      '모든 업체 자료 테이블에 company_id를 두고 사번 고유 제약은 (company_id, 사번)으로 설정해 업체 간 데이터를 격리했습니다.',
      '상신은 연차 주기 행을 잠그고 최종 승인은 문서 행 → 연차 행 순서로 잠가 트랜잭션 간 잠금 순서를 통일했습니다.',
    ],
  },
  features: [
    {
      title: '전자결재 상신과 결재함',
      screen: { src: write, alt: '휴가 신청서 기안 작성 화면과 남은 연차', caption: '휴가 신청서 기안' },
      role: '전자결재의 기안 옵션 조회, 휴가·장비 지급 상신, 임시저장, 탭별 결재함 조회, 재기안 중복 차단까지 상신·조회 서버 로직을 전담했습니다. 상신과 최종 승인이 겹쳐도 연차 계산과 날짜 중복 검사가 흔들리지 않도록 행 잠금 직렬화까지 연동했습니다.',
      work: [
        'ApprovalService.getFormOptions에서 활성 결재자, 업체 지점, 남은 연차(잔여 연차에서 진행 중 휴가 차감)를 함께 조회해 기안 화면에 전달했습니다.',
        'submit에서 휴가(연차·오전/오후 반차)와 장비 지급 상신을 분기 처리하고 임시저장(saveDraft·deleteDraft)과 문서당 최대 5개 첨부 연결을 구현했습니다.',
        'box 조회에서 내가 기안했거나 결재선에 포함된 문서를 내 순번 대기(WAIT)·진행(PROGRESS)·완료(DONE)·반려(REJECTED)·임시저장(DRAFT) 탭으로 분류했습니다.',
        '반려 문서를 재기안할 때 원본 문서를 잠근 뒤 originalDocumentId 중복 여부를 검사해 이미 재기안된 문서의 중복 상신을 409 Conflict로 차단했습니다.',
      ],
      troubleshooting: {
        problem: '같은 사원의 휴가 상신과 기존 휴가 승인이 동시에 처리되면 같은 시점의 연차 잔여량을 읽어 연차가 이중 차감될 수 있었습니다. 날짜가 겹치는 휴가 두 건이 중복 검사를 동시에 통과할 위험도 있었습니다.',
        cause: '상신 트랜잭션과 최종 승인 트랜잭션이 근태 연차 주기 행을 같은 기준으로 잠그지 않고 각자 잔여량과 날짜 중복을 조회한 것이 원인이었습니다. 두 트랜잭션이 서로의 변경이 커밋되기 전에 검사를 마치면 정합성이 깨졌습니다.',
        solution: [
          'submitLeave에서 잔여 연차와 중복 날짜를 조회하기 직전에 AttendanceService.lockLeaveForSubmit(companyId, employeeId)을 호출했습니다.',
          '상신과 최종 승인이 동일한 사원의 연차 주기 행(LEAVE_CYCLE)을 잠그도록 맞춰 두 트랜잭션을 직렬화했습니다.',
          '잠금을 잡은 상태에서 잔여 연차, 진행 중 신청 합계, 기승인·대기 휴가 날짜 겹침(overlaps)을 차례로 검증한 뒤 문서를 저장했습니다.',
        ],
        result: '같은 사원의 휴가 상신과 승인이 동시에 들어와도 연차 잔여량 계산과 날짜 중복 검사가 한 번에 하나씩 실행됩니다. 연차 이중 차감과 일정 겹침 통과 가능성을 차단했습니다.',
      },
    },
    {
      title: '결재 승인과 후속 업무 연동',
      screen: { src: detail, alt: '전자결재 문서 상세와 결재 이력', caption: '문서 상세 · 결재 이력' },
      role: '결재선 단계별 승인·반려, 최종 승인 직후의 연차·일정·장비 티켓·알림 연동, 비활성 계정 자동 반려 로직을 전담했습니다. 멀티테넌트 company_id 격리와 Oracle 행 잠금 경합 제어 및 통합 테스트 검증까지 구현했습니다.',
      work: [
        'approve·reject에서 requireCurrentApprover로 현재 결재 순번(WAITING)과 이전 단계 승인(APPROVED)을 확인한 뒤 단계 상태와 결재 이력을 기록했습니다.',
        '최종 승인 시 휴가는 연차 차감(useLeave)·일정 등록(addLeaveEvents), 장비는 지급 티켓 생성(createEquipmentTicket)과 알림 발송을 한 트랜잭션에 묶었습니다.',
        '결재자가 비활성화되면 rejectWaitingForRetired가 대기 문서를 잠가 자동 반려 처리하고 기안자에게 반려 알림(notifyApprovalRejected)을 보냅니다.',
        'ApprovalMapper.xml의 모든 조회·갱신·잠금 쿼리에 company_id = #{companyId} 조건을 명시해 업체 간 결재 데이터 혼입을 막았습니다.',
      ],
      troubleshooting: {
        problem: '같은 결재 문서에 승인·반려 요청이 동시에 들어오면 선행 트랜잭션이 끝날 때까지 요청 스레드가 무한 대기할 수 있었습니다. 상신과 최종 승인의 잠금 획득 순서가 어긋나면 Oracle 데드락 위험도 있었습니다.',
        cause: '결재 문서 행과 근태 연차 행을 잠그는 순서 기준이 통일되지 않았고 행 잠금 쿼리에 대기 시간 제한이 없었습니다. 경합 시 빠르게 실패하고 충돌 응답을 돌려주는 규칙이 없어 스레드가 오래 묶일 위험이 있었습니다.',
        solution: [
          '잠금 획득 순서를 상신은 연차 행, 최종 승인은 문서 행 → 연차 행으로 통일해 교차 잠금(데드락) 경로를 없앴습니다.',
          'ApprovalMapper.xml의 lockDocument 쿼리에 FOR UPDATE OF approval_document_id WAIT 5를 적용해 행 잠금 대기를 5초로 제한했습니다.',
          'Oracle 잠금 오류(ORA-00054·ORA-30006)가 CannotAcquireLockException으로 올라오면 409 Conflict 응답으로 변환해 재시도를 안내했습니다.',
        ],
        result: '로컬 Oracle 통합 테스트(ApprovalOracleIT)에서 5.07초 잠금 타임아웃과 409 응답을 실측했습니다. 결재 테스트 118+건(ApprovalServiceTest 74·ApprovalDecisionServiceTest 36·ApprovalMapperTest 8)을 포함한 전체 mvn test 734건을 통과했습니다.',
      },
    },
    {
      title: '실시간 채팅',
      screen: { src: chat, alt: '실시간 채팅 방 목록과 그룹 대화 화면', caption: '실시간 채팅' },
      role: '사내 실시간 채팅의 JSR-356 WebSocket 서버와 REST API를 전담했습니다. 채팅 화면은 팀원이 만들었고, 본인은 화면이 나오기 전 임시 화면만 작성했습니다. 다중 접속 환경에서 느린 클라이언트 격리, 중복 전송 방지, 권한 재검증까지 구현하고 단위 테스트로 검증했습니다.',
      work: [
        'ChatService.createRoom에서 1:1 기존 방 재사용과 그룹 방 생성, 참여자 목록 조회를 구현하고 모든 쿼리에 company_id 격리를 적용했습니다.',
        'ChatServerEndpoint(/chat/room/{roomId})로 텍스트 메시지를 전송하고 POST /chat/room/{roomId}/images로 10MB 이하 JPG·PNG 이미지를 업로드·저장했습니다.',
        'beforeMessageId 이전 대화 페이징과 재접속 시 afterMessageId 누락 구간 복구, 1:1 상대방 읽음 위치 동기화 API를 구현했습니다.',
        'ChatUpdateEndpoint(/chat/updates)가 참여자에게 UNREAD_CHANGED 이벤트를 푸시해 화면의 방별·전체 안 읽은 수 배지를 실시간 갱신합니다.',
      ],
      troubleshooting: {
        problem: '초기 ChatServerEndpoint는 세션 집합 락 안에서 동기 sendText를 호출해 느린 클라이언트 1명이 방 전체 브로드캐스트를 지연시켰습니다. 재전송 메시지가 중복 전파되거나 연결 종료 중 IllegalStateException으로 후속 수신자가 메시지를 놓칠 위험도 있었습니다.',
        cause: 'Collections.synchronizedSet 락을 잡은 채 블로킹 I/O를 실행했고 저장 결과를 구분하지 않고 전체 브로드캐스트한 구조가 원인이었습니다. 종료 중인 세션의 getUserProperties() 예외를 세션 단위로 격리하지 못해 전파 루프가 중단됐습니다.',
        solution: [
          '세션 집합을 ConcurrentHashMap.newKeySet()으로 바꾸고 세션별 비동기 Outbox(RemoteEndpoint.Async, 5초, MAX_PENDING = 64)를 두었습니다.',
          'DB 커밋 후에만 브로드캐스트하되 clientMessageKey 저장 결과로 중복 재전송을 판별해 기존 메시지는 요청자에게만 단건 응답했습니다.',
          'getUserProperties()에서 발생한 IllegalStateException은 해당 세션에서만 처리해 다른 수신자의 브로드캐스트를 이어 갔습니다.',
          '전송과 브로드캐스트마다 업체 이용 만료 여부(SubscriptionService)와 방 참여 권한(canAccessRoom)을 다시 검증했습니다.',
        ],
        result: '다중 접속 환경에서도 느린 연결의 전송 지연과 메시지 중복 전파, 세션 종료 중 후속 수신자 누락을 없앴습니다. ChatAccessTest와 ChatServerEndpointTest 단위 검증을 통과했습니다.',
      },
    },
  ],
  reflection: {
    title: 'Boot와 JPA 없이 XML과 SQL로 직접 제어한 3주',
    body: [
      '백엔드 리드로 pom.xml, web.xml, Spring·Security·MyBatis·HikariCP 공통 설정을 먼저 잡아 6명이 동시에 개발할 환경을 열었습니다. 약 3주 일정과 단일 WAS 조건에 맞춰 외부 브로커 대신 JVM 안의 세션별 비동기 Outbox로 느린 연결을 격리했습니다. 배포 요소를 늘리지 않고도 브로드캐스트 블로킹 문제를 코드 수준에서 막았습니다.',
      'Spring Boot와 JPA를 쓴 GamerIN과 달리 자동 설정 없이 XML로 환경을 직접 구성했습니다. JPA 추상화 대신 MyBatis를 쓰면서 Oracle 행 잠금 구문과 모든 쿼리의 company_id 조건을 SQL에 직접 명시했습니다. 잠금 순서와 멀티테넌트 격리 규칙을 코드와 테스트(전체 mvn test 734건)로 확인하는 기준으로 삼았습니다.',
      '채팅 세션 레지스트리와 Outbox 큐가 단일 WAS 메모리에 있어 다중 WAS 확장 시 Redis Pub/Sub 중계가 필요합니다. 최종 승인의 연차 차감, 일정, 장비 티켓, 알림 연동도 한 트랜잭션에 묶여 있습니다. 하위 업무 결합을 낮추려면 Transactional Outbox로 후속 연동을 분리할 여지가 있습니다.',
      '확인 필요 · 초안: 본인 표현으로 검토',
    ],
  },
};

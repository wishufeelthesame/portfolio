---
title: "이음 (IEUM)"
subtitle: "사내 그룹웨어와 IT Service Hub를 한곳에서 쓰는 멀티테넌트 B2B 운영 플랫폼"
origin: "국비 지원 팀 프로젝트"
organization: "쌍용교육센터"
period: "2026.10.26 ~ 2026.11.12"
teamSize: "6명"
role: "백엔드 리드 · 초기 공통 설정 · 전자결재(approval) 서버 전담 · 실시간 채팅(chat) 서버 전담"
contributionSummary: "백엔드 리드로 프로젝트 초기 설정을 맡고 전자결재 서버와 실시간 채팅 서버를 전담 구현. 시연 영상 5편 제작"
status: "completed"
draft: false
order: 2
stack:
  - "Java 11"
  - "Spring MVC (Spring Framework 5.3)"
  - "MyBatis 3.5"
  - "Oracle DB"
  - "JSR-356 WebSocket"
  - "JUnit 5"
  - "Spring Security 5.8"
  - "HikariCP 7.1"
  - "JSP / JSTL"
  - "Maven"
metrics:
  - label: "자동화 검증"
    value: "전체 mvn test 734건 (결재 118+건)"
  - label: "잠금 대기 실측"
    value: "FOR UPDATE WAIT 5 → 5.07초 검증"
  - label: "시스템 규모"
    value: "Oracle 60개 테이블 · company_id 격리"
links:
  - label: "GitHub Repository"
    href: "https://github.com/fds213/IEUM"
architectureId: "ieum"
highlights:
  - "백엔드 리드로서 pom.xml, web.xml, Spring·Security·MyBatis 공통 설정을 구성"
  - "전자결재 상신·승인·반려·최종 업무 연동(연차 차감·일정·장비 티켓·알림) 및 재기안·자동 반려 전담 구현"
  - "AttendanceService에서 같은 행을 잠가 상신·승인을 직렬화하고 잠금 순서를 맞춰 Oracle 데드락 예방. FOR UPDATE WAIT 5를 적용해 5.07초 타임아웃 실측"
  - "JSR-356 WebSocket 세션별 비동기 Outbox(5초 타임아웃, MAX_PENDING = 64) 및 clientMessageKey 멱등 분기로 채팅 전담 구현"
  - "Oracle 60개 테이블 company_id 멀티테넌트 격리 준수 및 전체 mvn test 734건 통과, 시연 영상 5편 제작"
troubleshooting:
  - title: "전자결재 휴가 상신·승인 경합과 행 잠금 대기"
    problem: "휴가 신청(연차·반차)과 결재 승인에서 같은 사원의 연차 잔여량을 조회하고 날짜 중복을 검사했습니다. 두 요청이 동시에 처리되면 연차가 이중 차감되거나 일정이 겹쳐도 검사를 통과할 수 있었습니다. 같은 결재 문서에 승인·반려 요청이 동시에 들어올 때도 잠금 획득 순서가 어긋나면 데드락이나 무한 대기 위험이 있었습니다."
    analysis: "상신 트랜잭션과 최종 승인 트랜잭션이 결재 문서 행과 근태 연차 행을 서로 다른 시점과 순서로 잠갔습니다. 두 트랜잭션이 경합하면 교착 상태에 빠질 수 있었고 행 잠금 대기 시간에 제한이 없어 요청 스레드가 장시간 고갈될 위험도 있었습니다."
    solution: "AttendanceService.lockLeaveForSubmit(companyId, employeeId)를 연동해 상신과 최종 승인이 같은 연차 주기 행을 잠그도록 직렬화했습니다. 잠금 획득 순서는 상신이면 연차 행, 최종 승인이면 문서 행 → 연차 행으로 통일했습니다. 문서 잠금 쿼리에는 FOR UPDATE OF approval_document_id WAIT 5를 적용해 Oracle 잠금 오류(ORA-00054, ORA-30006)를 409 Conflict 응답으로 매핑했습니다. 반려 문서를 재기안할 때는 originalDocumentId 중복 제출을 차단하고 비활성 계정의 결재는 자동 반려했습니다. 모든 쿼리에는 company_id 격리를 적용했습니다."
    result: "로컬 Oracle 통합 테스트(ApprovalOracleIT)에서 문서 잠금 5.07초 타임아웃을 실측했습니다. 결재 단위·매퍼·통합 테스트 118+건(ApprovalServiceTest 74, ApprovalDecisionServiceTest 36, ApprovalMapperTest 8)을 포함한 전체 mvn test 734건을 통과했습니다."
    evidence: "ApprovalOracleIT (5.07초)"
  - title: "WebSocket 채팅 전송 지연·중복·연결 종료 중 누락"
    problem: "초기 ChatServerEndpoint는 세션 집합에 Collections.synchronizedSet을 사용하고 synchronized(sessions) 블록에서 동기식 getBasicRemote().sendText()를 호출했습니다. 그래서 느린 클라이언트 1명이 방 전체 브로드캐스트를 지연시켰습니다. 재전송 시 메시지가 중복 전파될 수 있었고 연결 종료와 브로드캐스트가 겹치면 IllegalStateException으로 후속 수신자가 메시지를 받지 못할 수 있었습니다."
    analysis: "세션 집합 락을 잡은 채 블로킹 I/O를 수행했고 저장 결과를 구분하지 않고 브로드캐스트했습니다. 종료 중인 WebSocket 세션 상태에 접근할 때 일어난 예외도 격리하지 못했습니다."
    solution: "세션 집합을 ConcurrentHashMap.newKeySet()으로 교체해 동기 전송 락을 제거했습니다. 세션별 비동기 Outbox 큐(RemoteEndpoint.Async, setSendTimeout(5_000), 대기열 상한 MAX_PENDING = 64)를 도입해 느린 연결이 방 전체 전송을 막지 않도록 격리했습니다. DB 커밋 후에만 브로드캐스트하되 clientMessageKey 저장 결과(result.isInserted())를 확인해 중복 재전송 시 요청자에게만 단건 응답을 반환했습니다. getUserProperties() 호출에서 발생한 IllegalStateException은 해당 세션에서만 처리해 다른 수신자에게 전달을 이어 갔습니다. 전송할 때마다 업체 만료 여부와 방 참여 권한도 다시 확인했습니다."
    result: "다중 접속 환경에서도 브로드캐스트 블로킹과 메시지 중복 전파를 막고 연결 종료 중 후속 수신자 전달 누락을 없앴습니다. ChatAccessTest와 ChatServerEndpointTest 단위 검증을 통과했습니다."
    evidence: "ChatAccessTest · ChatServerEndpointTest"
logo: "../../assets/projects/ieum/logo-mark.svg"
# 출처: 본인이 직접 촬영한 이음 서비스 화면 (화면 속 이름·회사는 시연용 데이터)
screenshots:
  - src: "../../assets/projects/ieum/landing.png"
    alt: "이음 서비스 소개 페이지: 결재부터 장애 접수까지 회사 업무를 한곳에서"
    caption: "서비스 소개 페이지"
  - src: "../../assets/projects/ieum/11_approval_inbox.png"
    alt: "전자결재 결재함: 내 순번 대기, 진행, 완료, 반려 건수와 문서 목록"
    caption: "전자결재 · 결재함"
  - src: "../../assets/projects/ieum/11b_approval_detail.png"
    alt: "전자결재 문서 상세와 결재 이력"
    caption: "전자결재 · 문서 상세와 결재 이력"
  - src: "../../assets/projects/ieum/12_approval_write.png"
    alt: "휴가 신청서 기안 작성 화면과 남은 연차"
    caption: "전자결재 · 휴가 신청서 기안"
  - src: "../../assets/projects/ieum/33_chat_room.png"
    alt: "실시간 채팅 방 목록과 그룹 대화 화면"
    caption: "실시간 채팅"
  - src: "../../assets/projects/ieum/30_emp_home.png"
    alt: "직원 홈 대시보드: 결재 대기, 내 티켓, 남은 연차, 이번 주 일정, 공지사항"
    caption: "직원 홈 대시보드"
  - src: "../../assets/projects/ieum/40b_ticket_detail.png"
    alt: "IT 서비스 티켓 처리 목록과 접수 상세"
    caption: "IT 서비스 · 티켓 처리"
---

## 프로젝트 개요 및 해결하려는 문제

`이음(IEUM)`은 사내 그룹웨어와 IT Service Hub를 하나로 통합한 멀티테넌트 B2B 운영 플랫폼입니다. 6인 국비 지원 팀 프로젝트로 2026년 10월 26일부터 11월 12일까지 집중 개발했습니다(11월 13일 발표). 팀은 Oracle 테이블 60개를 사용하는 백엔드·웹 애플리케이션을 구축했습니다.

단일 데이터베이스에서 여러 고객사의 데이터를 `company_id`로 격리해 멀티테넌트 환경의 정합성을 지켜야 했습니다. 전자결재 승인 직후에는 연차·일정·장비 지급 티켓·알림 상태가 바뀌므로 동시성 경합 없이 처리해야 했습니다.

---

## 본인 역할과 기여 범위

백엔드 리드로서 프로젝트 공통 설정을 구성했습니다. 상태 전이가 가장 복잡한 전자결재 서버와 실시간 채팅 서버도 전담했습니다.

- **초기 프로젝트 공통 설정**: `pom.xml`, `web.xml`, Spring Framework 5.3.39, Spring Security 5.8.16, MyBatis 3.5.19, Oracle(`ojdbc11`)·HikariCP 7.1.0 연동을 설정해 6인 팀이 동시에 개발할 수 있는 환경을 만들었습니다.
- **전자결재 서버 전담**: 기안 옵션, 휴가(연차·오전/오후 반차)·장비 지급 상신, 결재함 조회, 승인·반려, 최종 승인 업무 연동, 재기안 중복 차단, 비활성 계정 자동 반려를 구현했습니다.
- **실시간 채팅 서버 전담**: WebSocket 기반 실시간 대화, HTTP 이미지 업로드(10MB), 이전 대화 페이징 및 재접속 누락 복구, 읽음 상태 및 안 읽은 수 실시간 배지 갱신을 서버(WebSocket 엔드포인트·REST API·MyBatis)에서 구현했습니다. 채팅 화면은 팀원이 만들었고, 본인은 화면이 나오기 전 임시 화면만 작성했습니다.
- **발표·시연 지원**: 핵심 기능 시연 영상 5편을 직접 제작해 제출했습니다.

---

## 아키텍처 및 기술적 의사결정

### 1. Spring MVC(Spring Framework 5.3) + MyBatis 3.5 + Oracle explicit locking 선택

Spring Framework 5.3.39와 MyBatis 3.5.19를 구성했습니다. Spring Boot 자동 설정 없이 Oracle 행 잠금 구문(`FOR UPDATE OF approval_document_id WAIT 5`)과 멀티테넌트 SQL 조건을 명시적으로 제어했습니다. MyBatis 매퍼로 잠금 대상 컬럼과 `WAIT` 타임아웃, `company_id` 격리 조건을 SQL에 직접 명시해 JPA 추상화 없이 예기치 않은 락 에스컬레이션이나 테넌트 혼입을 방지했습니다.

### 2. 외부 브로커 없는 단일 WAS 내 세션별 비동기 `Outbox` 설계

짧은 개발 기간(약 3주)과 단일 WAS 배포 환경에 맞춰 별도 메시지 브로커(Redis·RabbitMQ)를 도입하는 대신 JSR-356 `RemoteEndpoint.Async`와 세션별 `Outbox` 큐(`MAX_PENDING = 64`, 5초 전송 타임아웃)를 설계했습니다. Slow Consumer로 인한 브로드캐스트 블로킹을 JVM 내부에서 격리하면서도 배포 구성의 복잡도를 낮췄습니다.

### 3. `company_id` 기반 SQL 및 WebSocket 이중 멀티테넌트 격리

모든 결재·채팅 SQL 조회와 행 잠금에 `company_id` 조건을 넣었습니다. 이미 연결된 WebSocket 세션에서도 메시지를 전송할 때마다 소속 업체의 만료 여부와 채팅방 참여 권한을 재검증해 세션 유지 중 발생할 수 있는 권한 탈취·만료 업체 잔존 접근을 차단했습니다.

---

## 핵심 구현 상세

- **전자결재 도메인 및 후속 업무 연동**: 기안서 유형별 옵션 조회부터 연차·오전/오후 반차·장비 지급 상신, 결재선 단계별 승인·반려를 구현했습니다. 최종 승인과 연차 차감, 일정 생성, 장비 지급 티켓 생성, 알림 발송을 한 흐름으로 묶어 정합성을 유지했습니다. 결재 대상자가 비활성 계정으로 전환되면 자동 반려하도록 구현했습니다.
- **재기안 및 행 잠금 경합 제어**: 반려 문서를 다시 기안할 때 `originalDocumentId` 기준으로 중복 상신을 막았습니다. `AttendanceService.lockLeaveForSubmit`과 문서 행 잠금의 획득 순서를 통일해 동시 상신·승인 시 데드락 가능성을 제거했습니다.
- **실시간 채팅 및 누락 복구**: 1:1 및 그룹 채팅방 생성·재사용, 참여자 목록 조회, WebSocket 텍스트 메시지 및 HTTP 10MB 이미지 전송을 구현했습니다. 재접속 시 누락 구간 복구와 이전 대화 페이징, 1:1 읽음 상태 동기화, `/chat/updates` 엔드포인트로 방별·전체 안 읽은 메시지 수 배지를 실시간 갱신하는 기능을 제공했습니다.

---

## 검증 및 테스트

| 검증 항목 | 범위 및 실행 대상 | 확인 결과 |
| --- | --- | --- |
| 전체 회귀 테스트 | `mvn test` 전체 스위트 | 734건 통과 |
| 전자결재 단위·매퍼 테스트 | `ApprovalServiceTest` (74) · `ApprovalDecisionServiceTest` (36) · `ApprovalMapperTest` (8) | 118+건 통과 |
| Oracle 행 잠금 통합 테스트 | `ApprovalOracleIT` (`FOR UPDATE ... WAIT 5`) | 5.07초 타임아웃 실측 및 `409 Conflict` 매핑 검증 |
| 실시간 채팅 권한·엔드포인트 테스트 | `ChatAccessTest` · `ChatServerEndpointTest` | 권한 재검증, 중복 메시지 차단, 세션 종료 예외 격리 통과 |

---

## 한계 및 향후 개선 방향

- **다중 WAS 확장 시 인메모리 세션 레지스트리 한계**: 현재 `ChatServerEndpoint`의 활성 방 세션 맵과 `Outbox` 큐는 단일 WAS 프로세스 메모리에 유지됩니다. 무중단 다중 인스턴스로 확장하려면 Redis Pub/Sub 등 외부 메시지 백플레인을 도입해 인스턴스 간 브로드캐스트를 중계해야 합니다.
- **최종 승인 후속 연동의 결합도 분리**: 현재 최종 승인 시 연차 차감·일정·장비 티켓·알림 생성이 결재 승인 트랜잭션과 강하게 결합되어 있습니다. 후속 업무를 Transactional Outbox 패턴으로 분리해 도메인 이벤트를 발행하면 하위 도메인 간 장애 전파를 줄이고 각 도메인을 따로 확장하기 쉬워집니다.

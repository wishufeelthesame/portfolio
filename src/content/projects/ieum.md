---
title: "이음 (IEUM)"
subtitle: "여러 회사가 함께 쓰는 멀티테넌트 그룹웨어 (결재·근태·IT 지원·채팅)"
origin: "쌍용교육센터 팀 프로젝트"
period: "2026.10.26 ~ 2026.11.12"
teamSize: "6명 (기능별 분담)"
role: "백엔드 리드 · 전자결재·채팅 서버"
contributionSummary: "백엔드 리드로 프로젝트 공통 설정과 매퍼 구조를 정리하고 전자결재 서버와 실시간 채팅 서버를 구현했습니다. 시연 영상 5편을 제작했습니다."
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
  - label: "동시 결재"
    value: "한 직원의 같은 날짜 휴가는 한 건만 접수 · 문서 잠금은 최대 5초만 대기"
  - label: "실시간 채팅"
    value: "느린 연결이 방 전체를 막지 않음 · 중복 저장 방지"
  - label: "후속 업무 연동"
    value: "최종 승인하면 팀원이 만든 연차·일정(휴가), 지급 티켓(장비), 알림 기능 호출"
  # 카드는 앞 3개만 보여 줌: 아래 항목은 상세 페이지·PDF에만 노출
  - label: "DB 규모 (팀 전체)"
    value: "Oracle 테이블 60개 (company_id 격리)"
links:
  - label: "GitHub"
    href: "https://github.com/fds213/IEUM"
architectureId: "ieum"
logo: "../../assets/projects/ieum/logo-mark.svg"
# 출처: 본인이 직접 촬영한 이음 서비스 화면 (화면 속 이름·회사는 시연용 데이터)
screenshots:
  - src: "../../assets/projects/ieum/landing.png"
    alt: "이음 서비스 소개 페이지: 결재부터 장애 접수까지 회사 업무를 한곳에서"
    caption: "서비스 소개 페이지"
  - src: "../../assets/projects/ieum/11_approval_inbox.png"
    alt: "전자결재 결재함: 내 순번 대기, 진행, 완료, 반려 건수와 문서 목록"
    caption: "전자결재 · 결재함"
  - src: "../../assets/projects/ieum/30_emp_home.png"
    alt: "직원 홈 대시보드: 결재 대기, 내 티켓, 남은 연차, 이번 주 일정, 공지사항"
    caption: "직원 홈 대시보드 (팀원 담당 기능)"
  - src: "../../assets/projects/ieum/40b_ticket_detail.png"
    alt: "IT 서비스 티켓 처리 목록과 접수 상세"
    caption: "IT 서비스 · 티켓 처리 (팀원 담당 기능)"
---

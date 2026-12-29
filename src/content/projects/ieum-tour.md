---
title: "이음여행 (IEUM Tour)"
subtitle: "상품 조회부터 예약 신청·비회원 조회·입금·환불 처리까지 한 사이트에서 끝내는 여행사 홈페이지"
origin: "국비 지원 과정 팀 프로젝트"
period: "2026.12.01 ~ 2026.12.24"
teamSize: "6명 — 상품 2, 예약·결제 2(본인은 고객 쪽), 콘텐츠·운영 1, 팀장·공통 1"
role: "예약·결제(고객 쪽) 담당 · 금액 계산·비회원 조회 확인·환불"
contributionSummary: "예약 금액 계산과 신청 검증, 비회원 예약 조회 확인, 관리자 환불 등록·이체 완료 기능을 맡았습니다. 핵심 방식을 정해 팀과 합의하고, 구현은 대부분 AI 코딩 도구로 한 뒤 직접 검토했습니다."
aiSummary: "좌석 잠금과 조회 토큰 같은 핵심 방식을 정하고, 구현은 대부분 AI에 맡긴 뒤 코드를 직접 검토했습니다."
status: "completed"
draft: false
order: 3
stack:
  - "Java 21"
  - "Spring Boot 4.2"
  - "Spring Data JPA"
  - "PostgreSQL 18"
  - "React 19 (Vite)"
  - "Docker Compose"
  - "JUnit 5 · Testcontainers"
  - "Gradle"
metrics:
  - label: "예약 신청 검증"
    value: "서버 금액 재계산 · 마지막 좌석 동시 신청 확인"
  - label: "비회원 조회 검증"
    value: "반복 실패 차단 · 동시 요청 시 실패 기록 상한 확인"
  - label: "환불 처리 검증"
    value: "서버 통합 테스트 · 로컬에서 신청~이체 완료 흐름 확인"
links:
  - label: "GitHub Repository"
    href: "https://github.com/fds213/ieum-tour-team"
architectureId: "none"
logo: "../../assets/projects/ieum-tour/logo-mark.svg"
# 출처: 팀 저장소의 목업 서버(dev:mock)를 띄워 직접 촬영한 화면. 화면 속 이름·계좌는 모두 가짜 데이터
screenshots:
  - src: "../../assets/projects/ieum-tour/apply.png"
    alt: "예약 신청서 화면: 선택한 여행, 예약자 입력, 결제 금액"
    caption: "예약 신청서"
  - src: "../../assets/projects/ieum-tour/detail.png"
    alt: "고객 예약 상세 화면: 예약 상태, 잔금 입금 안내, 금액, 여행자"
    caption: "고객 예약 상세"
  - src: "../../assets/projects/ieum-tour/refunds.png"
    alt: "관리자 환불 목록 화면: 환불 대기 목록과 이체 확인 버튼"
    caption: "관리자 환불 목록·이체 완료"
---

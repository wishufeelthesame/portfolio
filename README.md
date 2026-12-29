# 포트폴리오

웹 페이지와 인쇄용 PDF를 같은 데이터로 만듭니다.

- 웹: https://wishufeelthesame.github.io/portfolio/
- PDF: https://wishufeelthesame.github.io/portfolio/portfolio.pdf
- 연락: wishufeelthesame@gmail.com · [GitHub](https://github.com/wishufeelthesame)

## 수록 프로젝트

| 프로젝트 | 구분 | 기간 | 역할 |
| --- | --- | --- | --- |
| [GamerIN](https://github.com/wishufeelthesame/gamerin) | 캡스톤디자인, 5명 | 2026.03 ~ 2026.12 | 기획·풀스택 |
| [이음 (IEUM)](https://github.com/fds213/IEUM) | 쌍용교육센터 팀 프로젝트, 6명 | 2026.10.26 ~ 2026.11.12 | 백엔드 리드 · 전자결재·채팅 서버 |
| [이음여행 (IEUM Tour)](https://github.com/fds213/ieum-tour-team) | 쌍용교육센터 팀 프로젝트, 6명 | 2026.12.01 ~ 2026.12.24 | 고객 예약·환불 |

## 기술 스택

Astro 5 · TypeScript · Tailwind CSS 4 · Playwright · GitHub Actions · GitHub Pages

## 구조

```
src/
  data/profile.ts           프로필
  data/pdf/*.ts             프로젝트 상세
  content/projects/*.md     프로젝트 카드
  pages/index.astro         메인
  pages/projects/[slug].astro  프로젝트 상세
  pages/print.astro         PDF
scripts/export-pdf.mjs      PDF 내보내기
```

## 실행

```bash
npm ci
npm run dev          # 로컬 개발 서버
npm run build        # 정적 빌드 (dist/)
npm run build:pdf    # dist/portfolio.pdf, public/portfolio.pdf 생성
```

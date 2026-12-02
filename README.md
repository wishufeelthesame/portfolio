# 서장호 포트폴리오

Java / Spring 백엔드 개발자 서장호의 포트폴리오 사이트와 A4 PDF입니다. 한 저장소에서 웹 페이지와 인쇄용 PDF를 같은 데이터로 만듭니다.

- 웹: https://wishufeelthesame.github.io/portfolio/
- PDF: https://wishufeelthesame.github.io/portfolio/portfolio.pdf
- 연락: wishufeelthesame@gmail.com · [GitHub](https://github.com/wishufeelthesame)

## 수록 프로젝트

| 프로젝트 | 구분 | 기간 | 역할 |
| --- | --- | --- | --- |
| [GamerIN](https://github.com/wishufeelthesame/gamerin) | 청주대학교 캡스톤디자인, 5명 | 2026.03 ~ 2026.12 | 풀스택 · QA |
| [이음 (IEUM)](https://github.com/fds213/IEUM) | 국비 지원 팀 프로젝트, 6명 | 2026.10.26 ~ 2026.11.12 | 백엔드 리드 · 전자결재·채팅 서버 |

## 기술 스택

Astro 5(정적 출력) · TypeScript · Tailwind CSS 4 · Playwright(헤드리스 Chrome으로 PDF 생성) · GitHub Actions · GitHub Pages

## 구조

```
src/
  data/profile.ts           프로필·학력·수상·자격증·기술 스택
  data/pdf/*.ts             프로젝트 상세(소개·개발 환경·ERD·기능·트러블슈팅·느낀 점), 웹 상세와 PDF가 함께 씀
  content/projects/*.md     프로젝트 카드(제목·기간·역할·수치·링크·스크린샷)
  pages/index.astro         메인
  pages/projects/[slug].astro  프로젝트 상세
  pages/print.astro         A4 인쇄용 화면 → portfolio.pdf
scripts/export-pdf.mjs      /print를 PDF로 내보내기
```

## 실행

```bash
npm ci
npm run dev          # 로컬 개발 서버
npm run build        # 정적 빌드 (dist/)
npm run build:pdf    # dist/portfolio.pdf, public/portfolio.pdf 생성
```

배포 경로는 환경변수로 정합니다. `SITE_URL`(기본 `https://wishufeelthesame.github.io`), `BASE_PATH`(기본 `/`). 이 저장소는 `BASE_PATH=/portfolio`로 배포합니다.

## 배포

`main`에 푸시하면 GitHub Actions(`.github/workflows/deploy.yml`)가 타입 검사, 경로 테스트, 빌드, PDF 생성, 빌드 검증을 거쳐 GitHub Pages에 올립니다.

import type { ImageMetadata } from 'astro';
import type { FlowId } from '../data/flows';

// PDF(강의 템플릿 구성) 전용 문안. 문안 = src/data/pdf/*.ts, 레이아웃 = src/pages/print.astro
// 값에 '확인 필요'가 들어 있으면 레이아웃이 ConfirmationBadge로 표시한다.

export interface PdfShot {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

/** 구현 화면: 스크린샷 또는 기존 ArchitectureDiagram */
export type PdfScreen = PdfShot | { diagram: 'gamerin' | 'ieum'; caption: string };

export interface PdfFeature {
  title: string;
  screen: PdfScreen;
  /** 성과 한 줄: 비개발자도 읽히는 결과 요약, 쪽 맨 위에 굵게 (예: "LLM 리포트 사실 오류 6회 중 5회 → 0회") */
  outcome: string;
  /** 담당 업무: 이 기능에서 본인이 맡은 범위 1~2문장 */
  role: string;
  /** 구현 내용: 본인이 만든 것, 글머리 3~5개 */
  work: string[];
  /** 그 기능에서 겪은 문제 하나. 없으면 생략 */
  troubleshooting?: {
    problem: string;
    /** 원인 분석 */
    cause: string;
    /** 해결 과정: 단계별 글머리 2~4개 */
    solution: string[];
    result: string;
  };
  /** 처리 흐름 그림(src/data/flows.ts). pageTitle이 있으면 PDF에서 그림·트러블슈팅·측정 결과를 다음 쪽에 따로 싣고, 없으면 같은 쪽 화면 위에 싣는다 */
  flow?: { id: FlowId; pageTitle?: string };
  /** 측정 결과 표: PDF는 흐름 그림 쪽, 웹은 트러블슈팅 아래 */
  results?: { title: string; intro: string; columns: string[]; rows: string[][]; note: string };
}

/** 프로젝트별 AI 활용. 웹 상세·PDF가 같은 값을 쓴다 (컴포넌트: src/components/print/AiUsage.astro) */
export interface PdfAiUsage {
  /** 역할을 한 문장으로 */
  title: string;
  /** 무엇을 AI에 맡기고 무엇을 본인이 맡았는지 */
  intro: string;
  /** 역할·결정 표. rows의 칸 수는 columns와 같다 */
  table: { columns: string[]; rows: string[][]; note?: string };
  /** 활용 방식. 순서대로 번호가 붙는다 */
  practices: { title: string; body: string }[];
  cases: { title: string; steps: { label: string; text: string }[] }[];
  /** 배운 점 */
  lesson: string;
}

export interface PdfTable {
  id: string;
  label: string;
  mine?: boolean;
  position: [number, number];
  columns: string[];
}

export interface PdfErd {
  height: number;
  tables: PdfTable[];
  relations: {
    /** 참조 대상에서 외래키 테이블까지의 SVG 경로 */
    path: string;
    cardinality: '1:1' | '1:N';
    labelAt: [number, number];
  }[];
}

export interface PdfProject {
  slug: 'gamerin' | 'ieum' | 'ieum-tour';
  /** "PART 1" 같은 순서 라벨은 레이아웃이 붙인다 */
  title: string;
  /** 예: "약 10개월 · 캡스톤디자인" (템플릿의 "00개월 차 프로젝트" 자리) */
  badge: string;
  /** 프로젝트 로고 (src/assets/projects/<slug>/) */
  logo: ImageMetadata;
  /** 프로젝트 대표 색 (로고에서 추출). 대비가 낮을 수 있으니 레이아웃이 글자색으로 바로 쓰지 말 것 */
  brandColor: string;
  /** 프로젝트 주제 한 줄 (시작 카드) */
  summary: string;
  /** 대표 이미지 아래 프로젝트 소개: 무엇을 하는 서비스인지만, 2문장 안팎 */
  intro: string;
  heroShot: PdfShot;
  env: {
    period: string;
    team: string;
    platform: string;
    tools: string;
    languages: string;
    tech: string;
  };
  data: {
    /** 다이어그램 위 한두 문장: 무엇을 추렸는지 */
    caption: string;
    diagram: PdfErd;
    /** 설계 포인트 글머리 */
    notes: string[];
  };
  features: [PdfFeature, PdfFeature, PdfFeature];
  /** 기능 3개 밖의 추가 트러블슈팅 사례(프로젝트당 0~1개). 웹·PDF 둘 다 보여 준다 */
  extraCases?: {
    title: string;
    problem: string;
    cause: string;
    solution: string[];
    result: string;
  }[];
  /** 화면 개선 전후 비교. 웹은 전부 사진과 함께, PDF는 pdfPages에 적은 항목 번호끼리 한 쪽에 묶고 pdfLine이 있는 항목은 한 줄로 줄인다 */
  screenChanges?: {
    title: string;
    intro: string;
    /** PDF용 소개. 없으면 intro를 쓴다 */
    pdfIntro?: string;
    /** PDF 쪽마다 실을 items 번호 */
    pdfPages: number[][];
    /** PDF에서 첫 쪽을 새로 열지 않고 앞 묶음의 마지막 쪽에 이어 싣는다 */
    pdfJoin?: boolean;
    items: {
      title: string;
      points: (string | { why: string; change: string })[];
      before: PdfShot;
      after: PdfShot;
      /** 있으면 PDF에는 사진과 points 대신 이 한 줄만 싣는다 */
      pdfLine?: string;
    }[];
  }[];
  aiUsage: PdfAiUsage;
  reflection: {
    /** 템플릿: "해당 프로젝트에 대한 본인만의 주제" */
    title: string;
    body: string[];
  };
}

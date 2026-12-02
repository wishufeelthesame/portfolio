import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    subtitle: z.string(),
    origin: z.enum(['학교 캡스톤디자인', '국비 지원 팀 프로젝트', '개인 프로젝트']),
    organization: z.string(),
    period: z.string(),
    teamSize: z.string(),
    role: z.string(),
    contributionSummary: z.string(),
    status: z.enum(['live', 'completed', 'in-progress']),
    draft: z.boolean().default(false),
    order: z.number(),
    stack: z.array(z.string()),
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })),
    links: z.array(z.object({
      label: z.string(),
      href: z.string(),
    })),
    architectureId: z.enum(['gamerin', 'ieum', 'none']).default('none'),
    highlights: z.array(z.string()).optional(),
    troubleshooting: z.array(z.object({
      title: z.string(),
      problem: z.string(),
      analysis: z.string(),
      solution: z.string(),
      result: z.string(),
      evidence: z.string().optional(),
    })).optional(),
    logo: image().optional(),
    // 첫 장은 대표 이미지(카드·상세 상단·PDF), 나머지는 상세 페이지 갤러리
    screenshots: z.array(z.object({
      src: image(),
      alt: z.string(),
      caption: z.string(),
    })).default([]),
  }),
});

export const collections = { projects };

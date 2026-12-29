import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    subtitle: z.string(),
    origin: z.string(),
    period: z.string(),
    teamSize: z.string(),
    role: z.string(),
    contributionSummary: z.string(),
    // AI 활용 한 줄: 홈 카드와 PDF 한눈에 보기에 쓴다. 자세한 내용은 src/data/pdf/*.ts의 aiUsage
    aiSummary: z.string().optional(),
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

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    code: z.string(), // e.g., "SYS-01"
    category: z.string(),
    year: z.string(),
    role: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    summary: z.string(),
    metrics: z.array(
      z.object({
        value: z.string(),
        label: z.string(),
      })
    ).default([]),
    stack: z.array(z.string()),
    pipelineSteps: z.array(z.string()).optional(),
    repoUrl: z.string().optional(),
    liveUrl: z.string().optional(),
    clientConfidential: z.boolean().default(false),
  }),
});

const adrs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/adrs' }),
  schema: z.object({
    idCode: z.string(), // e.g., "ADR-01"
    title: z.string(),
    system: z.string(),
    status: z.enum(['Accepted', 'In Production', 'Superseded']).default('In Production'),
    date: z.string(),
    order: z.number().default(99),
    summary: z.string(),
    decision: z.string(),
    tradeoff: z.string(),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    publishedAt: z.coerce.date(),
    readingTime: z.string().default('5 min read'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, adrs, writing };

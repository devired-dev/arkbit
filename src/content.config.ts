import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lessons = defineCollection({
  loader: glob({
    pattern: '**/lessons/*.mdx',
    base: './src',
    generateId: ({ entry }) => entry.replace('lessons/', '').replace(/^v8\/(?=.+\/)/, '').replace(/\.mdx$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    part: z.number(),
    order: z.number(),
    quiz: z.object({
      question: z.string(),
      options: z.array(z.object({ text: z.string(), correct: z.boolean(), why: z.string() })),
    }).refine((q) => q.options.filter((o) => o.correct).length === 1, 'O quiz precisa de exatamente uma resposta certa'),
  }),
});

export const collections = { lessons };

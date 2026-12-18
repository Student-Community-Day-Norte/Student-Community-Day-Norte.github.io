import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.strictObject({ pt: z.string().min(1), en: z.string().min(1) });

const faq = defineCollection({
  loader: glob({ base: './src/content/faq', pattern: '*.yaml' }),
  schema: z.strictObject({
    order: z.int(),
    onHome: z.boolean().default(false),
    question: localized,
    answer: localized,
  }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '*/{pt,en}.md' }),
  schema: z.strictObject({
    title: z.string(),
    description: z.string().min(50).max(165),
    updated: z.coerce.date(),
  }),
});

export const collections = { faq, pages };

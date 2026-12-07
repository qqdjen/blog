import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

const BLOG_DIRECTORY: string = process.env.USE_FIXTURE_POSTS ? './src/tests/fixtures/blog' : './src/content/blog';

const blog = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: BLOG_DIRECTORY }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z
      .array(z.string())
      .default([])
      .transform((tags: string[]): string[] => [...new Set(tags)]),
    draft: z.boolean().default(false),
  }),
});

const docs = defineCollection({ loader: docsLoader(), schema: docsSchema() });
const i18n = defineCollection({ loader: i18nLoader(), schema: i18nSchema() });

export const collections = { blog, docs, i18n };

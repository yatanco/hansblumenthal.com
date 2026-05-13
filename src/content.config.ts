import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    publication: z.string(),
    author_name: z.string(),
    language: z.enum(['es', 'de', 'en']),
    external_url: z.string().url().optional(),
    topics: z.array(z.string()),
    summary: z.string(),
    type: z.string().default('article'),
    rights_status: z.string(),
    featured: z.boolean().default(false),
    priority: z.enum(['high', 'medium', 'low']).default('medium'),
    notes: z.string().optional(),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    publication: z.string(),
    author_name: z.string(),
    language: z.enum(['es', 'de', 'en']),
    external_url: z.string().url().optional(),
    pdf_url: z.string().url().optional(),
    topics: z.array(z.string()),
    summary: z.string(),
    type: z.string(),
    rights_status: z.string(),
    featured: z.boolean().default(false),
    priority: z.enum(['high', 'medium', 'low']).default('medium'),
    notes: z.string().optional(),
  }),
});

export const collections = { articles, publications };

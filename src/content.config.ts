import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  primaryKeyword: z.string(),
  keywords: z.array(z.string()),
  category: z.enum(['pillar', 'buying', 'knowledge']),
  intent: z.string(),
  updatedAt: z.string(),
  readingTime: z.string(),
  featured: z.boolean().default(false),
});

const tutorialSchema = z.object({
  title: z.string(),
  description: z.string(),
  primaryKeyword: z.string(),
  keywords: z.array(z.string()),
  difficulty: z.enum(['入门', '进阶', '排障']),
  updatedAt: z.string(),
  readingTime: z.string(),
  featured: z.boolean().default(false),
});

export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
    schema: articleSchema,
  }),
  tutorials: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/tutorials' }),
    schema: tutorialSchema,
  }),
};

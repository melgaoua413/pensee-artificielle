import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    excerpt: z.string(),
    category: z.string(),
    mesh: z.enum(['mesh-a', 'mesh-b', 'mesh-c']),
    pubDate: z.date(),
    readingTime: z.string(),
  }),
});

export const collections = { articles };

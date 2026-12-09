import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const webUrl = z.url({ protocol: /^https?$/ });

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: ({ image }) => z.object({
    title: z.string().trim().min(1),
    summary: z.string().trim().min(1),
    contribution: z.string().trim().min(1),
    stack: z.array(z.string().trim().min(1)).min(1),
    publishedAt: z.coerce.date(),
    visual: image(),
    visualAlt: z.string().trim().min(1),
    github: webUrl.optional(),
    demo: webUrl.optional(),
  }),
});

export const collections = { projects };

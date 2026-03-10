import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    /** Article headline */
    title: z.string(),
    /** Short intro shown in cards and at the top of the article */
    ingress: z.string(),
    /** URL or path to the hero image */
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    /** Must match a category defined in src/config/templates.ts */
    category: z.string(),
    /** Controls layout and available categories — see src/config/templates.ts */
    template: z.enum(['news', 'feature', 'review']),
    pubDate: z.coerce.date(),
    author: z.string().optional(),
    /** Pin this article as the front-page hero */
    featured: z.boolean().optional().default(false),
  }),
});

export const collections = { articles };

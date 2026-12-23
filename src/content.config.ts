import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  // image() lets Astro resize and convert post images instead of shipping the originals
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.date(),
    author: z.string().default('Dr. Richard T. Samson'),
    image: image().optional(),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),       // page heading
    name: z.string(),        // short label in the services list and on the homepage
    metaTitle: z.string(),   // browser tab and Google result title
    description: z.string(), // Google result snippet
    summary: z.string(),     // blurb in the services list
  }),
});

export const collections = {
  blog,
  services,
};

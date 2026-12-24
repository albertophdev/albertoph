import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const text = z.string().trim().min(1);
const files = (pattern: string) =>
  glob({ pattern, base: './src/content', generateId: ({ entry }) => entry.replace(/\.[^.]+$/, '') });
const date = z.iso.date();
export const collections = {
  global: defineCollection({
    loader: files('*/global.yaml'),
    schema: z.object({
      navigation: z.strictObject({
        home: text,
        experience: text,
        now: text,
        projects: text,
        blog: text,
        homelab: text,
      }),
      brand: text,
      open: text,
      close: text,
      menu: text,
      skip: text,
      language: text,
      back: text,
      home: text,
      notFound: text,
      missing: text,
      contact: text,
      feed: text,
      copy: text,
      copied: text,
      failed: text,
    }),
  }),
  pages: defineCollection({
    loader: files('*/pages/*.yaml'),
    schema: z.object({
      description: text,
      heading: text.optional(),
      intro: text.optional(),
      action: text.optional(),
      label: text.optional(),
      title: text.optional(),
      summary: text.optional(),
      empty: text.optional(),
    }),
  }),
  stories: defineCollection({
    loader: files('*/{projects,blog,now}/*.md'),
    schema: z.object({
      title: text,
      summary: text,
      slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
      publishedAt: date,
      draft: z.boolean().default(false),
      link: z.enum(['home', 'homelab', 'experience']).optional(),
      action: text.optional(),
    }),
  }),
  experience: defineCollection({
    loader: files('*/experience/*.yaml'),
    schema: z.object({
      print: text,
      present: text,
      role: text,
      history: text,
      clinical: text,
      query: text,
      chart: text,
      before: text,
      after: text,
      modernization: text,
      migration: text,
      details: text,
      automation: text,
      team: text,
      degree: text,
      skills: text,
      groups: z.array(z.object({ name: text, value: text })).min(1),
    }),
  }),
};

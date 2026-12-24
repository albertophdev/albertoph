import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const text = z.string().trim().min(1);
const actionFields = {
  action: text.optional(),
  link: text
    .refine((value) => {
      if (/[\s\\]/.test(value)) return false;
      if (value.startsWith('/')) return !value.startsWith('//');
      if (value.startsWith('#')) return value.length > 1;
      return /^https?:\/\//i.test(value) && URL.canParse(value);
    }, 'Usa una ruta desde /, un ancla # o una URL HTTP(S)')
    .optional(),
};
const completeAction = (data: { action?: string; link?: string }) =>
  Boolean(data.action) === Boolean(data.link);
const actionError = { message: 'El botón requiere action y link juntos' };
const files = (pattern: string) =>
  glob({ pattern, base: './src/content', generateId: ({ entry }) => entry.replace(/\.[^.]+$/, '') });
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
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
      print: text,
      present: text,
      before: text,
      after: text,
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
    loader: files('*/pages/*.md'),
    schema: z
      .object({
        description: text,
        heading: text.optional(),
        degree: text.optional(),
        period: text.optional(),
        university: text.optional(),
        skills: text.optional(),
        ...actionFields,
        label: text.optional(),
        title: text.optional(),
        summary: text.optional(),
        empty: text.optional(),
      })
      .refine(completeAction, actionError),
  }),
  stories: defineCollection({
    loader: files('*/{projects,blog,now}/*.md'),
    schema: z
      .object({
        title: text,
        summary: text,
        slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
        publishedAt: date,
        draft: z.boolean().default(false),
        ...actionFields,
      })
      .refine(completeAction, actionError),
  }),
  experience: defineCollection({
    loader: files('*/experience/*.md'),
    schema: z
      .object({
        company: text,
        position: text,
        startDate: month,
        endDate: month.nullish(),
      })
      .refine((job) => !job.endDate || job.endDate >= job.startDate, {
        path: ['endDate'],
        message: 'La fecha de fin es anterior al inicio',
      }),
  }),
};

import { hash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';

// Invalidar el HTML en caché también cuando cambia el procesador sin cambiar el Markdown.
const processorFile = new URL('./src/config/editorial.mjs', import.meta.url);
const revision = hash('sha256', readFileSync(processorFile));
const { editorial } = await import(processorFile.href + '?v=' + revision);
export default defineConfig({
  markdown: {
    processor: satteri({
      features: { directive: true },
      mdastPlugins: [{ ...editorial, name: editorial.name + '-' + revision }],
    }),
  },
  site: process.env.SITE_URL || 'https://albertoph.es',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
});

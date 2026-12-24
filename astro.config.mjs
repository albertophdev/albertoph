import { defineConfig } from 'astro/config';
export default defineConfig({
  site: process.env.SITE_URL || 'https://albertoph.es',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
});

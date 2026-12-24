import { catalog } from '../config/catalog';
import { locales, pathFor } from '../config/site';
import type { APIRoute } from 'astro';
export function getStaticPaths() {
  return locales.map((locale) => ({
    params: { feed: pathFor(locale, 'blog').slice(1) + 'rss' },
    props: { locale },
  }));
}
const escape = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export const GET: APIRoute = async ({ site, props: { locale } }) => {
  const blog = (await catalog()).filter((r) => r.section.id === 'blog' && r.locale === locale);
  const items = blog.flatMap(({ story, path }) => {
    if (!story) return [];
    const url = new URL(path, site).href;
    const { title, summary, publishedAt } = story.data;
    return [
      '<item><title>' +
        escape(title) +
        '</title><link>' +
        url +
        '</link><guid>' +
        url +
        '</guid><description>' +
        escape(summary) +
        '</description><pubDate>' +
        new Date(publishedAt).toUTCString() +
        '</pubDate></item>',
    ];
  });
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>albertoph · Blog</title><link>' +
      new URL(blog[0].path, site).href +
      '</link><description>' +
      escape(blog[0].pages.blog.description) +
      '</description><language>' +
      locale +
      '</language>' +
      items.join('') +
      '</channel></rss>',
    { headers: { 'Content-Type': 'application/rss+xml' } },
  );
};

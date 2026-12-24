import { getCollection, type CollectionEntry } from 'astro:content';
import {
  sections,
  locales,
  pathFor,
  checkPaths,
  type Locale,
  type Section,
  type SectionId,
} from './site';

type Story = CollectionEntry<'stories'>;
type Page = CollectionEntry<'pages'>['data'];
export interface Route {
  locale: Locale;
  section: Section;
  global: CollectionEntry<'global'>['data'];
  pages: Record<SectionId, Page>;
  path: string;
  source: string;
  key: string;
  story?: Story;
  entries: Story[];
  alternate?: string;
}
function required<T extends { id: string }>(records: T[], id: string) {
  const record = records.find((item) => item.id === id);
  if (!record) throw Error('Falta el recurso ' + id);
  return record;
}
export async function catalog() {
  const [globals, pages, stories] = await Promise.all([
    getCollection('global'),
    getCollection('pages'),
    getCollection('stories'),
  ]);
  const today = new Date().toISOString().slice(0, 10);
  const routes: Route[] = [];
  for (const locale of locales) {
    const global = required(globals, locale + '/global').data;
    const translations = Object.fromEntries(
      sections.map(({ id }) => [id, required(pages, locale + '/pages/' + id).data]),
    ) as Record<SectionId, Page>;
    for (const section of sections) {
      const id = section.id;
      const entries = stories
        .filter(
          (s) =>
            s.id.startsWith(locale + '/' + (id === 'home' ? 'now' : id) + '/') &&
            !s.data.draft &&
            s.data.publishedAt <= today,
        )
        .sort(
          (a, b) => b.data.publishedAt.localeCompare(a.data.publishedAt) || b.id.localeCompare(a.id),
        );
      const root = {
        locale,
        global,
        pages: translations,
        section,
        entries,
        path: pathFor(locale, id),
        source: locale + '/pages/' + id,
        key: id,
      };
      routes.push(root);
      if (id === 'projects' || id === 'blog')
        for (const story of entries) {
          routes.push({
            ...root,
            story,
            path: pathFor(locale, id, story.data.slug),
            source: story.id,
            key: story.id.slice(3),
          });
        }
    }
  }
  checkPaths(routes);
  for (const route of routes)
    route.alternate = routes.find((r) => r.locale !== route.locale && r.key === route.key)?.path;
  return routes;
}

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const sections = [
  {
    id: 'home',
    paths: { es: '', en: '' },
    icon: 'house',
    theme: 'night',
    colors: ['#080712', '#EEE9FF', '#BDA4FF'],
  },
  {
    id: 'experience',
    paths: { es: 'experiencia', en: 'experience' },
    icon: 'briefcase-business',
    theme: 'blue',
    colors: ['#070D1C', '#D5EFFF', '#539DFF'],
  },
  {
    id: 'now',
    paths: { es: 'ahora', en: 'now' },
    icon: 'clock',
    theme: 'copper',
    colors: ['#120C10', '#FEE8B4', '#ED7848'],
  },
  {
    id: 'projects',
    paths: { es: 'proyectos', en: 'projects' },
    icon: 'folder',
    theme: 'aurora',
    colors: ['#0A0A1A', '#A4FFE1', '#A287FF'],
  },
  {
    id: 'blog',
    paths: { es: 'blog', en: 'blog' },
    icon: 'file-text',
    theme: 'glacier',
    colors: ['#0B101B', '#F0F6FF', '#91A2BF'],
  },
  {
    id: 'homelab',
    paths: { es: 'homelab', en: 'homelab' },
    icon: 'server',
    theme: 'hacker',
    colors: ['#050F10', '#CBFFDC', '#00F56A'],
  },
] as const;
export type Section = (typeof sections)[number];
export type SectionId = Section['id'];
export const profile = {
  first: 'Alberto',
  last: 'Pérez Hernández',
  email: 'albertoph2353@gmail.com',
  company: 'NTT DATA Europe & Latam',
  started: '2023-03',
  degree: '2019 — 2023',
  university: 'Universidade de Santiago de Compostela',
  sql: [120, 5],
};
export const pathFor = (locale: Locale, id: SectionId, slug = '') =>
  '/' +
  [locale === 'en' ? 'en' : '', sections.find((s) => s.id === id)!.paths[locale], slug]
    .filter(Boolean)
    .map((part) => part + '/')
    .join('');
export function checkPaths(entries: { path: string; source: string }[]) {
  const seen = new Map<string, string>();
  for (const { path, source } of entries) {
    const key = path.replace(/\/+$/, '');
    if (seen.has(key)) throw Error('URL duplicada ' + path + ': ' + seen.get(key) + ' y ' + source);
    seen.set(key, source);
  }
}
export function formatDate(locale: Locale, date: string) {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: date.length === 10 ? 'numeric' : undefined,
    timeZone: 'UTC',
  }).format(new Date(date));
}

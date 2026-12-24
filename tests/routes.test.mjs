import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sections, locales, pathFor, checkPaths } from '../src/config/site.ts';
test('Las rutas localizadas son únicas y admiten slugs distintos', () => {
  const urls = locales.flatMap((locale) =>
    sections.map((s) => ({ path: pathFor(locale, s.id), source: locale + s.id })),
  );
  checkPaths(urls);
  assert.equal(pathFor('es', 'projects', 'ejemplo'), '/proyectos/ejemplo/');
  assert.equal(pathFor('en', 'projects', 'example'), '/en/projects/example/');
  assert.throws(
    () => checkPaths([...urls, { path: '/blog', source: 'duplicate' }]),
    /esblog y duplicate/,
  );
});

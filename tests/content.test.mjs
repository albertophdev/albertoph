import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  cpSync,
  writeFileSync,
  mkdtempSync,
  readFileSync,
  symlinkSync,
  rmSync,
  mkdirSync,
} from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
test('La compilación valida traducciones, rutas, borradores y altas de contenido', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'albertoph-content-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const file of [
    'src',
    'public',
    'astro.config.mjs',
    'package.json',
    'tsconfig.json',
    'docs/design/assets',
  ])
    cpSync(file, join(root, file), { recursive: true });
  symlinkSync(resolve('node_modules'), join(root, 'node_modules'), 'dir');
  // Mantener la resolución de módulos de Vite dentro de la copia temporal.
  const config = join(root, 'astro.config.mjs');
  writeFileSync(
    config,
    readFileSync(config, 'utf8').replace(
      'defineConfig({',
      'defineConfig({vite:{resolve:{preserveSymlinks:true}},',
    ),
  );
  const build = () =>
    spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build'], {
      cwd: root,
      encoding: 'utf8',
      env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', NO_COLOR: '1' },
    });
  const file = join(root, 'src/content/en/global.yaml');
  const original = readFileSync(file, 'utf8');
  writeFileSync(file, original.replace(/^open:.*$/m, ''));
  const missing = build();
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr + missing.stdout, /open/);
  writeFileSync(file, original);
  const project = join(root, 'src/content/es/projects/website.md');
  const copy = join(root, 'src/content/es/projects/sample.md');
  cpSync(project, copy);
  const collision = build();
  assert.notEqual(collision.status, 0);
  assert.match(
    collision.stderr + collision.stdout,
    /URL duplicada.*sample.*website|URL duplicada.*website.*sample/,
  );
  const extra = readFileSync(project, 'utf8').replace('slug: albertoph', 'slug: extra');
  writeFileSync(copy, extra);
  const blog = join(root, 'src/content/es/blog');
  mkdirSync(blog, { recursive: true });
  writeFileSync(join(blog, 'draft.md'), extra.replace('slug: extra', 'slug: hidden\ndraft: true'));
  writeFileSync(join(blog, 'post.md'), extra + '\n```js\nconst example = 1\n```\n');
  const ok = build();
  assert.equal(ok.status, 0, ok.stderr);
  const xml = readFileSync(join(root, 'dist/sitemap.xml'), 'utf8');
  assert.ok(
    xml.includes('/proyectos/extra/') && xml.includes('/blog/extra/') && !xml.includes('/hidden/'),
  );
  const feed = readFileSync(join(root, 'dist/blog/rss.xml'), 'utf8');
  assert.ok(feed.includes('/blog/extra/') && !feed.includes('/hidden/'));
});

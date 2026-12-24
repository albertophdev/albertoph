import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { readdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const root = resolve('dist');
const routes = readdirSync(root, { recursive: true })
  .filter((file) => file.endsWith('index.html'))
  .map((file) => '/' + file.slice(0, -10));
assert.ok(routes.length >= 16);
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
);
const origin = 'https://local.test';
const errors = [];
async function open(width, js = true) {
  const page = await browser.newPage({ viewport: { width, height: 840 }, javaScriptEnabled: js });
  page.setDefaultTimeout(5000);
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (e) => {
    if (e.type() === 'error') errors.push(e.text());
  });
  // Resolver todas las peticiones contra dist sin iniciar servidor ni salir a Internet.
  await page.route('**/*', (request) => {
    const url = new URL(request.request().url());
    const file = resolve(root, '.' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : ''));
    if (url.origin !== origin || !file.startsWith(root + '/') || !existsSync(file)) {
      errors.push(url.href);
      return request.abort();
    }
    return request.fulfill({ path: file });
  });
  return page;
}
async function inspect(width) {
  const p = await open(width);
  await p.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of routes) {
    await p.goto(origin + route);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForFunction(() => document.querySelector('#sky').width !== 300);
    const result = await p.evaluate(() => ({
      lang: document.documentElement.lang,
      headings: document.querySelectorAll('h1').length,
      current: document.querySelectorAll('nav [aria-current]').length,
      width: document.documentElement.scrollWidth,
      frozen: document.querySelector('.signature svg').animationsPaused(),
      links: Array.from(document.links, (a) => a.getAttribute('href')).filter((h) => h.startsWith('/')),
    }));
    assert.equal(result.lang, route.startsWith('/en/') ? 'en' : 'es', route);
    assert.equal(result.headings, 1, route);
    assert.equal(result.current, 1, route);
    assert.ok(result.frozen, route);
    assert.equal(result.width, width, route);
    for (const link of result.links)
      assert.ok(routes.includes(link.split('#')[0]) || existsSync(root + link), route + ' → ' + link);
  }
  await p.close();
  console.log(width + ' px · ' + routes.length + ' rutas');
}
try {
  await Promise.all([320, 760, 1440].map(inspect));
  const p = await open(1440);
  await p.goto(origin + '/');
  await p.waitForFunction(() => document.querySelector('#trail').width > 300);
  const logo = () => p.evaluate(() => document.querySelector('.signature svg').getCurrentTime());
  const t = await logo();
  await p.waitForTimeout(120);
  assert.ok((await logo()) > t);
  for (const [index, ms] of [400, 450, 650, 450, 550, 600].entries()) {
    const link = p.locator('nav a').nth(index);
    for (const mode of ['focus', 'hover']) {
      await link[mode]();
      const timings = await link.evaluate((a) =>
        a
          .querySelector('svg')
          .getAnimations({ subtree: true })
          .map((a) => a.effect.getTiming())
          .map((t) => Math.round(t.delay + t.duration)),
      );
      assert.ok(timings.includes(ms), mode + ' ' + index + ' ' + timings);
      await link.evaluate((a) => a.blur());
    }
  }
  await p.locator('[data-id="experience"]').click();
  await p.waitForURL('**/experiencia/');
  await p.waitForFunction(() => {
    const canvas = document.querySelector('#jump');
    return (
      canvas.width > 300 &&
      canvas
        .getContext('2d')
        .getImageData(0, 0, canvas.width, canvas.height)
        .data.some((x) => x > 0)
    );
  });
  const bars = await p
    .locator('.measure i')
    .evaluateAll((nodes) => nodes.map((el) => el.getBoundingClientRect().width));
  assert.ok(Math.abs((bars[0] * 5) / 120 - bars[1]) < 1);
  const summary = p.locator('summary');
  assert.ok(await p.locator('details').evaluate((d) => d.open));
  await summary.click();
  assert.ok(!(await p.locator('details').evaluate((d) => d.open)));
  await summary.focus();
  await p.keyboard.press('Enter');
  assert.ok(await p.locator('details').evaluate((d) => d.open));
  await summary.click();
  await p.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  assert.ok(await p.locator('details').evaluate((d) => d.open));
  await p.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  assert.ok(!(await p.locator('details').evaluate((d) => d.open)));
  await p.goBack();
  await p.waitForURL(origin + '/');
  // El historial actualiza la URL antes del intercambio de DOM de Astro.
  await p.waitForFunction(() => document.querySelector('#trail')?.width > 300);
  await p.goto(origin + '/proyectos/laboratorio/');
  await p.locator('.language').click();
  await p.waitForURL('**/en/projects/home-lab/');
  await p.waitForSelector('html[lang="en"]');
  await p.setViewportSize({ width: 375, height: 820 });
  const toggle = p.locator('.menu');
  await toggle.focus();
  await p.keyboard.press('Enter');
  await p.waitForSelector('nav a');
  await p.keyboard.press('Tab');
  await p.keyboard.press('Escape');
  assert.ok(
    await toggle.evaluate(
      (b) => document.activeElement === b && b.getAttribute('aria-expanded') === 'false',
    ),
  );
  await toggle.click();
  await p.locator('[data-id=now]').click();
  await p.waitForURL('**/en/now/');
  await p.waitForFunction(
    () =>
      document.documentElement.dataset.section === 'now' &&
      document.querySelector('#motif')?.width !== 300,
  );
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.waitForFunction(() => document.querySelector('.signature svg').animationsPaused());
  const frozenTime = await logo();
  await p.waitForTimeout(250);
  assert.equal(await logo(), frozenTime);
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  await p.waitForFunction(() => !document.querySelector('.signature svg').animationsPaused());
  await p.waitForTimeout(150);
  assert.ok((await logo()) > frozenTime);
  await p.close();
  const plain = await open(375, false);
  await plain.goto(origin + '/');
  assert.equal(await plain.locator('nav a:visible').count(), 6);
  await plain.close();
  assert.deepEqual(errors, []);
  console.log(
    'Navegación, idiomas, iconos, salto, impresión, movimiento reducido y acceso sin JS correctos',
  );
} finally {
  if (errors.length) console.error(errors.slice(0, 4));
  await browser.close();
}

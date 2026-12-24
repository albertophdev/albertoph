import { scene, size } from './scene.js';
import { animateIcon } from './icons.js';
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const compact = matchMedia('(max-width:1030px)');
let lifetime, previous;
const curves = 'cubic-bezier(.2,.75,.22,1)';
const current = () => document.querySelector('#sections [aria-current]')?.dataset.id;
document.addEventListener('astro:before-swap', () => {
  previous = {
    id: current(),
    top: scrollY,
    colors: ['--surface', '--accent-light', '--accent-dark'].map((key) =>
      getComputedStyle(document.documentElement).getPropertyValue(key).trim(),
    ),
  };
  lifetime?.abort();
});
// Asociar los controles al nuevo DOM antes de mostrar el menú compacto.
document.addEventListener('astro:after-swap', mount);
document.addEventListener('astro:page-load', () => {
  if (!lifetime || lifetime.signal.aborted) mount();
});
function mount() {
  lifetime = new AbortController();
  const { signal } = lifetime;
  document.documentElement.classList.add('interactive');
  const header = document.querySelector('.masthead');
  const menu = header.querySelector('.menu');
  const logo = header.querySelector('.signature svg');
  const close = () => openMenu(false);
  function openMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? menu.dataset.close : menu.dataset.open);
  }
  menu.addEventListener('click', () => openMenu(menu.getAttribute('aria-expanded') !== 'true'), {
    signal,
  });
  document.addEventListener(
    'pointerdown',
    (event) => {
      if (!header.contains(event.target)) close();
    },
    { signal },
  );
  header.addEventListener(
    'focusout',
    (event) => {
      if (!header.contains(event.relatedTarget)) close();
    },
    { signal },
  );
  header.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        close();
        menu.focus();
      }
    },
    { signal },
  );
  header.querySelector('nav').addEventListener('click', close, { signal });
  // Al entrar en móvil el evento puede llegar después de la primera pulsación.
  compact.addEventListener(
    'change',
    (event) => {
      if (!event.matches) close();
    },
    { signal },
  );
  for (const control of document.querySelectorAll('a,button,summary')) {
    const icon = control.querySelector('svg[data-icon]');
    if (!icon) continue;
    const play = () => {
      if (!preference.matches) animateIcon(icon);
    };
    control.addEventListener('pointerenter', play, { signal });
    control.addEventListener('focus', play, { signal });
  }
  function motion() {
    if (preference.matches || document.hidden) {
      logo.pauseAnimations();
      document.body.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    } else logo.unpauseAnimations();
  }
  preference.addEventListener('change', motion, { signal });
  document.addEventListener('visibilitychange', motion, { signal });
  motion();
  scene(signal, preference);
  if (!preference.matches) {
    if (previous && previous.id !== current() && !compact.matches && previous.top < 50 && scrollY < 50)
      jump(previous, signal);
    const reveal = (el, i, transform) =>
      el.animate(
        [
          { opacity: 0, transform },
          { opacity: 1, transform: 'none' },
        ],
        {
          duration: transform.includes('X') ? 500 : 520,
          delay: i * (transform.includes('X') ? 65 : 55),
          easing: curves,
          fill: 'backwards',
        },
      );
    document
      .querySelectorAll('[data-enter]')
      .forEach((el, i) => reveal(el, i, el.hasAttribute('data-still') ? 'none' : 'translateY(20px)'));
    const observer = new IntersectionObserver((entries) => {
      let index = 0;
      for (const entry of entries)
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          if (!preference.matches && entry.boundingClientRect.top > 0)
            reveal(entry.target, index++, 'translateX(-22px)');
        }
    });
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    signal.addEventListener('abort', () => observer.disconnect());
  }
  previous = null;
  document.querySelector('[data-print]')?.addEventListener('click', () => window.print(), { signal });
  let collapsed = [];
  window.addEventListener(
    'beforeprint',
    () => {
      collapsed = [...document.querySelectorAll('details:not([open])')];
      collapsed.forEach((el) => (el.open = true));
    },
    { signal },
  );
  window.addEventListener('afterprint', () => collapsed.forEach((el) => (el.open = false)), { signal });
  document.querySelectorAll('pre').forEach((block) => {
    const options = block.closest('[data-copy]');
    if (!options) return;
    const button = document.createElement('button');
    button.className = 'action';
    button.textContent = options.dataset.copy;
    button.setAttribute('aria-live', 'polite');
    block.before(button);
    button.addEventListener(
      'click',
      async () => {
        try {
          await navigator.clipboard.writeText(block.textContent);
          button.textContent = options.dataset.copied;
        } catch {
          button.textContent = options.dataset.failed;
        }
        setTimeout(() => (button.textContent = options.dataset.copy), 2400);
      },
      { signal },
    );
  });
}
// El arco usa las posiciones del menú ya maquetado en la página de destino.
function jump(previous, signal) {
  const source = document.querySelector('#sections [data-id="' + previous.id + '"]');
  const end = document.querySelector('#sections [aria-current]');
  if (!source || !end || !source.offsetWidth || !end.offsetWidth) return;
  const canvas = document.querySelector('#jump');
  const [w, h] = size(canvas),
    ctx = canvas.getContext('2d');
  const bounds = canvas.getBoundingClientRect();
  const center = (el) => el.getBoundingClientRect().left + el.offsetWidth / 2 - bounds.left;
  const from = center(source),
    to = center(end),
    base = end.getBoundingClientRect().bottom - bounds.top - 4;
  const root = document.documentElement;
  const [background, light, dark] = previous.colors;
  root.animate(
    [
      { backgroundColor: background, offset: 0 },
      { backgroundColor: background, offset: 0.18 },
      { backgroundColor: getComputedStyle(root).backgroundColor, offset: 0.81 },
    ],
    500,
  );
  const start = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - start) / 500);
    ctx.clearRect(0, 0, w, h);
    if (t >= 1 || signal.aborted || preference.matches) return;
    const u = (1 - Math.cos(t * Math.PI)) / 2;
    for (let i = 70; i >= 0; i--) {
      const p = u - (Math.min(0.65, u) * i) / 70,
        fade = 1 - i / 70;
      ctx.globalAlpha = fade * Math.min(1, Math.sin(t * Math.PI) * 4);
      ctx.fillStyle = i < 9 ? light : dark;
      ctx.shadowColor = light;
      ctx.shadowBlur = i === 0 ? 14 : 0;
      ctx.beginPath();
      ctx.arc(
        from + (to - from) * p,
        base + 23 * Math.sin(p * Math.PI),
        i === 0 ? 4.6 : 0.2 + 1.6 * fade ** 2,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

export function size(canvas) {
  const { width, height } = canvas.getBoundingClientRect();
  const density = Math.min(2, devicePixelRatio, 4096 / Math.max(1, width, height));
  canvas.width = Math.round(width * density);
  canvas.height = Math.round(height * density);
  canvas.getContext('2d').setTransform(density, 0, 0, density, 0, 0);
  return [width, height];
}
const clocks = new Map();
export async function scene(signal, preference) {
  const id = document.documentElement.dataset.section;
  const home = id === 'home';
  const sky = document.querySelector('#sky');
  const target = document.querySelector(home ? '#sky' : '#motif');
  if (!target || !sky) return;
  const module = home ? await import('./home.js') : await import('./interior.js');
  await document.fonts.ready;
  if (signal.aborted) return;
  let frame,
    last = 0,
    render,
    visible = true,
    tilt = 0,
    goal = 0,
    seconds = clocks.get(id) ?? 0;
  function paint(now) {
    if (signal.aborted) return;
    if (now - last >= 1000 / 200) {
      if (last) seconds += Math.min(80, now - last) / 1000;
      tilt += (goal - tilt) * 0.1;
      render(seconds, tilt);
      last = now;
    }
    frame = requestAnimationFrame(paint);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (!render) return;
    if (preference.matches) render(0, 0);
    else if (visible && !document.hidden) frame = requestAnimationFrame(paint);
  }
  function resize() {
    if (!sky.clientWidth) return;
    render = home ? module.drawHome(sky, size) : module.drawInterior(sky, id, target, size);
    sync();
  }
  const bounds = new ResizeObserver(resize);
  bounds.observe(sky);
  if (home) bounds.observe(document.querySelector('#name'));
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  visibility.observe(target);
  document.addEventListener('visibilitychange', sync, { signal });
  preference.addEventListener('change', sync, { signal });
  if (home)
    window.addEventListener(
      'pointermove',
      (event) => {
        goal = (event.clientY / innerHeight) * 2 - 1;
      },
      { signal },
    );
  signal.addEventListener('abort', () => {
    clocks.set(id, seconds);
    bounds.disconnect();
    visibility.disconnect();
    cancelAnimationFrame(frame);
  });
}

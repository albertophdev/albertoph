import effects from '../config/effects.json';

// Cada control conserva una sola animación por trazado.
export function animateIcon(svg) {
  const id = svg.dataset.icon;
  const { ms } = effects[id];
  const parts = [...svg.children];
  const [first, second, third] = parts;
  svg.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
  const play = (node, frames, offset = 0, origin = '50% 50%') => {
    node.style.transformOrigin = origin;
    node.animate(frames, {
      duration: ms * (1 - offset),
      delay: offset * ms,
      easing: 'cubic-bezier(.33,0,.2,1)',
    });
  };
  const move = (node, steps, origin) => play(node, { transform: ['none', ...steps, 'none'] }, 0, origin);
  const draw = (node, offset = 0, reverse = false) => {
    const length = node.getTotalLength();
    play(
      node,
      {
        strokeDasharray: [length, length],
        strokeDashoffset: [reverse ? -length : length, 0],
        opacity: [0.12, 1],
      },
      offset,
    );
  };
  const flash = (nodes) =>
    nodes.forEach((node, i) => play(node, { opacity: [1, 0.08, 1] }, (0.65 * i) / nodes.length));
  switch (id) {
    case 'house':
      return move(svg, ['translateY(-3px)', 'scale(1.07,.92)'], '50% 90%');
    case 'briefcase-business':
      return move(svg, ['rotate(-13deg)', 'rotate(9deg)'], '50% 18%');
    case 'clock':
      return parts.forEach((p, i) => draw(p, (i * 0.32) / parts.length));
    case 'folder':
      return move(svg, ['rotate(-12deg)']);
    case 'file-text':
      return parts.slice(2).forEach((p, i) => draw(p, i * 0.23, true));
    case 'server':
      return [first, second].forEach((p, i) => move(p, ['translateY(' + (i ? 1.6 : -1.6) + 'px)']));
    case 'download':
      return [first, third].forEach((p) => move(p, ['translateY(-2px)', 'translateY(3px)']));
    case 'mail':
      return move(svg, ['translate(3px,-3px) rotate(-12deg)']);
    case 'arrow-up-right':
      return move(svg, ['translate(3px,-3px)']);
    case 'copy':
      return play(first, { transform: ['translate(-5px,-5px)', 'translate(1px,1px)', 'none'] });
    case 'check':
      return draw(first, 0, true);
    case 'refresh-cw':
      return play(svg, { transform: ['rotate(0deg)', 'rotate(360deg)'] });
    case 'bookmark':
      return play(first, { fill: ['transparent', 'currentColor', 'transparent'] });
    case 'chevron-right':
      return move(svg, ['translateX(4px)']);
    case 'search':
      return move(second, ['scale(1.24)'], '46% 46%');
    case 'external-link':
      return [first, second].forEach((p) => move(p, ['translate(2px,-2px)']));
    case 'x':
      return [first, second].forEach((p, i) => move(p, [i ? 'rotate(-45deg)' : 'rotate(45deg)']));
    case 'code-xml':
      return [first, second].forEach((p, i) => move(p, [i ? 'translateX(-2px)' : 'translateX(2px)']));
    case 'calendar-days':
      return flash(parts.slice(4));
    case 'rss':
      return [first, second].forEach((p, i) => draw(p, i * 0.3));
    case 'activity':
      return draw(first, 0, true);
    case 'cpu':
      return move(parts.at(-1), ['scale(1.55)']);
    case 'database':
      return move(svg, ['scaleY(.75)']);
    case 'monitor':
      return play(first, {
        fill: ['transparent', 'currentColor', 'transparent'],
        fillOpacity: [0, 0.55, 0],
      });
    case 'terminal':
      return play(first, { opacity: [1, 0, 0, 1] });
  }
}

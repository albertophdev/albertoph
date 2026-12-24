// Cada cielo está calculado para su sección. No se repinta durante la lectura.
export function drawInterior(el, id, motif, size) {
  const [w, h] = size(el),
    background = el.getContext('2d'),
    mobile = w <= 760,
    cv = id === 'experience';
  if (!w || !h) return;
  let c = background;
  const tone = getComputedStyle(document.documentElement),
    ink = tone.getPropertyValue('--accent-dark').trim(),
    light = tone.getPropertyValue('--accent-light').trim();
  const tau = Math.PI * 2;
  let seed = id.charCodeAt(0) * 1237;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  function glow(x, y, r, colour, a, ry = r) {
    c.save();
    c.translate(x, y);
    c.scale(r, ry);
    const grad = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    grad.addColorStop(0, colour);
    grad.addColorStop(0.24, colour + '80');
    grad.addColorStop(1, colour + '00');
    c.globalAlpha = a;
    c.fillStyle = grad;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }
  function dot(x, y, r, col, a) {
    c.globalAlpha = a;
    c.fillStyle = col;
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fill();
    c.globalAlpha = 1;
  }
  function star(x, y, r, col = ink) {
    glow(x, y, 16 * r, col, 0.4);
    glow(x, y, 9 * r, light, 0.8, 0.55 * r);
    glow(x, y, 0.6 * r, light, 0.9, 10 * r);
    dot(x, y, r, '#ffffff', 1);
  }
  function path(pts, col, width, a) {
    c.globalAlpha = a;
    c.strokeStyle = col;
    c.lineWidth = width;
    c.beginPath();
    for (const [x, y] of pts) c.lineTo(x, y);
    c.stroke();
    c.globalAlpha = 1;
  }
  c.globalCompositeOperation = 'lighter';
  const x = mobile
    ? cv
      ? w * 0.82
      : w * 0.55
    : w / 2 + Math.min(w * (cv ? 0.125 : 0.253), cv ? 140 : 300);
  const y = cv ? (mobile ? 131 : 206) : mobile ? 169 : Math.min(412, h * 0.46);
  const scale = cv
    ? mobile
      ? 0.31
      : Math.min(1, w / 1260)
    : mobile
      ? Math.min(0.62, w / 540)
      : Math.min(1.15, w / 1190);
  glow(x, y, w * 0.5, ink, 0.065, 430);
  for (let i = 0; i < Math.min(3600, (w * h) / 405); i++) {
    const X = rand() * w,
      Y = rand() * h;
    const dim = mobile ? Y < 260 : cv ? Y < 320 || X < w * 0.19 || X > w * 0.9 : X > w * 0.58;
    dot(X, Y, 0.26 + rand() ** 5 * 0.97, rand() < 0.52 ? ink : light, rand() * (dim ? 0.7 : 0.15));
  }
  // El lienzo animado solo ocupa el área del dibujo.
  const side = 580 * scale;
  Object.assign(motif.style, { width: side + 'px', height: side + 'px', left: x + 'px', top: y + 'px' });
  size(motif);
  const surface = motif.getContext('2d'),
    unit = motif.width / 580;
  const pts = [
    [-214, 34],
    [-127, -22],
    [-71, 3],
    [-34, -31],
    [57, -18],
    [119, 25],
    [46, 63],
    [-71, 3],
  ];
  const rays = Array.from({ length: 500 }, () => [rand(), rand()]);
  const layer = document.createElement('canvas');
  layer.width = layer.height = motif.width;
  c = layer.getContext('2d');
  c.setTransform(unit, 0, 0, unit, 290 * unit, 290 * unit);
  c.globalCompositeOperation = 'lighter';
  if (id === 'now') {
    for (let i = 0; i < 6500; i++) {
      const a = rand() * tau,
        r = 61 + rand() ** 4 * (30 + 82 * rand());
      dot(
        Math.cos(a) * r,
        Math.sin(a) * r,
        0.22 + rand() * 0.82,
        ink,
        (0.48 + 0.32 * Math.sin(5 * a) + 0.17 * Math.sin(a * 19)) * rand() * 0.87,
      );
    }
  } else if (id === 'projects') {
    background.save();
    background.translate(x, y);
    background.scale(scale, scale);
    c = background;
    star(-114, -123, 1.85);
    star(122, 83, 2.15);
    for (let i = 0; i < 10; i++) star(rand() * 440 - 220, rand() * 300 - 150, 0.4 + rand() * 0.6);
    background.restore();
  } else if (id === 'homelab') {
    for (let i = 0; i < 1700; i++) {
      const Y = (rand() - 0.5) * 410;
      dot(
        (rand() + rand() - 1) * (6 + Math.abs(Y) * 0.13),
        Y,
        0.25 + rand() * 0.78,
        light,
        rand() * (1 - Math.abs(Y) / 210) * 0.8,
      );
    }
  }
  c = surface;
  const wave = (t, period) => Math.sin((t * tau) / period),
    cycle = (t, period) => (t / period) % 1;
  return (t) => {
    c.clearRect(0, 0, motif.width, motif.height);
    c.save();
    c.setTransform(unit, 0, 0, unit, 290 * unit, 290 * unit);
    c.globalCompositeOperation = 'lighter';
    if (cv) {
      const u = cycle(t, 12) * 14,
        p = u < 7 ? u : 14 - u;
      path(pts, ink, 1, 0.46);
      function point(v) {
        const j = Math.min(6, Math.floor(v)),
          a = pts[j],
          b = pts[j + 1];
        return [a[0] + (b[0] - a[0]) * (v - j), a[1] + (b[1] - a[1]) * (v - j)];
      }
      for (let j = 0; j < 7; j++) {
        const [X, Y] = pts[j],
          distance = j === 2 ? Math.min(Math.abs(p - 2), Math.abs(p - 7)) : Math.abs(p - j);
        star(
          X,
          Y,
          [1.9, 1.3, 1.6, 2.1, 1.4, 2.5, 1.7][j] *
            (1 + 0.48 * Math.exp(-distance * distance * 13) + 0.11 * wave(t + j, 4)),
        );
      }
      for (let i = 0; i < 40; i++) {
        const v = p + ((u < 7 ? -1 : 1) * i) / 50;
        if (v >= 0 && v <= 7) dot(...point(v), 1.1, light, 1 - i / 40);
      }
      star(...point(p), 1.65);
    } else if (id === 'now') {
      c.rotate(-0.43);
      glow(0, 0, 224, '#ff480e', 0.24 + 0.05 * wave(t, 7));
      c.save();
      c.rotate((t * tau) / 54);
      c.drawImage(layer, -290, -290, 580, 580);
      c.restore();
      for (const r of [62, 102, 161, 205]) {
        c.beginPath();
        c.arc(0, 0, r, 0.12, 6.09);
        c.lineWidth = r === 62 ? 2 : 0.65;
        c.strokeStyle = r === 62 ? '#ffe6b4' : '#ed78484d';
        c.stroke();
      }
      const a = 3.72 + wave(t, 18) * 0.65;
      c.globalCompositeOperation = 'source-over';
      dot(-2 * Math.cos(a), -2 * Math.sin(a), 61, '#110b0f', 1);
      c.globalCompositeOperation = 'lighter';
      glow(62 * Math.cos(a), 62 * Math.sin(a), 82, '#ff5a14', 0.74);
      star(62 * Math.cos(a), 62 * Math.sin(a), 3.7 + 0.35 * wave(t, 4));
      for (const [r, offset, period, sz] of [
        [102, 2.75, 14, 1.4],
        [161, -0.67, 25, 1.85],
        [205, 1.18, 38, 1.1],
      ]) {
        const b = offset + (t * tau) / period;
        star(Math.cos(b) * r, Math.sin(b) * r, sz);
      }
    } else if (id === 'projects') {
      c.rotate(-0.24);
      for (let i = 0; i < 500; i++) {
        const u = i / 500,
          X = 510 * (u - 0.5),
          f = Math.sin(u * Math.PI);
        const Y =
          48 * wave((u * 7) / tau + t / 18, 1) +
          32 * wave((u * 14) / tau - t / 12, 1) +
          18 * Math.cos(u * 22 + (t * tau) / 9);
        const v = 110 + 55 * Math.sin(u * 17 + (t * tau) / 9) + rays[i][0] * 46;
        const grad = c.createLinearGradient(X, Y - v, X, Y + 50);
        grad.addColorStop(0, '#8051ff00');
        grad.addColorStop(0.56, '#9b69ff39');
        grad.addColorStop(0.78, '#64ffccaa');
        grad.addColorStop(1, '#44eda600');
        c.globalAlpha = f * f * (0.32 + 0.54 * rays[i][1]) * (0.84 + 0.16 * wave(t + u * 5, 6));
        c.fillStyle = grad;
        c.fillRect(X, Y - v, 1.3, v + 50);
      }
    } else if (id === 'blog') {
      c.rotate(-0.69);
      for (const [Y, L, R, delay, period] of [
        [-78, 158, 1.3, 0.52, 5.7],
        [0, 310, 2.5, 0.65, 7.2],
        [59, 160, 1.4, 0.33, 4.8],
        [101, 72, 0.9, 0.72, 8.1],
      ]) {
        const u = (cycle(t, period) + delay) % 1,
          X = 176 - 415 * u;
        const alpha = Math.min(1, u * 5, (1 - u) * 5);
        const len = Math.min(L, 246 - X);
        for (let i = 0; i < 138; i++) {
          const v = i / 138;
          path(
            [
              [X + v * len, Y],
              [X + (v + 0.008) * len, Y],
            ],
            light,
            (1 - v) * R,
            alpha * 0.94 * (1 - v) ** 2,
          );
          dot(X + v * len, Y + (rays[i][0] - 0.5) * 18, 0.65, light, alpha * rays[i][1] * (1 - v));
        }
        star(X, Y, R * alpha + 0.001);
        glow(X + 40, Y, 118, '#80baff', 0.22 * alpha, 15);
      }
    } else {
      const pulse = 0.5 + 0.5 * wave(t, 3.8);
      c.rotate(0.52 + 0.14 * wave(t, 12));
      glow(0, 0, 207, '#00fa9a', 0.09 + 0.08 * pulse);
      for (let i = 0; i < 68; i++) {
        const u = i / 68;
        c.beginPath();
        c.ellipse(0, 0, 36 + 147 * u, 9 + 36 * u, u * 0.09, 0, tau);
        c.strokeStyle = ink;
        c.lineWidth = 0.55;
        c.globalAlpha = (1 - u) * (0.49 + 0.38 * Math.cos(12 * u - (t * tau) / 3.8));
        c.stroke();
      }
      c.globalAlpha = 0.6 + 0.4 * pulse;
      c.drawImage(layer, -290, -290, 580, 580);
      for (let i = 0; i < 160; i++) {
        const u = (rays[i][0] + t / 4) % 1;
        dot((rays[i][1] - 0.5) * (4 + u * 22), u * 203 * (i % 2 ? 1 : -1), 1, light, (1 - u) * 0.74);
      }
      glow(0, 0, 5 + pulse * 3, ink, 0.65, 219);
      glow(0, 0, 111, ink, 0.45 + pulse * 0.26, 12);
      star(0, 0, 3.3 + pulse * 1.6);
    }
    c.restore();
  };
}

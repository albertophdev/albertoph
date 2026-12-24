// La curva se mide sobre la palabra real. La mitad lejana queda detrás de las letras.
export function drawHome(orb, size) {
  const q = (s) => document.querySelector(s),
    ctx = orb.getContext('2d'),
    [w, h] = size(orb);
  const word = q('#name').getBoundingClientRect(),
    cy = word.top - orb.getBoundingClientRect().top + word.height * 0.53;
  const front = q('#trail'),
    fg = front.getContext('2d'),
    name = q('#name');
  size(front);
  let seed = 812;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const pi = Math.PI,
    tau = 2 * pi,
    mobile = w <= 700;
  const r = name.offsetWidth * (mobile ? 0.72 : 0.79);
  const sky = document.createElement('canvas'),
    g = sky.getContext('2d'),
    d = orb.width / w;
  sky.width = orb.width;
  sky.height = orb.height;
  g.scale(d, d);
  function light(c, x, y, rx, ry, col, opacity = 1) {
    c.save();
    c.translate(x, y);
    c.scale(rx, ry);
    const a = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    a.addColorStop(0, col);
    a.addColorStop(0.24, col + '9c');
    a.addColorStop(1, col + '00');
    c.globalAlpha = opacity;
    c.fillStyle = a;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }
  function star(c, x, y, s) {
    light(c, x, y, s * 9, s * 9, '#8362ff', 0.6);
    light(c, x, y, s * 6, s * 0.62, '#d7caff');
    light(c, x, y, s * 0.52, s * 7, '#ebdcff');
    c.fillStyle = '#fffbff';
    c.beginPath();
    c.arc(x, y, s * 0.7, 0, tau);
    c.fill();
  }
  const horizon = h - (mobile ? 85 : 106);
  g.globalCompositeOperation = 'lighter';
  light(g, w * 0.5, cy, w * 0.63, h * 0.61, '#361677', 0.44);
  light(g, w * 0.85, h * 0.43, w * 0.34, h * 0.6, '#33227c', 0.48);
  // La nube de polvo atraviesa la cabecera y baja hasta el horizonte.
  for (let i = 0; i < 2000; i++) {
    const u = random(),
      x = u * w,
      y = h * (0.84 - 0.68 * u + 0.095 * Math.sin(7 * u)) + (random() + random() - 1) * h * 0.38;
    const radius = (0.02 + 0.1 * random()) * Math.min(1150, w);
    light(
      g,
      x,
      y,
      radius,
      radius * 0.65,
      i % 3 ? '#7931db' : '#2d4dff',
      (0.002 + 0.009 * random()) * (0.14 + Math.abs(0.5 - u) * 2),
    );
  }
  for (let i = 0; i < Math.min(6200, (w * h) / 220); i++) {
    const x = random() * w,
      y = random() * h,
      s = 0.32 + Math.pow(random(), 8) * 1.48;
    g.globalAlpha = (0.13 + random() * 0.7) * (0.3 + Math.min(0.7, Math.abs(0.5 - x / w) * 2));
    g.fillStyle = ['#a88dff', '#efeaff', '#7995f7'][i % 3];
    g.fillRect(x, y, s, s);
  }
  g.globalAlpha = 1;
  for (const [x, y, s] of [
    [0.14, 0.28, 1.9],
    [mobile ? 0.94 : 0.87, 0.55, 1.7],
    [0.78, 0.18, 1.1],
    [0.12, 0.68, 1.1],
    [0.94, 0.34, 0.9],
    [0.29, 0.17, 0.9],
    [0.25, 0.62, 0.9],
    [0.7, 0.74, 1.2],
  ])
    star(g, x * w, y * h, s);
  const curvature = Math.min(110, w * 0.09);
  const edge = (x) => horizon + curvature * ((x / w) * 2 - 1) ** 2;
  function arc() {
    g.beginPath();
    g.moveTo(-2, edge(-2));
    g.quadraticCurveTo(w * 0.5, horizon - curvature * (1 + 4 / w) ** 2, w + 2, edge(w + 2));
  }
  for (const [width, col, a] of [
    [180, '#4920b1', 0.08],
    [115, '#6431ed', 0.12],
    [60, '#5832e3', 0.21],
    [27, '#794aff', 0.34],
    [9, '#a37bff', 0.51],
    [2, '#efe6ff', 1],
  ]) {
    g.save();
    g.filter = 'blur(' + Math.max(0.3, width * 0.31) + 'px)';
    arc();
    g.lineWidth = width;
    g.strokeStyle = col;
    g.globalAlpha = a;
    g.stroke();
    g.restore();
  }
  const sun = w * 0.32,
    sy = edge(sun);
  light(g, sun, sy, w * 0.34, 115, '#8e51ff', 0.57);
  light(g, sun, sy, 140, 26, '#d998ff', 0.83);
  g.globalCompositeOperation = 'source-over';
  arc();
  g.lineTo(w + 2, h);
  g.lineTo(-2, h);
  g.fillStyle = '#080712';
  g.fill();
  g.globalCompositeOperation = 'lighter';
  g.save();
  g.clip();
  light(g, w * 0.5, horizon, w * 0.72, 88, '#30186e', 0.58);
  for (let i = 0; i < 9500; i++) {
    const x = random() * w,
      t = random() ** 3;
    g.fillStyle = '#9566ff';
    g.globalAlpha = 0.16 * (1 - t) * random();
    g.fillRect(x, edge(x) + t * 60, random() * 2, 0.8);
  }
  g.restore();
  arc();
  g.lineWidth = 1;
  g.strokeStyle = '#e7d4ff';
  g.stroke();
  light(g, sun, sy, 90, 3, '#ffecff');
  light(g, sun, sy, 22, 10, '#ffcfff');
  star(g, sun, sy, 2.4);
  const dust = Array.from({ length: 460 }, () => [random(), random() - 0.5, random(), random() * tau]);
  return (time, tilt) => {
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(sky, 0, 0, w, h);
    fg.clearRect(0, 0, w, h);
    const angle = -0.185 + tilt * 0.115,
      head = 0.45 - (time * tau) / 16.5;
    const position = (t, off = 0) => [r * Math.cos(t), r * 0.167 * Math.sin(t) + off];
    for (const [c, near] of [
      [ctx, false],
      [fg, true],
    ]) {
      c.save();
      c.translate(w / 2, cy);
      c.rotate(angle);
      c.globalCompositeOperation = 'lighter';
      c.beginPath();
      c.ellipse(0, 0, r, r * 0.167, 0, near ? 0 : pi, near ? pi : tau);
      c.strokeStyle = near ? '#b998ff88' : '#9d82ff55';
      c.lineWidth = 0.85;
      c.stroke();
      for (let j = 178; j >= 0; j--) {
        const u = j / 178,
          t = head + u * 2.7;
        if (Math.sin(t) > 0 !== near) continue;
        const [x, y] = position(t),
          [X, Y] = position(t + 0.018);
        const lum = (1 - u) ** 1.85 * (0.68 + 0.3 * Math.sin(t));
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(X, Y);
        for (const [width, col, a] of [
          [18, '#561eff', 0.13],
          [8, '#7435ff', 0.45],
          [3, '#b075ff', 0.92],
          [1.3, '#fffaff', 1],
        ]) {
          c.strokeStyle = col;
          c.lineWidth = Math.max(0.4, width * (1 - 0.82 * u) * (mobile ? 0.61 : 1));
          c.globalAlpha = a * lum;
          c.stroke();
        }
      }
      for (const [v, b, f, k] of dust) {
        const u = (v + time * 0.11) % 1,
          t = head + u * 2.5;
        if (Math.sin(t) > 0 !== near) continue;
        const [x, y] = position(
          t,
          (b * 46 + Math.sin(k + time) * 7) * Math.sin(u * pi) * Math.min(1, r / 360),
        );
        c.globalAlpha = (1 - u) * f * 0.93;
        c.fillStyle = '#d5bcff';
        c.fillRect(x, y, 0.55 + f, 0.55 + f);
      }
      c.globalAlpha = 1;
      if (Math.sin(head) > 0 === near) {
        const [x, y] = position(head),
          s = mobile ? 0.72 : 1;
        light(c, x, y, 56 * s, 56 * s, '#6822ff', 0.82);
        light(c, x, y, 23 * s, 23 * s, '#c182ff');
        light(c, x, y, 15 * s, 15 * s, '#fff6ff');
        star(c, x, y, 5 * s);
      }
      c.restore();
    }
  };
}

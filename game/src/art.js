// art.js — small canvas drawing primitives shared by every Twinlight scene.
// Everything is procedural shapes: no images, no fonts, no network.

export const W = 560;
export const H = 420;

export function sky(c, top, mid, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bottom);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}

export function circle(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = fill; c.fill();
}

export function ring(c, x, y, r, stroke, width = 3) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = stroke; c.lineWidth = width; c.stroke();
}

export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fillStyle = fill; c.fill();
}

export function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }

export function rr(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill();
}

export function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  c.fillStyle = fill; c.fill();
}

export function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fillStyle = fill; c.fill();
}

export function line(c, x1, y1, x2, y2, stroke, width = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = width; c.lineCap = 'round'; c.stroke();
}

export function cloud(c, x, y, s, fill = 'rgba(255,255,255,.92)') {
  ellipse(c, x, y, 34 * s, 15 * s, fill);
  ellipse(c, x - 24 * s, y + 5 * s, 24 * s, 12 * s, fill);
  ellipse(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, fill);
  ellipse(c, x + 2 * s, y - 10 * s, 24 * s, 14 * s, fill);
}

export function bird(c, x, y, s, stroke = '#33415c') {
  c.beginPath();
  c.arc(x - 8 * s, y, 8 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.arc(x + 8 * s, y, 8 * s, Math.PI * 1.05, Math.PI * 1.85);
  c.strokeStyle = stroke; c.lineWidth = 2.4 * s; c.lineCap = 'round'; c.stroke();
}

export function sun(c, x, y, r, core = '#ffd166', glow = 'rgba(255,209,102,.35)') {
  circle(c, x, y, r * 1.9, glow);
  circle(c, x, y, r * 1.35, 'rgba(255,209,102,.45)');
  circle(c, x, y, r, core);
  circle(c, x - r * 0.3, y - r * 0.3, r * 0.35, 'rgba(255,255,255,.55)');
}

export function star(c, x, y, r, fill = '#fff3b0') {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
}

export function tree(c, x, y, s, leaf = '#2d9d6e', leaf2 = '#57cc8f', trunk = '#7a4a2b') {
  rect(c, x - 5 * s, y - 52 * s, 10 * s, 52 * s, trunk);
  circle(c, x, y - 86 * s, 38 * s, leaf);
  circle(c, x - 30 * s, y - 62 * s, 27 * s, leaf2);
  circle(c, x + 30 * s, y - 62 * s, 27 * s, leaf);
  circle(c, x - 12 * s, y - 100 * s, 15 * s, 'rgba(255,255,255,.18)');
}

export function pine(c, x, y, s, col = '#1f6f54') {
  rect(c, x - 4 * s, y - 18 * s, 8 * s, 18 * s, '#6b4226');
  tri(c, x - 30 * s, y - 14 * s, x + 30 * s, y - 14 * s, x, y - 66 * s, col);
  tri(c, x - 24 * s, y - 44 * s, x + 24 * s, y - 44 * s, x, y - 92 * s, col);
  tri(c, x - 17 * s, y - 72 * s, x + 17 * s, y - 72 * s, x, y - 114 * s, col);
}

export function lamp(c, x, y, s, lit = true, post = '#2f3e55') {
  line(c, x, y, x, y - 74 * s, post, 5 * s);
  line(c, x, y - 74 * s, x + 16 * s, y - 74 * s, post, 4 * s);
  if (lit) circle(c, x + 18 * s, y - 66 * s, 17 * s, 'rgba(255,214,120,.35)');
  circle(c, x + 18 * s, y - 66 * s, 8 * s, lit ? '#ffe29a' : '#9fb3c8');
  tri(c, x + 7 * s, y - 72 * s, x + 29 * s, y - 72 * s, x + 18 * s, y - 84 * s, post);
}

export function house(c, x, y, w, h, wall, roof, opts = {}) {
  rect(c, x, y - h, w, h, wall);
  tri(c, x - 8, y - h, x + w + 8, y - h, x + w / 2, y - h - w * 0.34, roof);
  const cols = opts.cols ?? 2, rows = opts.rows ?? 2;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const wx = x + 12 + i * ((w - 24) / Math.max(1, cols - 1 || 1)) - (cols === 1 ? 0 : 0);
    const wy = y - h + 16 + j * 34;
    if (opts.skipWindow && opts.skipWindow[0] === i && opts.skipWindow[1] === j) continue;
    const lit = opts.lit && opts.lit.includes(i + ',' + j);
    rr(c, cols === 1 ? x + w / 2 - 10 : wx - 9, wy, 18, 22, 3, lit ? '#ffd97a' : (opts.glass || '#bfe6f5'));
    line(c, (cols === 1 ? x + w / 2 : wx), wy, (cols === 1 ? x + w / 2 : wx), wy + 22, 'rgba(40,60,80,.35)', 2);
  }
  if (opts.door !== false) {
    rr(c, x + w / 2 - 11, y - 40, 22, 40, 8, opts.doorCol || '#7a4a2b');
    circle(c, x + w / 2 + 6, y - 20, 2.6, '#ffd166');
  }
}

export function person(c, x, y, s, shirt, skin = '#f2c29b', hair = '#3a2a20') {
  circle(c, x, y - 44 * s, 9 * s, skin);
  c.beginPath(); c.arc(x, y - 47 * s, 9 * s, Math.PI, Math.PI * 2); c.fillStyle = hair; c.fill();
  rr(c, x - 10 * s, y - 36 * s, 20 * s, 26 * s, 7 * s, shirt);
  line(c, x - 5 * s, y - 11 * s, x - 7 * s, y, '#33415c', 5 * s);
  line(c, x + 5 * s, y - 11 * s, x + 8 * s, y, '#33415c', 5 * s);
  line(c, x - 10 * s, y - 30 * s, x - 18 * s, y - 16 * s, shirt, 5 * s);
  line(c, x + 10 * s, y - 30 * s, x + 18 * s, y - 18 * s, shirt, 5 * s);
}

export function cat(c, x, y, s, fur = '#f4a259') {
  ellipse(c, x, y - 10 * s, 17 * s, 11 * s, fur);
  circle(c, x + 16 * s, y - 20 * s, 10 * s, fur);
  tri(c, x + 8 * s, y - 27 * s, x + 13 * s, y - 38 * s, x + 16 * s, y - 27 * s, fur);
  tri(c, x + 18 * s, y - 27 * s, x + 24 * s, y - 37 * s, x + 26 * s, y - 25 * s, fur);
  c.beginPath(); c.arc(x - 18 * s, y - 16 * s, 12 * s, Math.PI * 0.4, Math.PI * 1.5);
  c.strokeStyle = fur; c.lineWidth = 5 * s; c.lineCap = 'round'; c.stroke();
  circle(c, x + 19 * s, y - 21 * s, 1.8 * s, '#263238');
  line(c, x - 8 * s, y - 18 * s, x - 8 * s, y - 5 * s, 'rgba(120,60,20,.45)', 3 * s);
  line(c, x + 1 * s, y - 19 * s, x + 1 * s, y - 5 * s, 'rgba(120,60,20,.45)', 3 * s);
}

export function flower(c, x, y, s, petal) {
  line(c, x, y, x, y - 16 * s, '#2d9d6e', 3 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    circle(c, x + Math.cos(a) * 7 * s, y - 20 * s + Math.sin(a) * 7 * s, 6 * s, petal);
  }
  circle(c, x, y - 20 * s, 5 * s, '#ffd166');
}

export function bunting(c, x1, y1, x2, y2, sag, cols, flipIndex = -1, flipCol = '#ffffff') {
  const n = 9;
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  c.strokeStyle = 'rgba(40,50,70,.55)'; c.lineWidth = 2; c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    tri(c, px - 11, py, px + 11, py, px, py + 24, i === flipIndex ? flipCol : cols[i % cols.length]);
  }
}

export function boat(c, x, y, s, hull, sail, flagCol = null) {
  poly(c, [[x - 52 * s, y], [x + 52 * s, y], [x + 36 * s, y + 24 * s], [x - 34 * s, y + 24 * s]], hull);
  rect(c, x - 52 * s, y - 6 * s, 104 * s, 8 * s, 'rgba(255,255,255,.75)');
  line(c, x, y, x, y - 96 * s, '#6b4226', 4 * s);
  tri(c, x + 4 * s, y - 92 * s, x + 4 * s, y - 12 * s, x + 44 * s, y - 12 * s, sail);
  tri(c, x - 4 * s, y - 84 * s, x - 4 * s, y - 12 * s, x - 34 * s, y - 12 * s, 'rgba(255,255,255,.92)');
  if (flagCol) tri(c, x, y - 96 * s, x, y - 82 * s, x + 24 * s, y - 89 * s, flagCol);
  circle(c, x - 24 * s, y + 11 * s, 5 * s, '#fff7e0');
  circle(c, x, y + 11 * s, 5 * s, '#fff7e0');
  circle(c, x + 24 * s, y + 11 * s, 5 * s, '#fff7e0');
}

export function waves(c, y0, col = 'rgba(255,255,255,.5)') {
  c.strokeStyle = col; c.lineWidth = 2.4; c.lineCap = 'round';
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 7; i++) {
      const x = 24 + i * 82 + (row % 2) * 36, y = y0 + row * 22;
      c.beginPath(); c.arc(x, y, 17, Math.PI * 1.08, Math.PI * 1.72); c.stroke();
    }
  }
}

export function grassTufts(c, y, col = '#3fae6a') {
  c.strokeStyle = col; c.lineWidth = 2.4; c.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const x = 14 + i * 21 + ((i * 37) % 11);
    c.beginPath();
    c.moveTo(x, y + ((i * 13) % 16)); c.lineTo(x - 4, y - 9 + ((i * 13) % 16));
    c.moveTo(x + 4, y + ((i * 13) % 16)); c.lineTo(x + 7, y - 11 + ((i * 13) % 16));
    c.stroke();
  }
}

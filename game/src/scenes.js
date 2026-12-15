// scenes.js — five hand-built Twinlight scenes. Each painter draws the same
// picture twice; the twin panel passes a Set of "changed" difference ids, and
// every difference is a real change in the drawing (removed, recoloured,
// moved or resized), never a hidden overlay.

import {
  W, H, sky, circle, ring, ellipse, rect, rr, tri, poly, line, cloud, bird,
  sun, star, tree, pine, lamp, house, person, cat, flower, bunting, boat,
  waves, grassTufts,
} from './art.js';

// ---------------------------------------------------------------- Harbor Dawn
function paintHarbor(c, ch) {
  sky(c, '#7ec8e3', '#cdeffd', '#fff1cf');
  sun(c, 452, 74, ch.has('sun') ? 21 : 31, ch.has('sun') ? '#ff9e9e' : '#ffd166');
  if (!ch.has('cloud')) cloud(c, 118, 62, 1);
  cloud(c, 300, 44, 0.75);
  cloud(c, 205, 104, 0.55, 'rgba(255,255,255,.75)');
  bird(c, 250, 84, 1); bird(c, 292, 104, 0.8);
  if (!ch.has('bird')) bird(c, 338, 66, 0.9);
  // distant hills + town
  poly(c, [[0, 252], [120, 178], [250, 252]], '#8fd0b2');
  poly(c, [[180, 252], [330, 164], [470, 252]], '#74bd9c');
  house(c, 26, 258, 62, 58, '#fff3d6', '#e2725b', { rows: 1 });
  house(c, 98, 258, 54, 74, '#ffe0e6', '#7c5cbf', { rows: 2, door: false });
  house(c, 330, 258, 58, 64, '#e3f2fd', '#e2725b', { rows: 1 });
  tree(c, 176, 262, 0.8); pine(c, 300, 262, 0.85); tree(c, 408, 262, 0.7, '#3fae6a', '#74c69d');
  // lighthouse
  const lx = 492;
  poly(c, [[lx - 20, 262], [lx + 20, 262], [lx + 13, 150], [lx - 13, 150]], '#ffffff');
  poly(c, [[lx - 18, 228], [lx + 18, 228], [lx + 16, 202], [lx - 16, 202]], ch.has('stripe') ? '#2a9d8f' : '#e63946');
  poly(c, [[lx - 15, 182], [lx + 15, 182], [lx + 14, 160], [lx - 14, 160]], '#e63946');
  rect(c, lx - 16, 132, 32, 20, '#33415c');
  circle(c, lx, 142, 7, '#ffe29a');
  tri(c, lx - 20, 132, lx + 20, 132, lx, 112, '#e63946');
  if (!ch.has('beam')) poly(c, [[lx - 8, 140], [lx - 118, 104], [lx - 118, 158]], 'rgba(255,226,154,.38)');
  rr(c, lx - 8, 236, 16, 26, 7, '#33415c');
  // sea
  rect(c, 0, 262, W, H - 262, '#2a9dbe');
  rect(c, 0, 262, W, 10, '#57c4dc');
  ellipse(c, 452, 300, 44, 8, 'rgba(255,209,102,.5)');
  ellipse(c, 452, 332, 30, 6, 'rgba(255,209,102,.4)');
  waves(c, 292);
  boat(c, 150, 316, 1, '#b5533c', ch.has('sail') ? '#2a9d8f' : '#e63946',
    ch.has('flag') ? null : '#ffd166');
  boat(c, 372, 336, 0.72, '#38618c', '#f4f1de', '#e63946');
  boat(c, 66, 352, 0.5, '#7c5cbf', '#ffd166', null);
  // dock
  rect(c, 0, 384, W, 36, '#a9714b');
  for (let i = 0; i < 12; i++) rect(c, i * 48, 384, 3, 36, 'rgba(90,55,30,.5)');
  rect(c, 0, 384, W, 6, '#c08a5e');
  if (!ch.has('barrel')) {
    rr(c, 452, 350, 30, 36, 6, '#8a5a33');
    rect(c, 452, 360, 30, 5, '#5d3d22'); rect(c, 452, 374, 30, 5, '#5d3d22');
  }
  rr(c, 492, 358, 34, 28, 3, '#c98d54');
  line(c, 492, 358, 526, 386, '#8a5a33', 3); line(c, 526, 358, 492, 386, '#8a5a33', 3);
  person(c, 250, 392, 0.95, '#e9c46a');
  cat(c, 306, 396, 0.9, ch.has('cat') ? '#5b5f97' : '#f4a259');
  lamp(c, 24, 396, 0.9, false);
}

// --------------------------------------------------------------- Café Lantern
function paintCafe(c, ch) {
  sky(c, '#f7c8a0', '#fde8d7', '#fff6e8');
  sun(c, 66, 62, 26, '#ffb26b');
  cloud(c, 430, 54, 0.85); cloud(c, 250, 38, 0.6, 'rgba(255,255,255,.8)');
  bird(c, 330, 82, 0.85); bird(c, 372, 98, 0.7);
  // neighbouring buildings
  house(c, 6, 330, 86, 190, '#f2d5c4', '#b5533c', { cols: 2, rows: 3, door: false });
  house(c, 462, 330, 90, 205, '#d9e6f2', '#5b5f97', { cols: 2, rows: 3, door: false,
    skipWindow: ch.has('window') ? [1, 1] : null });
  // café block
  rect(c, 120, 118, 320, 212, '#fff8ec');
  tri(c, 108, 118, 452, 118, 280, 58, '#c1553b');
  rect(c, 268, 70, 22, 34, '#a9714b'); // chimney
  if (!ch.has('smoke')) { circle(c, 282, 58, 9, 'rgba(255,255,255,.85)'); circle(c, 292, 42, 12, 'rgba(255,255,255,.7)'); }
  // sign
  rr(c, 196, 128, 168, 36, 10, '#5b3a29');
  c.fillStyle = '#ffd97a'; c.font = 'bold 21px Georgia, serif'; c.textAlign = 'center';
  c.fillText('CAFÉ LANTERN', 280, 153);
  // awning
  const awn = ch.has('awning') ? ['#2a9d8f', '#ffffff'] : ['#e63946', '#ffffff'];
  for (let i = 0; i < 10; i++) {
    poly(c, [[128 + i * 31, 186], [159 + i * 31, 186], [152 + i * 31, 214], [135 + i * 31, 214]], awn[i % 2]);
  }
  // windows with curtains + interior silhouettes
  for (const wx of [146, 330]) {
    rr(c, wx, 222, 84, 86, 8, '#bfe6f5');
    tri(c, wx, 222, wx + 26, 222, wx, 308, ch.has('curtain') && wx === 146 ? '#7c5cbf' : '#f4a259');
    tri(c, wx + 84, 222, wx + 58, 222, wx + 84, 308, '#f4a259');
    line(c, wx + 42, 222, wx + 42, 308, 'rgba(90,60,40,.5)', 3);
  }
  // cake stand in right window: slices
  ellipse(c, 372, 292, 26, 6, '#ffffff');
  const slices = ch.has('cake') ? 2 : 3;
  for (let i = 0; i < slices; i++) {
    tri(c, 354 + i * 16, 290, 368 + i * 16, 290, 361 + i * 16, 272, '#f28bb4');
    circle(c, 361 + i * 16, 270, 4, '#e63946');
  }
  // door + hanging plant
  rr(c, 256, 224, 48, 106, 10, '#7a4a2b');
  rr(c, 264, 234, 32, 44, 6, '#ffe9b8');
  circle(c, 296, 288, 3.4, '#ffd166');
  if (!ch.has('plant')) {
    line(c, 238, 196, 238, 222, '#5d3d22', 2);
    circle(c, 238, 236, 16, '#2d9d6e'); circle(c, 226, 246, 11, '#57cc8f'); circle(c, 250, 246, 11, '#2d9d6e');
    flower(c, 238, 244, 0.55, '#f28bb4');
  }
  // street + terrace
  rect(c, 0, 330, W, 90, '#cbb8a6');
  for (let i = 0; i < 9; i++) rect(c, i * 64, 330, 3, 90, 'rgba(120,95,75,.35)');
  // table, umbrella, cups
  line(c, 178, 392, 178, 330, '#5d3d22', 4);
  tri(c, 116, 338, 240, 338, 178, 292, ch.has('umbrella') ? '#7c5cbf' : '#2a9d8f');
  for (let i = 0; i < 5; i++) line(c, 178, 296, 128 + i * 25, 336, 'rgba(255,255,255,.55)', 2);
  ellipse(c, 178, 368, 40, 9, '#ffffff');
  rect(c, 174, 368, 8, 26, '#8a8f98');
  rr(c, 152, 354, 16, 12, 3, '#e63946'); rr(c, 190, 354, 16, 12, 3, '#38618c');
  if (!ch.has('steam')) {
    c.strokeStyle = 'rgba(120,130,145,.8)'; c.lineWidth = 2.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(160, 348); c.quadraticCurveTo(154, 338, 160, 330); c.stroke();
    c.beginPath(); c.moveTo(198, 348); c.quadraticCurveTo(192, 338, 198, 330); c.stroke();
  }
  person(c, 128, 404, 0.95, '#38618c');
  person(c, 398, 404, 0.95, '#e9c46a', '#c68642', '#1f1a17');
  cat(c, 452, 404, 0.95, ch.has('cat') ? '#3d405b' : '#f4a259');
  lamp(c, 36, 402, 1, ch.has('lamp') ? false : true);
  flower(c, 330, 410, 0.9, '#f28bb4'); flower(c, 352, 412, 0.8, '#e63946');
}

// ------------------------------------------------------------- Garden Market
function paintGarden(c, ch) {
  sky(c, '#8fd8f2', '#d8f6e3', '#fffbe8');
  sun(c, 500, 58, 27);
  cloud(c, 110, 56, 0.95); cloud(c, 320, 40, 0.65, 'rgba(255,255,255,.85)');
  bird(c, 210, 86, 0.85);
  poly(c, [[0, 240], [160, 168], [330, 240]], '#9ad6a5');
  poly(c, [[300, 240], [450, 178], [560, 240]], '#83c995');
  // big apple tree
  tree(c, 84, 318, 1.35, '#2d9d6e', '#57cc8f');
  const apples = ch.has('apples') ? [[60, 216], [108, 204], [84, 244]] :
    [[60, 216], [108, 204], [84, 244], [44, 248], [122, 238], [92, 188]];
  for (const [ax, ay] of apples) { circle(c, ax, ay, 6, '#e63946'); circle(c, ax - 2, ay - 2, 2, '#ffb3ba'); }
  pine(c, 500, 300, 1.05);
  tree(c, 446, 306, 0.85, '#3fae6a', '#74c69d');
  // ground + path
  rect(c, 0, 300, W, 120, '#7cc96f');
  poly(c, [[238, 420], [330, 420], [302, 306], [268, 306]], '#ecd9ae');
  grassTufts(c, 404);
  // market stall
  rect(c, 176, 252, 8, 66, '#7a4a2b'); rect(c, 356, 252, 8, 66, '#7a4a2b');
  const canopy = ch.has('canopy') ? ['#f4a259', '#ffffff'] : ['#e9c46a', '#ffffff'];
  for (let i = 0; i < 7; i++) {
    poly(c, [[164 + i * 30, 252], [194 + i * 30, 252], [188 + i * 30, 222], [170 + i * 30, 222]], canopy[i % 2]);
  }
  rr(c, 184, 292, 172, 30, 4, '#a9714b');
  // crates of produce
  const crateCols = ['#e63946', '#f4a259', '#ffd166'];
  for (let k = 0; k < 3; k++) {
    rr(c, 192 + k * 56, 268, 48, 26, 3, '#c98d54');
    for (let i = 0; i < 4; i++) circle(c, 202 + k * 56 + i * 11, 266, 6.5, crateCols[(k + i) % 3]);
  }
  if (!ch.has('sign')) {
    rr(c, 238, 196, 64, 24, 6, '#5b3a29');
    c.fillStyle = '#ffd97a'; c.font = 'bold 14px Georgia, serif'; c.textAlign = 'center';
    c.fillText('FRESH', 270, 213);
  }
  person(c, 270, 356, 0.9, '#7c5cbf');
  person(c, 402, 368, 0.95, '#e2725b', '#8d5524', '#14100d');
  // kite
  if (!ch.has('kite')) {
    poly(c, [[392, 66], [420, 96], [392, 132], [364, 96]], '#e63946');
    poly(c, [[392, 66], [420, 96], [392, 96]], '#ffd166');
    c.strokeStyle = 'rgba(60,70,90,.6)'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(392, 132); c.quadraticCurveTo(404, 210, 402, 322); c.stroke();
    tri(c, 398, 168, 410, 176, 398, 184, '#2a9d8f');
    tri(c, 402, 216, 414, 224, 402, 232, '#7c5cbf');
  }
  // fence
  for (let i = 0; i < 6; i++) {
    const fx = 18 + i * 26;
    if (ch.has('picket') && i === 3) continue;
    poly(c, [[fx, 352], [fx + 14, 352], [fx + 14, 392], [fx, 392]], '#f4f1de');
    tri(c, fx, 352, fx + 14, 352, fx + 7, 340, '#f4f1de');
  }
  rect(c, 12, 362, 158, 6, '#e8e2cc'); rect(c, 12, 380, 158, 6, '#e8e2cc');
  // bench + cushion
  rect(c, 428, 356, 96, 10, '#8a5a33'); rect(c, 428, 332, 96, 9, '#8a5a33');
  rect(c, 434, 366, 8, 26, '#5d3d22'); rect(c, 510, 366, 8, 26, '#5d3d22');
  rr(c, 446, 340, 34, 16, 6, ch.has('cushion') ? '#2a9d8f' : '#e63946');
  // watering can + flowers + butterfly
  if (!ch.has('can')) {
    rr(c, 356, 384, 30, 22, 5, '#38618c');
    poly(c, [[356, 392], [336, 378], [342, 372], [358, 384]], '#38618c');
    c.beginPath(); c.arc(392, 392, 10, -Math.PI / 2, Math.PI / 2);
    c.strokeStyle = '#38618c'; c.lineWidth = 4; c.stroke();
  }
  flower(c, 196, 406, 1, '#f28bb4'); flower(c, 224, 412, 0.85, '#7c5cbf');
  flower(c, 520, 408, 0.95, ch.has('flower') ? '#38618c' : '#e63946');
  flower(c, 148, 410, 0.8, '#ffd166');
  if (!ch.has('butterfly')) {
    ellipse(c, 150, 150, 11, 7, '#b388eb', -0.6); ellipse(c, 172, 150, 11, 7, '#b388eb', 0.6);
    ellipse(c, 161, 152, 3.4, 9, '#3d405b');
  }
  cat(c, 96, 412, 0.85);
}

// --------------------------------------------------------- Night Observatory
function paintNight(c, ch) {
  sky(c, '#141b3d', '#26336b', '#3d4a8a');
  // stars (deterministic scatter)
  for (let i = 0; i < 70; i++) {
    const x = (i * 83 + 29) % W, y = (i * 47 + 13) % 240;
    circle(c, x, y, i % 5 === 0 ? 2.2 : 1.3, 'rgba(255,243,176,.9)');
  }
  // constellation
  const cons = [[96, 70], [140, 48], [186, 74], [228, 52], [262, 88]];
  c.strokeStyle = 'rgba(180,200,255,.55)'; c.lineWidth = 1.6;
  c.beginPath(); cons.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  cons.forEach(([x, y], i) => { if (!(ch.has('constellation') && i === 2)) star(c, x, y, 7); });
  // moon
  circle(c, 470, 72, 44, 'rgba(255,243,176,.18)');
  circle(c, 470, 72, 31, '#fff3b0');
  if (ch.has('moon')) circle(c, 488, 62, 27, '#1b2450');
  circle(c, 458, 62, 5, 'rgba(220,190,120,.6)'); circle(c, 480, 84, 4, 'rgba(220,190,120,.6)');
  // comet
  if (!ch.has('comet')) {
    circle(c, 350, 66, 6, '#ffffff');
    poly(c, [[350, 60], [288, 30], [344, 74]], 'rgba(168,218,255,.65)');
    poly(c, [[350, 62], [306, 44], [346, 72]], 'rgba(255,255,255,.8)');
  }
  poly(c, [[0, 300], [150, 214], [320, 300]], '#232c57');
  poly(c, [[280, 300], [440, 226], [560, 300]], '#1c2450');
  // observatory dome + telescope
  rect(c, 196, 238, 128, 92, '#e8e6f5');
  c.beginPath(); c.arc(260, 240, 66, Math.PI, 0); c.fillStyle = ch.has('dome') ? '#e2725b' : '#8ecae6'; c.fill();
  poly(c, [[246, 240], [276, 240], [330, 168], [306, 154]], '#d9d9d9');
  poly(c, [[306, 154], [330, 168], [322, 178], [300, 164]], '#33415c');
  circle(c, 316, 160, 9, '#ffd97a');
  rr(c, 244, 282, 32, 48, 12, '#5b3a29');
  rr(c, 212, 256, 20, 24, 4, '#ffd97a'); rr(c, 290, 256, 20, 24, 4, '#ffd97a');
  // village houses
  house(c, 36, 336, 76, 76, '#f2d5c4', '#7c5cbf', { rows: 2, lit: ch.has('windows') ? ['0,0'] : ['0,0', '1,1'] });
  house(c, 420, 336, 84, 88, '#d9e6f2', '#b5533c', { rows: 2, lit: ['0,1', '1,0'] });
  pine(c, 140, 340, 1.15, '#173f35'); pine(c, 386, 342, 1.0, '#173f35'); pine(c, 528, 338, 0.9, '#173f35');
  // owl on branch
  line(c, 118, 268, 168, 258, '#5d3d22', 6);
  if (!ch.has('owl')) {
    ellipse(c, 146, 244, 15, 19, '#a9714b');
    circle(c, 140, 236, 6.5, '#fff3d6'); circle(c, 152, 236, 6.5, '#fff3d6');
    circle(c, 140, 236, 3, '#263238'); circle(c, 152, 236, 3, '#263238');
    tri(c, 143, 242, 149, 242, 146, 247, '#f4a259');
    tri(c, 133, 226, 140, 216, 142, 228, '#a9714b'); tri(c, 159, 226, 152, 216, 150, 228, '#a9714b');
  }
  // ground, path, lanterns
  rect(c, 0, 330, W, 90, '#1e2a52');
  poly(c, [[240, 420], [320, 420], [292, 334], [264, 334]], '#4a568f');
  const lanterns = ch.has('lanterns') ? [70, 486] : [70, 180, 486];
  for (const lx of lanterns) lamp(c, lx, 404, 0.95, true, '#101736');
  person(c, 352, 402, 0.95, '#e9c46a', '#f2c29b', '#14100d');
  cat(c, 398, 408, 0.85, '#3d405b');
  // string lights between pines
  bunting(c, 140, 252, 386, 262, 16, ['#ffd166', '#f28bb4', '#8ecae6', '#95d5b2'],
    ch.has('bulb') ? 4 : -1, '#3d405b');
  if (!ch.has('rocket')) {
    poly(c, [[64, 150], [78, 150], [71, 118]], '#f4f1de');
    circle(c, 71, 140, 4.4, '#38618c');
    tri(c, 64, 150, 54, 164, 64, 164, '#e63946'); tri(c, 78, 150, 88, 164, 78, 164, '#e63946');
    tri(c, 66, 164, 76, 164, 71, 182, '#f4a259');
  }
}

// ------------------------------------------------------------ Festival Square
function paintFestival(c, ch) {
  sky(c, '#5b5f97', '#b388eb', '#ffd6a5');
  sun(c, 76, 66, 25, '#ffb26b');
  cloud(c, 300, 48, 0.8, 'rgba(255,235,240,.9)'); cloud(c, 480, 84, 0.6, 'rgba(255,235,240,.75)');
  bird(c, 196, 74, 0.8);
  // ferris wheel
  const fx = 428, fy = 176, fr = 104;
  line(c, fx, fy, fx - 56, 330, '#3d405b', 7); line(c, fx, fy, fx + 56, 330, '#3d405b', 7);
  ring(c, fx, fy, fr, '#f4f1de', 5); ring(c, fx, fy, fr * 0.66, 'rgba(244,241,222,.6)', 3);
  const cabinCols = ['#e63946', '#ffd166', '#2a9d8f', '#f28bb4', '#38618c', '#f4a259', '#7c5cbf', '#95d5b2'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    const px = fx + Math.cos(a) * fr, py = fy + Math.sin(a) * fr;
    line(c, fx, fy, px, py, 'rgba(244,241,222,.75)', 3);
    if (ch.has('cabin') && i === 3) continue;
    rr(c, px - 15, py - 4, 30, 24, 7, i === 1 && ch.has('cabinCol') ? '#ffffff' : cabinCols[i]);
    rr(c, px - 9, py + 1, 18, 10, 3, 'rgba(255,255,255,.75)');
  }
  circle(c, fx, fy, 13, '#ffd166'); star(c, fx, fy, 8, '#e63946');
  // tents
  for (const [tx, colA] of [[28, '#e63946'], [196, '#2a9d8f']]) {
    for (let i = 0; i < 5; i++) {
      const stripe = i % 2 ? '#ffffff' : (tx === 28 && ch.has('tent') ? '#38618c' : colA);
      poly(c, [[tx + i * 26, 330], [tx + 26 + i * 26, 330], [tx + 65, 226]], stripe);
    }
    tri(c, tx + 48, 330, tx + 82, 330, tx + 65, 278, '#3d2c29');
    line(c, tx + 65, 226, tx + 65, 200, '#3d405b', 3);
    if (!(tx === 196 && ch.has('tentflag'))) {
      tri(c, tx + 65, 200, tx + 65, 214, tx + 90, 207, tx === 28 ? '#ffd166' : '#e63946');
    }
  }
  // bunting across the square
  bunting(c, 20, 120, 300, 96, 20, ['#e63946', '#ffd166', '#2a9d8f', '#f28bb4'],
    ch.has('flag') ? 3 : -1, '#3d405b');
  bunting(c, 300, 96, 548, 128, 18, ['#f4a259', '#8ecae6', '#95d5b2', '#ffd166']);
  // banner
  if (!ch.has('banner')) {
    rr(c, 120, 140, 120, 34, 8, '#fff3d6');
    c.fillStyle = '#b5533c'; c.font = 'bold 19px Georgia, serif'; c.textAlign = 'center';
    c.fillText('★ FESTIVAL ★', 180, 163);
  }
  // ground + stalls + crowd
  rect(c, 0, 330, W, 90, '#6d597a');
  for (let i = 0; i < 10; i++) ellipse(c, 30 + i * 56, 356 + (i % 3) * 22, 22, 6, 'rgba(255,255,255,.14)');
  rr(c, 300, 306, 74, 30, 4, '#a9714b');
  for (let i = 0; i < 5; i++) circle(c, 312 + i * 14, 302, 7, ['#e63946', '#ffd166', '#95d5b2'][i % 3]);
  person(c, 96, 404, 1, '#ffd166');
  person(c, 150, 408, 0.95, '#2a9d8f', '#8d5524', '#14100d');
  person(c, 262, 402, 1, '#f28bb4', '#f2c29b', '#5b3a29');
  person(c, 492, 406, 0.95, '#38618c', '#c68642', '#1f1a17');
  // balloons
  const balloons = ch.has('balloon') ? [[206, 300, '#e63946'], [232, 288, '#ffd166']] :
    [[206, 300, '#e63946'], [232, 288, '#ffd166'], [219, 272, '#2a9d8f']];
  for (const [bx, by, col] of balloons) {
    ellipse(c, bx, by, 15, 19, col);
    ellipse(c, bx - 5, by - 6, 5, 8, 'rgba(255,255,255,.5)');
    c.strokeStyle = 'rgba(40,40,60,.6)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(bx, by + 19); c.quadraticCurveTo(bx + 6, by + 44, 262 - 40, 372); c.stroke();
  }
  // drum + lamp + cat
  ellipse(c, 340, 386, 24, 10, ch.has('drum') ? '#2a9d8f' : '#e63946');
  rect(c, 316, 386, 48, 22, '#f4f1de');
  ellipse(c, 340, 408, 24, 8, '#d9d9d9');
  line(c, 326, 372, 338, 384, '#8a5a33', 4); line(c, 356, 370, 346, 384, '#8a5a33', 4);
  lamp(c, 24, 406, 1, true, '#2b2140');
  cat(c, 420, 410, 0.9, ch.has('cat') ? '#f4f1de' : '#f4a259');
}

export const LEVELS = [
  {
    id: 'harbor', name: 'Harbor Dawn', sub: 'Boats, a lighthouse and one very smug cat',
    time: 150, paint: paintHarbor,
    diffs: [
      { id: 'sun', x: 452, y: 74, r: 40, label: 'The sun shrank and blushed' },
      { id: 'cloud', x: 118, y: 62, r: 44, label: 'A cloud drifted away' },
      { id: 'bird', x: 338, y: 66, r: 30, label: 'A bird flew off' },
      { id: 'beam', x: 420, y: 130, r: 46, label: 'The lighthouse beam went out' },
      { id: 'stripe', x: 492, y: 215, r: 34, label: 'A lighthouse stripe changed colour' },
      { id: 'sail', x: 168, y: 282, r: 42, label: 'The big sail changed colour' },
      { id: 'flag', x: 162, y: 228, r: 30, label: 'The boat flag vanished' },
      { id: 'cat', x: 306, y: 386, r: 34, label: 'The dock cat changed its coat' },
    ],
  },
  {
    id: 'cafe', name: 'Café Lantern', sub: 'Cake, curtains and a cat with opinions',
    time: 160, paint: paintCafe,
    diffs: [
      { id: 'smoke', x: 288, y: 50, r: 32, label: 'The chimney smoke cleared' },
      { id: 'window', x: 532, y: 186, r: 34, label: 'A neighbour window disappeared' },
      { id: 'awning', x: 280, y: 200, r: 48, label: 'The awning changed colour' },
      { id: 'curtain', x: 160, y: 264, r: 38, label: 'A curtain changed colour' },
      { id: 'cake', x: 372, y: 282, r: 34, label: 'Someone ate a cake slice' },
      { id: 'plant', x: 238, y: 238, r: 32, label: 'The hanging plant is gone' },
      { id: 'umbrella', x: 178, y: 316, r: 46, label: 'The terrace umbrella changed colour' },
      { id: 'steam', x: 179, y: 340, r: 36, label: 'The coffee stopped steaming' },
      { id: 'lamp', x: 54, y: 336, r: 32, label: 'The street lamp went out' },
    ],
  },
  {
    id: 'garden', name: 'Garden Market', sub: 'Apples, a kite and market-day mischief',
    time: 170, paint: paintGarden,
    diffs: [
      { id: 'apples', x: 84, y: 222, r: 50, label: 'Half the apples were picked' },
      { id: 'kite', x: 392, y: 98, r: 42, label: 'The kite escaped' },
      { id: 'butterfly', x: 161, y: 150, r: 32, label: 'The butterfly fluttered away' },
      { id: 'sign', x: 270, y: 208, r: 38, label: 'The FRESH sign fell down' },
      { id: 'canopy', x: 270, y: 238, r: 50, label: 'The stall canopy changed colour' },
      { id: 'picket', x: 103, y: 368, r: 34, label: 'A fence picket is missing' },
      { id: 'cushion', x: 463, y: 348, r: 32, label: 'The bench cushion changed colour' },
      { id: 'can', x: 364, y: 390, r: 36, label: 'The watering can walked off' },
      { id: 'flower', x: 520, y: 392, r: 32, label: 'A flower changed colour' },
    ],
  },
  {
    id: 'night', name: 'Night Observatory', sub: 'Stars, an owl and a very small rocket',
    time: 180, paint: paintNight,
    diffs: [
      { id: 'constellation', x: 186, y: 74, r: 32, label: 'A constellation star went missing' },
      { id: 'moon', x: 470, y: 72, r: 42, label: 'The moon became a crescent' },
      { id: 'comet', x: 330, y: 54, r: 42, label: 'The comet streaked away' },
      { id: 'rocket', x: 71, y: 148, r: 38, label: 'The little rocket launched' },
      { id: 'dome', x: 222, y: 208, r: 42, label: 'The observatory dome changed colour' },
      { id: 'owl', x: 146, y: 242, r: 34, label: 'The owl flew off' },
      { id: 'windows', x: 98, y: 300, r: 38, label: 'A village window went dark' },
      { id: 'bulb', x: 268, y: 286, r: 38, label: 'A string-light bulb went out' },
      { id: 'lanterns', x: 180, y: 356, r: 38, label: 'A path lantern vanished' },
    ],
  },
  {
    id: 'festival', name: 'Festival Square', sub: 'The grand finale — everything sparkles, some of it twice',
    time: 190, paint: paintFestival,
    diffs: [
      { id: 'flag', x: 132, y: 122, r: 36, label: 'A bunting flag went dark' },
      { id: 'banner', x: 180, y: 157, r: 48, label: 'The festival banner came down' },
      { id: 'tent', x: 60, y: 282, r: 46, label: 'A tent changed its stripes' },
      { id: 'tentflag', x: 272, y: 207, r: 32, label: 'A tent flag vanished' },
      { id: 'cabin', x: 332, y: 216, r: 40, label: 'A ferris-wheel cabin is missing' },
      { id: 'cabinCol', x: 467, y: 272, r: 40, label: 'A ferris cabin turned white' },
      { id: 'balloon', x: 219, y: 282, r: 38, label: 'A balloon popped' },
      { id: 'drum', x: 340, y: 392, r: 38, label: 'The drum changed colour' },
      { id: 'cat', x: 420, y: 400, r: 34, label: 'The festival cat changed its coat' },
    ],
  },
];

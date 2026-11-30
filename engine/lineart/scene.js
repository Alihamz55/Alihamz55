// Sehari di Kampung — tes gaya line-art "timeline story" 10 detik.
// Latar diambil dari foto jalan kampung menanjak: jalan berkelok, pohon pisang,
// tiang listrik miring, deretan rumah genteng di atas tembok batu.
import { el, pen, shape, blot, paint, limb, shoe, place, inkDefs, run, f, pt, PEN, PAPER } from './lib/ink.js';
import { gait } from './lib/gait.js';
import { palette, applyPalette, nightTint, rgb, mix } from './lib/daynight.js';
import { spring, seeded, wobble, clamp, smooth, lerp } from './lib/motion.js';

const W = 540, H = 960;
const R = seeded(23);
const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'xMidYMid slice' });
const stage = document.querySelector('#stage');
stage.prepend(svg);
const { defs, filter } = inkDefs(svg, 'k');

// ---------- sky ----------
const grad = el('linearGradient', { id: 'sky', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
const stopTop = el('stop', { offset: 0 }, grad), stopBot = el('stop', { offset: 1 }, grad);
el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#sky)' }, svg);
const stars = el('g', {}, svg);
const starList = Array.from({ length: 46 }, () => {
  const c = el('circle', { cx: f(R(10, 530)), cy: f(R(10, 420)), r: f(R(0.6, 1.4)), fill: '#fff6dc' }, stars);
  return { c, ph: R(0, 6.28), sp: R(1.5, 4) };
});
const moon = el('path', { fill: '#fff4d6' }, svg);
moon.setAttribute('d', 'M432 300 a26 26 0 1 0 22 40 a21 21 0 1 1 -22 -40Z');
const sun = el('circle', { r: 26, fill: '#f6d27a' }, svg);

const scene = el('g', { filter }, svg);

// ---------- distant hills ----------
const hills = paint(scene, '#c9d3c2', 0.7);
hills.setAttribute('d', 'M-10 560 Q40 500 110 512 Q170 470 230 520 Q260 540 300 545 L300 600 L-10 600Z');
const hillsFar = pen(scene, 0.5);
hillsFar.setAttribute('d', 'M-10 520 Q60 470 130 486 Q200 450 260 492');

// ---------- road geometry: centre bezier from near (s=0) to far (s=1) ----------
const P0 = [190, 980], P1 = [250, 790], P2 = [430, 735], P3 = [292, 642];
const bez = (s) => { const u = 1 - s; return [0, 1].map((k) => u * u * u * P0[k] + 3 * u * u * s * P1[k] + 3 * u * s * s * P2[k] + s * s * s * P3[k]); };
const halfW = (s) => lerp(250, 15, Math.pow(s, 0.62));
const edge = (s, side) => {
  const a = bez(Math.max(0, s - 0.01)), b = bez(Math.min(1, s + 0.01)), c = bez(s);
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
  return [c[0] - (dy / l) * halfW(s) * side, c[1] + (dx / l) * halfW(s) * side * 0.35];
};
const N = 40, LEFT = [], RIGHT = [];
for (let i = 0; i <= N; i++) { LEFT.push(edge(i / N, -1)); RIGHT.push(edge(i / N, 1)); }

// ---------- right side: houses on a stone wall ----------
const ROOF = '#c9785a', PINK = '#d9938c', CREAM = '#efe2bf', MINT = '#cfe1d2';
const colourNodes = []; // [node, base colour] — tinted toward night every frame

function house(x0, x1, base, h, scale, wallColour, pillars) {
  const g = el('g', {}, scene);
  const w = x1 - x0, pw = PEN * scale;
  if (wallColour) colourNodes.push([paint(g, wallColour, pw), wallColour]);
  else shape(g, pw);
  const body = g.lastChild;
  body.setAttribute('d', `M${x0} ${base} L${x0} ${base - h} L${x1} ${base - h} L${x1} ${base}Z`);
  // roof: hip roof with tile lines
  const rh = h * 0.62, ov = 8 * scale;
  const roof = paint(g, ROOF, pw); colourNodes.push([roof, ROOF]);
  roof.setAttribute('d', `M${x0 - ov} ${base - h} L${x0 + w * 0.2} ${base - h - rh} L${x1 - w * 0.2} ${base - h - rh} L${x1 + ov} ${base - h}Z`);
  const tiles = pen(g, pw * 0.45);
  let d = '';
  for (let i = 1; i < 5; i++) { const y = base - h - (rh * i) / 5, k = i / 5; d += `M${f(x0 - ov + (w * 0.2 + ov) * k)} ${f(y)} L${f(x1 + ov - (w * 0.2 + ov) * k)} ${f(y)}`; }
  for (let i = 1; i < 12; i++) { const k = i / 12; d += `M${f(x0 - ov + (w + 2 * ov) * k)} ${base - h} L${f(x0 + w * 0.2 + (w * 0.6) * k)} ${f(base - h - rh)}`; }
  tiles.setAttribute('d', d);
  // eave band
  shape(g, pw).setAttribute('d', `M${x0 - ov} ${base - h} L${x1 + ov} ${base - h} L${x1 + ov} ${base - h + 5 * scale} L${x0 - ov} ${base - h + 5 * scale}Z`);
  // windows + door; windows glow at night
  const wins = [];
  const ww = 15 * scale, wh = 20 * scale, wy = base - h * 0.72;
  const slots = [0.2, 0.5, 0.8];
  slots.forEach((k, i) => {
    const cx = x0 + w * k;
    if (i === 1) { // door
      const door = paint(g, '#8a6a4a', pw); colourNodes.push([door, '#8a6a4a']);
      door.setAttribute('d', `M${f(cx - ww * 0.6)} ${base} L${f(cx - ww * 0.6)} ${f(base - h * 0.75)} L${f(cx + ww * 0.6)} ${f(base - h * 0.75)} L${f(cx + ww * 0.6)} ${base}Z`);
      wins.push({ x: cx, y: base - h * 0.4, door: true });
      return;
    }
    const win = el('path', { fill: '#3a3a44', stroke: 'currentColor', 'stroke-width': pw }, g);
    win.setAttribute('d', `M${f(cx - ww / 2)} ${f(wy)} l${f(ww)} 0 l0 ${f(wh)} l${f(-ww)} 0Z`);
    pen(g, pw * 0.5).setAttribute('d', `M${f(cx)} ${f(wy)} l0 ${f(wh)} M${f(cx - ww / 2)} ${f(wy + wh / 2)} l${f(ww)} 0`);
    wins.push({ x: cx, y: wy + wh / 2, node: win });
  });
  if (pillars) {
    for (const k of [0.02, 0.35, 0.65, 0.98]) {
      const cx = x0 + w * k;
      shape(g, pw).setAttribute('d', `M${f(cx - 4 * scale)} ${base} L${f(cx - 4 * scale)} ${f(base - h + 5 * scale)} L${f(cx + 4 * scale)} ${f(base - h + 5 * scale)} L${f(cx + 4 * scale)} ${base}Z`);
    }
    // iron railing
    let rd = `M${x0} ${f(base - 20 * scale)} L${x1} ${f(base - 20 * scale)}`;
    for (let x = x0 + 4; x < x1; x += 5 * scale) rd += `M${f(x)} ${base} l0 ${f(-20 * scale)}`;
    pen(g, pw * 0.45).setAttribute('d', rd);
  }
  // clothesline on the porch
  const line = pen(g, pw * 0.4); line.setAttribute('d', `M${x0 + 4} ${f(base - h * 0.55)} Q${f(x0 + w * 0.3)} ${f(base - h * 0.5)} ${f(x0 + w * 0.55)} ${f(base - h * 0.55)}`);
  const cloth = [];
  for (let i = 0; i < 3; i++) { const c = ['#6f8fbf', '#e0b84f', '#c96b6b'][i]; const n = paint(g, c, pw * 0.6); colourNodes.push([n, c]); cloth.push({ n, x: x0 + 10 + i * w * 0.13, y: base - h * 0.53, s: scale }); }
  return { wins, cloth };
}

// ridge trees behind houses (drawn after = in front would hide; keep simple canopy lines above)
const canopy = paint(scene, '#a9bf95', 0.8); colourNodes.push([canopy, '#a9bf95']);
canopy.setAttribute('d', 'M330 520 Q340 470 380 480 Q400 430 450 450 Q480 400 520 430 Q560 420 560 470 L560 515 Q520 522 470 520 L420 548 L380 540 L340 548Z');

// stone retaining wall under the houses
const wall = paint(scene, '#cbbfa9', 0.9); colourNodes.push([wall, '#cbbfa9']);
wall.setAttribute('d', `M560 610 L250 640 L255 676 Q330 700 400 712 L560 742Z`);
const stones = pen(scene, 0.45);
{ let d = ''; for (let i = 0; i < 70; i++) { const x = R(262, 545), y = R(640, 735); const yTop = 640 - (x - 250) * 0.097, yBot = 676 + (x - 255) * 0.2; if (y < yTop + 4 || y > yBot - 4) continue; const r = R(4, 8); d += `M${f(x - r)} ${f(y)} Q${f(x - r)} ${f(y - r * 0.7)} ${f(x)} ${f(y - r * 0.7)} Q${f(x + r)} ${f(y - r * 0.6)} ${f(x + r)} ${f(y)} Q${f(x + r * 0.6)} ${f(y + r * 0.6)} ${f(x)} ${f(y + r * 0.6)} Q${f(x - r)} ${f(y + r * 0.5)} ${f(x - r)} ${f(y)}`; } stones.setAttribute('d', d); }
// steps up to the house
pen(scene, 0.6).setAttribute('d', Array.from({ length: 7 }, (_, i) => `M${352 + i * 3} ${700 - i * 9} l18 0`).join(''));

const houses = [
  house(232, 262, 646, 26, 0.45, PINK, false),
  house(262, 310, 642, 38, 0.6, null, false),
  house(312, 392, 632, 52, 0.8, MINT, false),
  house(392, 560, 612, 82, 1.15, CREAM, true),
];
// ---------- road ----------
const road = paint(scene, '#c8c5bd', 0.9); colourNodes.push([road, '#c8c5bd']);
road.setAttribute('d', 'M' + LEFT.map(pt).join('L') + 'L' + RIGHT.slice().reverse().map(pt).join('L') + 'Z');
const cracks = pen(scene, 0.5);
cracks.setAttribute('d', 'M330 790 q14 18 2 34 q-8 12 6 30 M262 760 q20 -4 30 6 M150 880 q30 -6 46 4 M318 700 q6 8 2 16');
const pothole = blot(scene); pothole.setAttribute('d', 'M232 808 q14 -5 28 0 q-14 6 -28 0Z');
// dirt shoulder on the right
const dirt = paint(scene, '#d8b48c', 0.8); colourNodes.push([dirt, '#d8b48c']);
dirt.setAttribute('d', `M${pt(RIGHT[0])} ` + RIGHT.slice(0, 26).map(pt).join(' L') + ' L560 742 L560 980Z');
pen(scene, 0.5).setAttribute('d', Array.from({ length: 40 }, () => { const x = R(380, 540), y = R(780, 950); return `M${f(x)} ${f(y)} l${f(R(1, 3))} ${f(R(-1, 1))}`; }).join(''));

// ---------- left: grass bank, banana trees, coconut palm, poles ----------
const grass = paint(scene, '#9fbb84', 0.9); colourNodes.push([grass, '#9fbb84']);
grass.setAttribute('d', `M-20 575 Q120 585 225 650 L${pt(LEFT[40])} L` + LEFT.slice().reverse().map(pt).join(' L') + ' L-20 990Z');
pen(scene, 0.5).setAttribute('d', Array.from({ length: 60 }, () => { const x = R(0, 230), y = R(640, 860); return `M${f(x)} ${f(y)} l${f(R(-2, 2))} ${f(R(-5, -8))}`; }).join(''));

// coconut palm (behind, left)
const palm = el('g', {}, scene);
const palmTrunk = pen(palm, 1.2); palmTrunk.setAttribute('d', 'M40 600 Q55 500 46 410');
const palmTrunk2 = pen(palm, 1.2); palmTrunk2.setAttribute('d', 'M50 600 Q63 500 52 410');
const palmFronds = Array.from({ length: 7 }, (_, i) => { const n = paint(palm, '#8faa78', 0.7); colourNodes.push([n, '#8faa78']); return { n, a: -170 + i * 52 + R(-8, 8), len: R(48, 62) }; });

// power poles
const poleA = shape(scene, 0.9); poleA.setAttribute('d', 'M282 655 L294 290 L299 290 L290 655Z');
pen(scene, 0.8).setAttribute('d', 'M268 318 L322 322 M272 340 L318 343');
const lampArm = pen(scene, 0.8); lampArm.setAttribute('d', 'M296 400 Q330 380 346 388');
const lampHead = shape(scene, 0.7); lampHead.setAttribute('d', 'M340 386 L356 388 L354 393 L342 392Z');
const poleB = shape(scene, 0.7); poleB.setAttribute('d', 'M205 640 L208 380 L211 380 L210 640Z');
// wires: from top-left off frame, sagging into the poles, swaying a little
const wires = Array.from({ length: 6 }, (_, i) => ({ n: pen(scene, 0.55), i }));

// banana trees (front left)
function banana(x, base, h, s) {
  const g = el('g', {}, scene);
  const trunk = paint(g, '#b8b48a', 0.9); colourNodes.push([trunk, '#b8b48a']);
  trunk.setAttribute('d', `M${x - 6 * s} ${base} Q${x - 5 * s} ${base - h * 0.6} ${x - 3 * s} ${base - h} L${x + 3 * s} ${base - h} Q${x + 5 * s} ${base - h * 0.6} ${x + 6 * s} ${base}Z`);
  pen(g, 0.45).setAttribute('d', `M${x - 2 * s} ${base - 4} Q${x - 1 * s} ${base - h * 0.5} ${x} ${base - h + 6}`);
  const leaves = Array.from({ length: 6 }, (_, i) => {
    const n = paint(g, i % 2 ? '#a7c68e' : '#93b77c', 0.8); colourNodes.push([n, i % 2 ? '#a7c68e' : '#93b77c']);
    const rib = pen(g, 0.45);
    const torn = pen(g, 0.4);
    return { n, rib, torn, a: [-165, -122, -88, -50, -15, -105][i], len: [70, 86, 90, 74, 60, 64][i] * s, ph: R(0, 6) };
  });
  return { x, top: base - h, leaves };
}
const bananas = [banana(150, 760, 190, 1.0), banana(70, 800, 150, 0.85), banana(240, 690, 90, 0.55)];

// ---------- foreground stones / culvert ----------
const fg = paint(scene, '#bdb6a8', 1.1); colourNodes.push([fg, '#bdb6a8']);
fg.setAttribute('d', 'M-20 900 Q80 880 190 890 Q260 880 300 905 L300 990 L-20 990Z');
const fg2 = paint(scene, '#b2ab9c', 1.1); colourNodes.push([fg2, '#b2ab9c']);
fg2.setAttribute('d', 'M330 930 Q420 900 560 915 L560 990 L320 990Z');
pen(scene, 0.5).setAttribute('d', 'M20 910 q30 6 60 0 M200 900 q20 10 40 4 M360 940 q40 -8 80 0 M120 930 q10 12 30 8');
const weeds = pen(scene, 0.6); weeds.setAttribute('d', Array.from({ length: 18 }, () => { const x = R(250, 360), y = R(905, 950); return `M${f(x)} ${f(y)} q${f(R(-4, 4))} -8 ${f(R(-6, 6))} -14`; }).join(''));

// ---------- characters ----------
// motorbike rider going up the road (morning), small and from behind
const bike = el('g', {}, scene);
const bikeBody = paint(bike, '#2d2d33', PEN); colourNodes.push([bikeBody, '#2d2d33']);
bikeBody.setAttribute('d', 'M30 112 L50 112 L52 92 L28 92Z');
blot(bike).setAttribute('d', 'M34 120 a6 6 0 1 1 12 0 a6 6 0 1 1 -12 0Z');
const riderBody = paint(bike, '#6e7a55', PEN); colourNodes.push([riderBody, '#6e7a55']);
riderBody.setAttribute('d', 'M29 94 Q28 70 33 62 L47 62 Q52 70 51 94Z');
const riderHood = paint(bike, '#efe6d6', PEN); colourNodes.push([riderHood, '#efe6d6']);
riderHood.setAttribute('d', 'M31 66 Q30 44 40 42 Q50 44 49 66 Q40 70 31 66Z');
pen(bike, 0.9).setAttribute('d', 'M22 80 L58 80');
const tail = el('circle', { cx: 40, cy: 104, r: 2.4, fill: '#e04a3a' }, bike);

// Asep: peci, kemeja koko putih, sarung kotak hijau
const asep = el('g', {}, scene);
const farArm = limb(asep, 3.6);
const legs = [limb(asep, 4.2), limb(asep, 4.2)];
const feet = [blot(asep), blot(asep)];
const SARUNG = '#3f7a5a';
const sarung = paint(asep, SARUNG); colourNodes.push([sarung, SARUNG]);
const plaid = pen(asep, PEN * 0.5);
const shirt = shape(asep);
const shirtSeam = pen(asep, PEN * 0.55);
const head = el('ellipse', { rx: 4.2, ry: 5.0, fill: PAPER, stroke: 'currentColor', 'stroke-width': PEN }, asep);
const peci = blot(asep);
const nearArm = limb(asep, 3.6);
const bagG = el('g', {}, asep);
const bag = paint(bagG, '#f4f1ea', PEN * 0.8); colourNodes.push([bag, '#f4f1ea']);
const bagLine = pen(bagG, PEN * 0.5);
const torch = el('g', {}, asep);
blot(torch).setAttribute('d', 'M0 -1.6 L7 -1.6 L9 -3 L9 3 L7 1.6 L0 1.6Z');

// sore: a kite in the sky
const kite = el('g', {}, scene);
const kiteBody = paint(kite, '#d9534a', 0.8); colourNodes.push([kiteBody, '#d9534a']);
kiteBody.setAttribute('d', 'M0 -16 L12 0 L0 20 L-12 0Z');
pen(kite, 0.5).setAttribute('d', 'M0 -16 L0 20 M-12 0 L12 0');
const kiteTail = pen(kite, 0.6);
const kiteString = pen(scene, 0.4);

// birds
const birds = Array.from({ length: 5 }, (_, i) => ({ n: pen(scene, 0.8), dx: i * 22 + R(-6, 6), dy: (i % 2) * 12 + R(-4, 4), ph: R(0, 6) }));

// mist band for the morning
const mist = el('rect', { x: 0, y: 470, width: W, height: 200, fill: 'url(#mistG)' }, svg);
const mg = el('linearGradient', { id: 'mistG', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
el('stop', { offset: 0, 'stop-color': '#ffffff', 'stop-opacity': 0 }, mg);
el('stop', { offset: 0.5, 'stop-color': '#ffffff', 'stop-opacity': 0.75 }, mg);
el('stop', { offset: 1, 'stop-color': '#ffffff', 'stop-opacity': 0 }, mg);

// ---------- glow layer (screen blend) ----------
const glow = el('g', { id: 'glow' }, svg);
const rg = el('radialGradient', { id: 'warm' }, defs);
el('stop', { offset: 0, 'stop-color': '#ffd27a', 'stop-opacity': 0.95 }, rg);
el('stop', { offset: 0.35, 'stop-color': '#ffb24a', 'stop-opacity': 0.35 }, rg);
el('stop', { offset: 1, 'stop-color': '#ff9a3a', 'stop-opacity': 0 }, rg);
const glows = [];
houses.forEach((h, hi) => h.wins.forEach((w, wi) => glows.push({ n: el('circle', { cx: f(w.x), cy: f(w.y), r: w.door ? 18 : 22, fill: 'url(#warm)' }, glow), th: 0.25 + ((hi * 3 + wi) % 7) * 0.08, win: w })));
const lampGlow = el('ellipse', { cx: 348, cy: 430, rx: 70, ry: 90, fill: 'url(#warm)' }, glow);
const lampDot = el('circle', { cx: 348, cy: 392, r: 9, fill: 'url(#warm)' }, glow);
const torchGlow = el('ellipse', { rx: 60, ry: 22, fill: 'url(#warm)' }, glow);

// ---------- timeline ----------
// story time (s) → clock hour. Holds on each part of the day, quick jumps between.
const KEYS = [[0, 6.0], [2.3, 7.2], [2.9, 11.6], [5.0, 12.8], [5.6, 16.9], [7.3, 17.9], [7.9, 19.9], [10, 21.0]];
function hourAt(t) {
  if (t <= 0) return KEYS[0][1];
  for (let i = 0; i < KEYS.length - 1; i++) {
    const [t0, h0] = KEYS[i], [t1, h1] = KEYS[i + 1];
    if (t <= t1) { const u = (t - t0) / (t1 - t0); const k = (h1 - h0) > 2 ? smooth(0, 1, u) : u; return h0 + (h1 - h0) * k; }
  }
  return KEYS[KEYS.length - 1][1];
}
const PARTS = [[0, 'PAGI'], [10.5, 'SIANG'], [15, 'SORE'], [18.6, 'MALAM']];
const hud = { clock: document.querySelector('#clock'), part: document.querySelector('#part'), fill: document.querySelector('#fill'), pill: document.querySelector('#pill'), bar: document.querySelector('#bar') };
const TICKS = [[6, 'Pagi'], [12, 'Siang'], [17.5, 'Sore'], [21, 'Malam']];
const tickEls = TICKS.map(([h, label]) => {
  const x = ((h - 6) / 15) * 100;
  const d = document.createElement('div'); d.className = 'tick'; d.style.left = x + '%'; hud.bar.append(d);
  const l = document.createElement('div'); l.className = 'lab'; l.style.left = x + '%'; l.textContent = label; hud.bar.append(l);
  return { d, h };
});
let lastPart = '', popT = 0;

// ---------- motion ----------
const walk = gait({ kind: 'shuffle', period: 0.62, stride: 26 });
const walkBack = gait({ kind: 'shuffle', period: 0.9 });
const arms = [spring(60, 9), spring(60, 9)];
const bagSwing = spring(30, 4);
let phase = 0, phaseB = 0;

const ASEP_IN = 2.55, ASEP_OUT = 7.4, BACK_IN = 7.95;
const SCALE = 1.75, GROUND = 872;

run((t, dt) => {
  const hour = hourAt(t), tau = hour / 24;
  const P = palette(tau);
  applyPalette(svg, P);
  stopTop.setAttribute('stop-color', rgb(P.top));
  stopBot.setAttribute('stop-color', rgb(P.bottom));
  for (const [n, c] of colourNodes) n.setAttribute('fill', nightTint(c, P, 0.85));
  hills.setAttribute('fill', rgb(mix(mix([201, 211, 194], P.bottom, 0.45), [30, 36, 60], P.inkT * 0.8)));

  // sun and moon
  const sd = clamp((hour - 6) / 12, 0, 1);
  sun.setAttribute('cx', f(lerp(40, 500, sd)));
  sun.setAttribute('cy', f(500 - Math.sin(sd * Math.PI) * 240));
  sun.setAttribute('fill', rgb(mix([246, 210, 122], [240, 140, 90], P.sunset)));
  sun.setAttribute('opacity', f(1 - P.night));
  moon.setAttribute('opacity', f(P.night));
  moon.setAttribute('transform', `translate(0 ${f((1 - P.night) * 40)})`);
  stars.setAttribute('opacity', f(P.night));
  starList.forEach((s) => s.c.setAttribute('opacity', f(0.55 + 0.45 * Math.sin(t * s.sp + s.ph))));
  mist.setAttribute('opacity', f(clamp(1 - (hour - 6.2) / 1.6, 0, 1) * 0.8));

  // wind sway
  const wind = wobble(t * 0.9) * 0.6 + 0.4;
  // wires: from upper-left off frame to pole A, and on to the right edge
  wires.forEach(({ n, i }) => {
    const y0 = 40 + i * 70, x0 = -10 + (i % 2) * 6, xe = 296, ye = 300 + i * 9;
    const sag = 40 + i * 8 + Math.sin(t * 1.3 + i) * 1.5;
    const mx = (x0 + xe) / 2, my = (y0 + ye) / 2 + sag;
    let d = `M${f(x0)} ${f(y0)} Q${f(mx)} ${f(my)} ${f(xe)} ${f(ye)}`;
    if (i < 3) d += ` Q${f(420)} ${f(ye + 40 + i * 6)} ${f(560)} ${f(ye - 80 + i * 20)}`;
    n.setAttribute('d', d);
  });
  // banana leaves
  for (const b of bananas) for (const L of b.leaves) {
    const a = (L.a + wind * 6 + Math.sin(t * 2.1 + L.ph) * 3) * Math.PI / 180;
    const ox = b.x, oy = b.top;
    const tip = [ox + Math.cos(a) * L.len, oy + Math.sin(a) * L.len * 0.9 + L.len * 0.3];
    const mid = [ox + Math.cos(a) * L.len * 0.5, oy + Math.sin(a) * L.len * 0.62 - 10];
    const nx = -Math.sin(a), ny = Math.cos(a), wdt = L.len * 0.24;
    L.n.setAttribute('d', `M${f(ox)} ${f(oy)} Q${f(mid[0] + nx * wdt * 1.6)} ${f(mid[1] + ny * wdt * 1.6)} ${pt(tip)} Q${f(mid[0] - nx * wdt * 1.6)} ${f(mid[1] - ny * wdt * 1.6)} ${f(ox)} ${f(oy)}Z`);
    L.rib.setAttribute('d', `M${f(ox)} ${f(oy)} Q${pt(mid)} ${pt(tip)}`);
    let td = '';
    for (let k = 0.3; k < 0.95; k += 0.16) { const px = ox + (tip[0] - ox) * k, py = oy + (tip[1] - oy) * k - 6 * Math.sin(k * Math.PI); td += `M${f(px)} ${f(py)} l${f(nx * wdt * 0.9)} ${f(ny * wdt * 0.9)}`; }
    L.torn.setAttribute('d', td);
  }
  // palm fronds
  for (const fr of palmFronds) {
    const a = (fr.a + wind * 5) * Math.PI / 180, ox = 49, oy = 410;
    const tip = [ox + Math.cos(a) * fr.len, oy + Math.sin(a) * fr.len * 0.6 + fr.len * 0.35];
    const mid = [ox + Math.cos(a) * fr.len * 0.5, oy + Math.sin(a) * fr.len * 0.3 - 8];
    fr.n.setAttribute('d', `M${f(ox)} ${f(oy)} Q${f(mid[0])} ${f(mid[1] - 6)} ${pt(tip)} Q${f(mid[0])} ${f(mid[1] + 6)} ${f(ox)} ${f(oy)}Z`);
  }
  // laundry flaps
  for (const h of houses) for (const c of h.cloth) {
    const sw = Math.sin(t * 3 + c.x) * 2 * c.s + wind * 2 * c.s, w = 7 * c.s, hh = 10 * c.s;
    c.n.setAttribute('d', `M${f(c.x)} ${f(c.y)} l${f(w)} 0 l${f(sw * 0.5)} ${f(hh)} l${f(-w)} 0Z`);
  }

  // ---- PAGI: motorbike goes up the road ----
  const bs = clamp((t - 0.2) / 2.6, 0, 1);
  if (bs > 0 && bs < 1) {
    const s = lerp(0.22, 0.97, Math.pow(bs, 0.8));
    const c = bez(s), sc = halfW(s) / 250 * 1.5;
    bike.setAttribute('transform', `translate(${f(c[0] - 6 * sc)} ${f(c[1])}) scale(${f(sc)}) translate(-40 -126) rotate(${f(Math.sin(t * 9) * 1.2)} 40 110)`);
    bike.setAttribute('opacity', f(1 - smooth(0.85, 1, bs)));
    tail.setAttribute('opacity', f(0.6 + 0.4 * Math.sin(t * 6)));
  } else bike.setAttribute('opacity', 0);

  // ---- SIANG → SORE: Asep hurries left → right carrying a kresek of gorengan ----
  let showAsep = false, x = 0, dir = 1, P2 = null, go = 1, night = false;
  if (t >= ASEP_IN && t < ASEP_OUT) {
    showAsep = true;
    phase += dt / walk.period;
    x = -40 + (t - ASEP_IN) * walk.speed * SCALE;
    P2 = walk.pose(phase);
  } else if (t >= BACK_IN) {
    showAsep = true; night = true; dir = -1;
    phaseB += dt / walkBack.period;
    const travel = (t - BACK_IN) * walkBack.speed * SCALE;
    go = 1 - smooth(9.0, 9.6, t);  // stops at the end, under the lamp
    x = 590 - Math.min(travel, 590 - 330);
    P2 = walkBack.pose(phaseB, Math.max(go, 0.0001));
  }
  asep.setAttribute('opacity', showAsep ? 1 : 0);
  torch.setAttribute('opacity', night ? 1 : 0);
  bagG.setAttribute('opacity', night ? 0 : 1);
  torchGlow.setAttribute('opacity', 0);
  if (showAsep) {
    place(asep, x, GROUND, dir, SCALE);
    const p = P2, b = p.bob;
    p.feet.forEach((fo, i) => { legs[i].draw([p.hip, fo.knee, fo.ankle], [0.3, 0.8]); shoe(feet[i], fo.ankle, fo.pitch); });
    // sarung: a column from the waist to mid-shin, opening around the forward knee
    const kF = p.feet[p.front].knee, kB = p.feet[1 - p.front].knee;
    const front = Math.max(kF[0] + 2.6, 45), back = Math.min(kB[0] - 2.6, 35);
    const hem = 108;
    sarung.setAttribute('d', `M${f(33.5)} ${f(64 + b)} L${f(47)} ${f(64 + b)} Q${f(front + 1)} ${f(86 + b * 0.5)} ${f(front + 1.5)} ${hem} L${f(back - 1.5)} ${hem + 0.6} Q${f(back - 1)} ${f(86 + b * 0.5)} ${f(33.5)} ${f(64 + b)}Z`);
    let pd = '';
    for (const y of [74, 86, 98]) pd += `M${f(back)} ${f(y + b * 0.4)} L${f(front)} ${f(y + b * 0.4)}`;
    for (const k of [0.33, 0.66]) pd += `M${f(lerp(33.5, 47, k))} ${f(64 + b)} L${f(lerp(back, front, k))} ${hem}`;
    plaid.setAttribute('d', pd);
    // koko shirt
    const sh = [41, 41 + b];
    shirt.setAttribute('d', `M${f(sh[0] - 6.5)} ${f(sh[1] + 1.5)} Q${f(sh[0])} ${f(sh[1] - 2.6)} ${f(sh[0] + 6)} ${f(sh[1] + 1.5)} L${f(48.5)} ${f(70 + b)} L${f(32)} ${f(70 + b)}Z`);
    shirtSeam.setAttribute('d', `M${f(sh[0] + 1)} ${f(sh[1] + 1)} L${f(sh[0] + 1.6)} ${f(56 + b)} M${f(sh[0] - 3)} ${f(sh[1])} L${f(sh[0] + 4.6)} ${f(sh[1])}`);
    const hc = [42.4, 31.2 + b];
    head.setAttribute('cx', f(hc[0])); head.setAttribute('cy', f(hc[1]));
    peci.setAttribute('d', `M${f(hc[0] - 4.6)} ${f(hc[1] - 2.2)} L${f(hc[0] + 4.8)} ${f(hc[1] - 2.2)} L${f(hc[0] + 4.2)} ${f(hc[1] - 7.6)} L${f(hc[0] - 4)} ${f(hc[1] - 7.6)}Z`);
    // arms
    const swing = (p.feet[0].ankle[0] - 40) / 13;
    const fa = arms[0].step(-swing * 18 * go, dt) * Math.PI / 180;
    const na = arms[1].step(swing * (night ? 0 : 10) * go, dt) * Math.PI / 180;
    const shF = [sh[0] - 1, sh[1] + 2], shN = [sh[0] + 1.6, sh[1] + 2.4];
    const eF = [shF[0] + 16 * Math.sin(fa), shF[1] + 16 * Math.cos(fa)];
    farArm.draw([shF, eF, [eF[0] + 15 * Math.sin(fa + 0.25), eF[1] + 15 * Math.cos(fa + 0.25)]], [0.2, 0.5]);
    let hand;
    if (night) {
      // holding a torch forward
      const eN = [shN[0] + 9, shN[1] + 12];
      hand = [shN[0] + 22, shN[1] + 14];
      nearArm.draw([shN, eN, hand], [0.2, 0.4]);
      torch.setAttribute('transform', `translate(${pt(hand)}) rotate(8)`);
      const ts = [x + dir * SCALE * (hand[0] + 9 - 40), GROUND + SCALE * (hand[1] - 120)];
      torchGlow.setAttribute('cx', f(ts[0] + dir * 50)); torchGlow.setAttribute('cy', f(ts[1] + 30));
      torchGlow.setAttribute('opacity', f(P.lamp));
    } else {
      const eN = [shN[0] + 16 * Math.sin(na), shN[1] + 16 * Math.cos(na)];
      hand = [eN[0] + 15 * Math.sin(na + 0.1), eN[1] + 15 * Math.cos(na + 0.1)];
      nearArm.draw([shN, eN, hand], [0.2, 0.4]);
      const sw = bagSwing.step(-Math.cos(4 * Math.PI * phase) * 10, dt);
      bagG.setAttribute('transform', `rotate(${f(sw)} ${pt(hand)})`);
      bag.setAttribute('d', `M${f(hand[0] - 2)} ${f(hand[1])} Q${f(hand[0] - 7)} ${f(hand[1] + 4)} ${f(hand[0] - 6)} ${f(hand[1] + 12)} Q${f(hand[0])} ${f(hand[1] + 15)} ${f(hand[0] + 6)} ${f(hand[1] + 12)} Q${f(hand[0] + 7)} ${f(hand[1] + 4)} ${f(hand[0] + 2)} ${f(hand[1])}Z`);
      bagLine.setAttribute('d', `M${f(hand[0] - 3)} ${f(hand[1] + 6)} q3 2 6 0`);
    }
  }

  // ---- SORE: kite + birds going home ----
  const kOn = smooth(5.2, 5.7, t) * (1 - smooth(7.3, 7.8, t));
  const kx = 150 + Math.sin(t * 0.9) * 26, ky = 200 + Math.sin(t * 1.7) * 14;
  kite.setAttribute('transform', `translate(${f(kx)} ${f(ky)}) rotate(${f(Math.sin(t * 2.3) * 12)})`);
  kite.setAttribute('opacity', f(kOn));
  kiteTail.setAttribute('d', `M0 20 q${f(-6 + Math.sin(t * 5) * 4)} 10 ${f(-2)} 20 q${f(6 + Math.sin(t * 5 + 1) * 4)} 10 ${f(-4)} 22`);
  kiteString.setAttribute('d', `M${f(kx)} ${f(ky + 4)} Q${f(kx + 120)} ${f(ky + 200)} 560 ${f(560)}`);
  kiteString.setAttribute('opacity', f(kOn));
  const bOn = smooth(5.3, 5.6, t) * (1 - smooth(7.2, 7.6, t)) + smooth(0.0, 0.3, t) * (1 - smooth(2.1, 2.4, t));
  const bx = t < 4 ? -40 + t * 110 : 600 - (t - 5.3) * 120, by = t < 4 ? 230 - t * 18 : 300 - (t - 5.3) * 30;
  birds.forEach((bd) => {
    const fl = Math.sin(t * 12 + bd.ph) * 3, X = bx + bd.dx * (t < 4 ? -1 : 1), Y = by + bd.dy;
    bd.n.setAttribute('d', `M${f(X - 6)} ${f(Y - fl)} Q${f(X - 3)} ${f(Y - 3)} ${f(X)} ${f(Y)} Q${f(X + 3)} ${f(Y - 3)} ${f(X + 6)} ${f(Y - fl)}`);
    bd.n.setAttribute('opacity', f(bOn));
  });

  // ---- MALAM: windows and the street lamp come on one by one ----
  for (const g of glows) {
    const on = smooth(g.th, g.th + 0.12, P.lamp);
    g.n.setAttribute('opacity', f(on));
    if (g.win.node) g.win.node.setAttribute('fill', rgb(mix([58, 58, 68], [255, 214, 140], on)));
  }
  const lampOn = smooth(0.55, 0.62, P.lamp) * (t > 7.6 && t < 7.75 ? 0.3 : 1); // a little flicker
  lampGlow.setAttribute('opacity', f(lampOn * 0.8));
  lampDot.setAttribute('opacity', f(lampOn));

  // ---- HUD ----
  const hh = Math.floor(hour), mm = Math.floor((hour - hh) * 60 / 5) * 5;
  hud.clock.textContent = `${String(hh).padStart(2, '0')}.${String(mm).padStart(2, '0')}`;
  let part = PARTS[0][1]; for (const [h0, name] of PARTS) if (hour >= h0) part = name;
  if (part !== lastPart) { lastPart = part; popT = t; hud.part.textContent = part; }
  const pop = clamp((t - popT) / 0.35, 0, 1);
  hud.pill.style.transform = `scale(${(1 + 0.12 * Math.sin(pop * Math.PI)).toFixed(3)})`;
  hud.part.style.color = ['#d9822b', '#c9573a', '#d0603a', '#3a5aa8'][PARTS.findIndex((p) => p[1] === part)];
  hud.fill.style.width = (clamp((hour - 6) / 15, 0, 1) * 100).toFixed(2) + '%';
  tickEls.forEach((k) => k.d.classList.toggle('on', hour >= k.h - 0.05));
});

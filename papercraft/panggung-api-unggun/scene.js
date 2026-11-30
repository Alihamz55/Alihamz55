// Panggung Api Unggun: teater boneka dari kardus, tirai merah membuka, di dalamnya hutan kertas saat senja dengan
// api unggun dan anak-anak kertas. Video vertikal 9:16 (Reels / Shorts / TikTok), 9 detik.
//
// PAPER SPEC (SKILL.md section 3)
// BRIEF    referensi pengguna (referensi/target.jpg): SUDAH papercraft -> target tampilan. Teater kardus kraft dengan
//          selotip kertas, tirai merah berlipit + tali emas, langit senja biru->jingga, gunung biru berlapis bersalju,
//          barisan cemara hijau berlapis, pohon bulat (hijau, kuning-hijau, karat), tenda krem, api unggun menyala,
//          anak-anak kertas mengelilingi api, satu bertopi penyihir biru. Kamera FRONTAL ke panggung: menyimpang dari
//          hukum 6 (kamera menunduk, tanpa langit) dengan sengaja, karena brief-nya memang sebuah panggung.
// SUBJECT  api unggun dan anak-anak di tengah panggung; twist: tirai kardus terbuka lalu dunia berdiri dari lantai.
// STOCK    karton krem untuk semua kartu; kraft untuk kotak teater
// PALETTE  tanah pasir #d6c08e / #b99c68, rumput #83a057 / #5b7a3e, cemara #2f5e46 #3f7a52 #5d8f4e (+ujung #a6c46e),
//          mahkota pohon #4f7a3c #b4bd5a #c0743f, batang #6b4428, gunung #9fb4de #6a8acb #47649f, salju #eef0f4,
//          langit #35569e -> #84a6d8 -> #f2a35a -> #f8d07a, tenda #ead9b8, api #d8452a #f08a2a #ffd25a #fff2c0,
//          tirai #9e1f24 / #6e1218 / #c43b3b, emas #d9a93a, kraft #b48a5c / #8f6a42, tinta #3a2414
// LIGHT    senja: key hangat dari kiri-depan rendah (azimuth ~-60, elevasi ~30), fill ungu 1/3, bayangan ungu-tua;
//          lampu praktis = api unggun (berkedip)
// LENS     fov harness, pitch 8-14 derajat (frontal), pita tajam lebar di wide shot, menyempit saat dolly ke api
// FORMAT   1080x1920, 30 fps, 9 detik; subjek di kotak aman y 288-1248
// GROUND   lantai panggung: tanah lapang pasir sobek, tanah gelap di bawah api, rumput di tepi, jarum cemara
// LAYOUT   langit+gunung di dinding belakang, 3-4 baris cemara, pohon bulat di sisi, tenda kanan, api di tengah,
//          anak-anak melingkar, kayu duduk; tirai di kiri-kanan
// MOTION   tirai berayun terbuka (engsel di tepi luar, overshoot), dunia naik bertahap (setOpen), api bergoyang,
//          kamera: tahan -> dolly pelan masuk ke api
// LIFE     bara api naik (motes glow), kunang-kunang (flyers glow), asap (puffs), anak-anak bergoyang pelan
// TYPES    kartu tunggal (anak, tenda depan, kayu, batu), kartu silang (cemara, pohon, api), kartu berlapis (gunung)
// SOUND    tidak ada (tes visual)
// BANNED   look.md 12: kilap, halo stiker, bayangan abu-abu, kabut warna
// QA       still t=0.5 (tirai tertutup), t=2 (naik), t=4.5, t=8.5; video 9 detik
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness, MOODS } from './harness.js';

const C = {
  sand: '#d6c08e', sandDark: '#b99c68', earth: '#7a5a3c', grass: '#83a057', grassDark: '#5b7a3e',
  pine: ['#3a7050', '#4a8a5a', '#6a9a52'], pineTip: '#a6c46e', crown: ['#4f7a3c', '#b4bd5a', '#c0743f'], trunk: '#6b4428',
  mtn: ['#9fb4de', '#6a8acb', '#47649f'], snow: '#eef0f4',
  sky: ['#35569e', '#84a6d8', '#f2a35a', '#f8d07a'], tent: '#ead9b8', tentDark: '#b99c6c',
  fire: ['#d8452a', '#f08a2a', '#ffd25a', '#fff2c0'], curtain: '#9e1f24', curtainDark: '#6e1218', curtainLight: '#c43b3b',
  gold: '#d9a93a', kraft: '#b48a5c', kraftDark: '#8f6a42', tape: '#efe9dc', ink: '#3a2414', wood: '#8a5a34', wall: '#d9d3c8',
};
const D = P2.draw2;
let rnd = P2.rng(12);
const between = (a, b) => a + rnd() * (b - a);

// ---- ruang panggung (satuan dunia; anak ~2.6 tinggi) ------------------------------------------------------------
const W = 24, OPEN_W = 22, OPEN_H = 20, FRONT_Z = 9, BACK_Z = -10;
const FIRE = [0, 1.2];
const DUR = 9;

const H = createHarness({
  ground: C.sand, stock: '#f6efe0', bounds: { x0: -W / 2, x1: W / 2, z0: BACK_Z, z1: FRONT_Z }, heroHeight: 2.6,
  view: { pitch: 12, dist: 70, target: [0, 8, 0] }, autoOpen: false, roam: true, crossTurn: 40,
  mood: 'senja', moods: { ...MOODS, senja: { ...MOODS.dusk, key: '#ffb98a', ki: 2.6, dir: [-0.8, 0.55, 0.75], fill: '#8a7cc0', fi: 1.15,
    sky: '#b0a6d8', skyG: '#6a5a7a', si: 0.9, leak: '#5a3f7a', lamp: 9,
    post: { ...MOODS.dusk.post, haze: '#a9b6dc', hazeStart: 30, hazeEnd: 90, hazeAmount: 0.15, vignette: 0.16, vignetteColor: '#2a1a28', shadowTint: '#2a2048' } } },
});

// ---- tanah panggung ----------------------------------------------------------------------------------------------
H.printGround(({ g, ppu, X, Z, rnd: r, washes, torn, drifts }) => {
  washes([C.grass, C.grass, C.grassDark, C.grass]);
  const clearing = Array.from({ length: 36 }, (_, i) => { const a = i / 36 * Math.PI * 2, w = 1 + 0.08 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 7); return [FIRE[0] + Math.cos(a) * 9.5 * w, FIRE[1] + 1 + Math.sin(a) * 6 * w]; });
  torn(clearing, C.sand);
  const inner = clearing.map(([x, z]) => [FIRE[0] + (x - FIRE[0]) * 0.72, FIRE[1] + 1 + (z - FIRE[1] - 1) * 0.72]);
  torn(inner, P2.shade(C.sand, 0.08));
  const pit = Array.from({ length: 20 }, (_, i) => { const a = i / 20 * Math.PI * 2; return [FIRE[0] + Math.cos(a) * 2.1, FIRE[1] + Math.sin(a) * 1.5]; });
  torn(pit, C.earth);
  for (let k = 0; k < 260; k++) {   // jarum cemara dan kerikil
    const x = -W / 2 + r() * W, z = BACK_Z + r() * (FRONT_Z - BACK_Z), l = (0.25 + r() * 0.35) * ppu;
    g.strokeStyle = P2.rgba(r() < 0.5 ? '#6b5236' : '#9c7a4e', 0.55); g.lineWidth = 0.06 * ppu;
    const a = r() * 3.14; g.beginPath(); g.moveTo(X(x), Z(z)); g.lineTo(X(x) + Math.cos(a) * l, Z(z) + Math.sin(a) * l); g.stroke();
  }
  drifts((x, y) => { g.strokeStyle = P2.rgba(r() < 0.5 ? '#4f6d36' : '#93ad5e', 0.8); g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 3, y - 5 - r() * 5); g.stroke(); });
});

// ---- potongan dunia: siluet + cetakan berlapis ---------------------------------------------------------------------
const pineShape = (h) => {   // cemara bertingkat: 4-5 tingkat segitiga, batang di bawah
  const tiers = 4 + Math.floor(rnd() * 2), w = h * between(0.42, 0.5), trunkH = h * 0.1, pts = [[w * 0.07, 0], [w * 0.07, trunkH]];
  for (let i = 0; i < tiers; i++) { const t0 = trunkH + (h - trunkH) * i / tiers, t1 = trunkH + (h - trunkH) * (i + 1) / tiers, ww = w * (1 - i / tiers * 0.72) / 2; pts.push([ww, t0 + 0.05], [ww * 0.45, t1 - (h - trunkH) / tiers * 0.15]); }
  pts.push([0, h]);
  const right = pts.slice(), left = right.slice(0, -1).reverse().map(([x, y]) => [-x, y]);
  return P2.roughen([...right, ...left], rnd, { amp: 0.04 });
};
const paintPine = (col) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.12), 0.5); P.felt(0.5);
  P.layer((g) => { g.fillStyle = '#000'; for (let k = 0; k < 5; k++) { const y = box.y0 + box.h * (0.18 + k * 0.17); g.beginPath(); g.moveTo(box.x0, y); g.lineTo(box.x1, y); g.lineTo(box.x1, y - box.h * 0.025); g.lineTo(box.x0, y - box.h * 0.025); g.fill(); } }, P2.shade(col, -0.14), { lip: 0.6 });
  P.marks('tick', { color: C.pineTip, alpha: 0.6, size: 0.06, angle: 0.5, density: 0.7 });
  P.draw((g) => { g.fillStyle = C.trunk; g.fillRect(box.x0 + box.w * 0.44, box.y0 - 0.1, box.w * 0.12, box.h * 0.11); });
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.35, blurPx: 8 });
};
const roundTree = (h) => {   // pohon bulat: batang bercabang + mahkota bergelombang
  const crownR = h * 0.3, cy = h - crownR, pts = [];
  pts.push([0.22, 0], [0.18, cy - crownR * 0.7]);
  for (let i = 0; i <= 30; i++) { const a = -Math.PI / 2 + 0.35 + i / 30 * (Math.PI * 2 - 0.7), rr = crownR * (1 + 0.06 * Math.sin(a * 6)); pts.push([Math.cos(a) * rr * 0.95, cy + Math.sin(a) * rr]); }
  pts.push([-0.18, cy - crownR * 0.7], [-0.22, 0]);
  return pts;
};
const paintRound = (col) => (P) => {
  const { box } = P;
  P.fill(C.trunk);
  P.layer((g) => { const cx = (box.x0 + box.x1) / 2, cy = box.y1 - box.w * 0.48; g.beginPath(); g.ellipse(cx, cy, box.w * 0.5, box.w * 0.5, 0, 0, 7); g.fill(); }, col, { lip: 0.8 });
  P.layer((g) => { const cx = (box.x0 + box.x1) / 2, cy = box.y1 - box.w * 0.52; g.beginPath(); g.ellipse(cx - box.w * 0.06, cy + box.w * 0.05, box.w * 0.36, box.w * 0.34, 0, 0, 7); g.fill(); }, P2.shade(col, 0.14), { lip: 0.8 });
  P.draw((g) => {   // cabang di dalam mahkota
    const cx = (box.x0 + box.x1) / 2, cy = box.y1 - box.w * 0.5; g.strokeStyle = P2.shade(C.trunk, -0.05); g.lineCap = 'round';
    g.lineWidth = box.w * 0.07; g.beginPath(); g.moveTo(cx, cy - box.w * 0.45); g.lineTo(cx, cy + box.w * 0.1); g.stroke();
    g.lineWidth = box.w * 0.045; g.beginPath(); g.moveTo(cx, cy - box.w * 0.15); g.lineTo(cx - box.w * 0.22, cy + box.w * 0.2); g.moveTo(cx, cy - box.w * 0.05); g.lineTo(cx + box.w * 0.2, cy + box.w * 0.22); g.stroke();
  });
  P.marks('leaf', { color: P2.shade(col, -0.25), alpha: 0.5, size: 0.12, density: 0.5, region: { ...box, y0: box.y1 - box.w } });
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.3, blurPx: 8 });
};
const mountains = (k) => {   // satu kartu barisan gunung: 3-4 puncak
  const pts = [[W / 2 + 1, 0]], n = 4 - (k === 2 ? 1 : 0), base = [12, 10, 8][k];
  for (let i = 0; i <= 60; i++) { const x = W / 2 + 1 - i / 60 * (W + 2), t = (x + W / 2 + 1) / (W + 2) * n * Math.PI; pts.push([x, base * (0.55 + 0.45 * Math.abs(Math.sin(t + k * 0.9))) * (0.96 + 0.04 * Math.sin(i * 1.7))]); }
  pts.push([-W / 2 - 1, 0]);
  return pts;
};
const paintMountain = (col, snowLine) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(col, 0.08), P2.shade(col, -0.1), 0.2); P.felt(0.4);
  P.layer((g) => { g.beginPath(); g.rect(box.x0 - 1, box.y0 + box.h * snowLine, box.w + 2, box.h); g.fill(); }, C.snow, { lip: 0.7 });
  P.layer((g) => { for (let i = 0; i < 9; i++) { const x = box.x0 + box.w * (i + 0.5) / 9; g.beginPath(); g.moveTo(x, box.y0); g.lineTo(x + box.w * 0.04, box.y0 + box.h * 0.75); g.lineTo(x + box.w * 0.08, box.y0); g.fill(); } }, P2.shade(col, -0.18), { lip: 0.5 });
};
const flameShape = (h) => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.fire[0]); D.poly(g, [[-0.5, 0], [0.5, 0], [0.42, 0.45], [0.2, 0.75], [0.25, 1.05], [0, 1.4], [-0.08, 1.0], [-0.3, 0.8], [-0.45, 0.4]]);
  g.fillStyle = ink(C.fire[1], 'print'); D.poly(g, [[-0.36, 0.02], [0.36, 0.02], [0.3, 0.4], [0.12, 0.7], [0, 1.05], [-0.18, 0.7], [-0.32, 0.35]]);
  g.fillStyle = ink(C.fire[2], 'print'); D.poly(g, [[-0.22, 0.04], [0.22, 0.04], [0.16, 0.32], [0, 0.66], [-0.16, 0.32]]);
  g.fillStyle = ink(C.fire[3], 'print'); D.ell(g, 0, 0.16, 0.1, 0.14);
}, { w: 1.1, h: 1.45, name: 'api' }).map((v, i) => (i === 0 ? v.map(([x, y]) => [x * h / 1.4, y * h / 1.4]) : v));
const log = (len) => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.wood); D.rect(g, -len / 2, 0, len, 0.42, 0.18);
  g.fillStyle = ink('#c79a62', 'print'); D.ell(g, len / 2 - 0.2, 0.21, 0.16, 0.19);
  g.fillStyle = ink('#6b4428', 'print'); D.rect(g, -len / 2 + 0.2, 0.12, len * 0.6, 0.04); D.rect(g, -len / 2 + 0.4, 0.26, len * 0.5, 0.04);
}, { w: len + 0.1, h: 0.45, name: 'kayu' });
const stone = () => { const w = between(0.5, 0.75); return [P2.roughen(P2.shape.mound(rnd, { w, h: w * 0.6, lobes: 3, depth: 0.1 }), rnd), (P) => { P.gradient('#8a7f74', '#5e5650', 0.4); P.marks('dot', { color: '#c9bfb2', alpha: 0.4, size: 0.04, density: 0.5 }); P.innerShade('#2a2030', { alpha: 0.4, blurPx: 4 }); }]; };
const tuft = (w) => [P2.shape.mound(rnd, { w, h: w * 0.7, lobes: 7, depth: 0.45 }), (P) => { P.gradient(P2.shade(C.grass, 0.1), C.grassDark, 0.5); P.marks('tick', { color: '#b9cf7a', alpha: 0.6, size: 0.07, angle: 0.3 }); P.innerShade('#2a3a20', { alpha: 0.35, blurPx: 5 }); }];
const tentFront = P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.tent); D.poly(g, [[-2.2, 0], [2.2, 0], [0, 3.1]]);
  g.fillStyle = ink(C.tentDark, 'print'); D.poly(g, [[-0.75, 0], [0.75, 0], [0, 2.0]]);
  g.fillStyle = ink('#5a4430', 'print'); D.poly(g, [[-0.45, 0], [0.45, 0], [0, 1.45]]);
  g.fillStyle = ink('#c9573a', 'print'); D.rect(g, -2.0, 0.2, 4.0, 0.12);
}, { w: 4.6, h: 3.2, name: 'tenda' });
const tentSide = P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(P2.shade(C.tent, -0.08)); D.poly(g, [[-1.7, 0], [1.7, 0], [1.7, 2.75], [-1.7, 2.75]]);
  g.fillStyle = ink(P2.shade(C.tentDark, 0.05), 'print'); for (let k = 1; k < 4; k++) D.rect(g, -1.7 + k * 0.85, 0, 0.06, 2.75);
}, { w: 3.5, h: 2.8, name: 'tenda sisi' });

// anak-anak kertas: wajah terbaca, kostum berbeda, proporsi mainan; satu bertopi penyihir biru (dari referensi)
const KIDS = [
  { hair: '#7a3a1e', top: '#e0a23c', bottom: '#3f5f8a', skin: '#f2cfa8', skirt: false },
  { hair: '#3a2414', top: '#4f8a7a', bottom: '#2f3f5a', skin: '#e9bf94', skirt: false },
  { hair: '#c9763a', top: '#d9584a', bottom: '#d9584a', skin: '#f4d6b2', skirt: true },
  { hair: '#2a1a10', top: '#7a6ab0', bottom: '#3a3a4a', skin: '#d9a87c', skirt: false, hat: '#3f5fb0' },
  { hair: '#e0c070', top: '#e8e0cc', bottom: '#8a5a8a', skin: '#f4d6b2', skirt: true },
  { hair: '#5a3020', top: '#e07a2a', bottom: '#4a6a3a', skin: '#e9bf94', skirt: false },
];
const kid = (k, seated = false) => P2.drawnPiece((g, ink) => {
  const legY = seated ? 0.35 : 0;
  if (seated) { g.fillStyle = ink(k.bottom); D.rect(g, -0.34, 0.0, 0.68, 0.42, 0.1); g.fillStyle = ink('#3a2a20'); D.rect(g, -0.36, 0, 0.26, 0.14, 0.05); D.rect(g, 0.1, 0, 0.26, 0.14, 0.05); }
  else { g.fillStyle = ink(k.skirt ? k.skin : k.bottom); D.rect(g, -0.22, 0.12, 0.17, 0.75, 0.05); D.rect(g, 0.05, 0.12, 0.17, 0.75, 0.05); g.fillStyle = ink('#3a2a20'); D.rect(g, -0.26, 0, 0.23, 0.16, 0.06); D.rect(g, 0.03, 0, 0.23, 0.16, 0.06); }
  const bodyY = seated ? legY + 0.05 : 0.8;
  g.fillStyle = ink(k.top); if (k.skirt) D.poly(g, [[-0.45, bodyY], [0.45, bodyY], [0.24, bodyY + 0.95], [-0.24, bodyY + 0.95]]); else D.rect(g, -0.32, bodyY, 0.64, 0.95, 0.12);
  g.fillStyle = ink(k.skin); D.rect(g, -0.46, bodyY + 0.35, 0.16, 0.55, 0.07); D.rect(g, 0.3, bodyY + 0.35, 0.16, 0.55, 0.07);
  const hy = bodyY + 0.95 + 0.42;
  g.fillStyle = ink(k.skin); D.rect(g, -0.13, bodyY + 0.8, 0.26, 0.4);   // leher: kepala menyatu dengan badan
  g.fillStyle = ink(k.hair); D.ell(g, 0, hy + 0.06, 0.46, 0.46);
  g.fillStyle = ink(k.skin, 'print'); D.ell(g, 0, hy - 0.04, 0.38, 0.38);
  g.fillStyle = ink(k.hair, 'print'); D.poly(g, [[-0.4, hy + 0.12], [0.4, hy + 0.12], [0.3, hy + 0.36], [-0.3, hy + 0.36]]);
  g.fillStyle = ink('#2a1608', 'print'); D.ell(g, -0.13, hy - 0.02, 0.045, 0.06); D.ell(g, 0.13, hy - 0.02, 0.045, 0.06);
  g.fillStyle = ink('#e88a7a', 'print'); D.ell(g, -0.22, hy - 0.14, 0.07, 0.04); D.ell(g, 0.22, hy - 0.14, 0.07, 0.04);
  g.fillStyle = ink('#8a3a22', 'print'); D.rect(g, -0.07, hy - 0.2, 0.14, 0.035, 0.015);
  g.fillStyle = ink(P2.shade(k.top, -0.2), 'print'); D.rect(g, -0.3, bodyY + 0.4, 0.6, 0.06);
  if (k.hat) { g.fillStyle = ink(k.hat); D.poly(g, [[-0.55, hy + 0.3], [0.55, hy + 0.3], [0.15, hy + 1.25]]); g.fillStyle = ink('#f2d36a', 'print'); D.ell(g, 0.05, hy + 0.75, 0.06, 0.06); D.ell(g, -0.12, hy + 0.5, 0.05, 0.05); }
}, { w: 1.2, h: k.hat ? 3.6 : 2.7, name: 'anak' });

// ---- membangun dunia di dalam panggung ----------------------------------------------------------------------------
const pieces = [];
const pop = (pts, paint, o) => { const h = H.popup(pts, paint, { yaw: 0, ...o }); pieces.push(h); return h; };
// langit senja: kartu besar di dinding belakang (berlapis: gradasi + pita awan)
pop([[-W / 2, 0], [W / 2, 0], [W / 2, OPEN_H + 2], [-W / 2, OPEN_H + 2]], (P) => {
  const { box, g } = P;
  P.draw(() => { const gr = g.createLinearGradient(0, box.y1, 0, box.y0); gr.addColorStop(0, C.sky[0]); gr.addColorStop(0.28, C.sky[1]); gr.addColorStop(0.5, C.sky[2]); gr.addColorStop(0.66, C.sky[3]); gr.addColorStop(1, C.sky[3]); g.fillStyle = gr; g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, box.h + 2); });
  P.layer((gg) => { for (const [y, w, x] of [[0.62, 0.45, 0.08], [0.7, 0.32, 0.58], [0.56, 0.26, 0.64]]) { gg.beginPath(); gg.ellipse(box.x0 + box.w * (x + w / 2), box.y0 + box.h * y, box.w * w / 2, box.h * 0.014, 0, 0, 7); gg.fill(); } }, '#fbe2b8', { lip: 0.6, alpha: 0.9 });
  P.felt(0.4);
}, { x: 0, z: BACK_Z + 0.3, solid: 0 });
for (let k = 0; k < 3; k++) pop(mountains(k), paintMountain(C.mtn[k], [0.78, 0.82, 0.86][k]), { x: (k - 1) * 0.6, z: BACK_Z + 1.1 + k * 0.9 });
// baris cemara: makin depan makin besar, warna bergantian
rnd = P2.rng(31);
for (const [z, n, h0, h1] of [[-6.4, 9, 7.5, 10], [-5.0, 8, 8, 11], [-3.6, 7, 8.5, 12], [-2.4, 4, 9, 12]]) {
  for (let i = 0; i < n; i++) {
    const x = -W / 2 + 1.2 + (i + 0.5) * (W - 2.4) / n + between(-0.8, 0.8);
    if (z > -3 && Math.abs(x) < 4) continue;   // biarkan api terlihat
    pop(pineShape(between(h0, h1)), paintPine(C.pine[Math.floor(rnd() * 3)]), { x, z: z + between(-0.3, 0.3), cross: true, yaw: between(-0.35, 0.35), sway: 0.3 });
  }
}
// pohon bulat di antara cemara dan di sisi panggung
for (const [x, z, h, c] of [[-8.6, -1.2, 8.5, 0], [-5.4, -4.4, 6.5, 1], [6.2, -4.2, 6.8, 2], [9.0, -0.6, 9, 0], [-2.8, -5.6, 5.8, 1], [3.2, -5.8, 6, 0], [-10.2, 2.8, 7.5, 0], [10.4, 3.2, 7, 2]])
  pop(roundTree(h), paintRound(C.crown[c]), { x, z, cross: true, yaw: (x < 0 ? 0.3 : -0.3), sway: 0.4 });
// tenda di kanan (depan segitiga + atap miring)
{ const t = pop(...tentFront, { x: 5.6, z: 0.4, yaw: -0.35 }); pop(...tentSide, { x: 7.3, z: -1.2, yaw: -0.35 - 1.2, scale: 1 }); }
// api unggun: batu melingkar, kayu, api silang
rnd = P2.rng(77);
for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, x = FIRE[0] + Math.cos(a) * 1.45, z = FIRE[1] + Math.sin(a) * 1.0; pop(...stone(), { x, z, yaw: -a * 0.2 }); }
pop(...log(2.2), { x: FIRE[0] - 0.2, z: FIRE[1] + 0.2, yaw: 0.5 }); pop(...log(2.0), { x: FIRE[0] + 0.2, z: FIRE[1] - 0.1, yaw: -0.6 });
const flames = [pop(...flameShape(2.4), { x: FIRE[0], z: FIRE[1], cross: true, yaw: 0.4 }), pop(...flameShape(1.6), { x: FIRE[0] + 0.45, z: FIRE[1] + 0.4, cross: true, yaw: -0.3 }), pop(...flameShape(1.4), { x: FIRE[0] - 0.5, z: FIRE[1] + 0.35, cross: true, yaw: 0.9 })];
H.lamp(FIRE[0], 1.4, FIRE[1] + 0.6, 1.6, 16);
// anak-anak dan kayu duduk mengelilingi api (wajah menghadap penonton, sedikit miring ke api)
const kidsAt = [[-3.6, 1.0, false, 0.35], [-2.4, 3.3, true, 0.3], [-1.6, -1.4, false, 0.15], [1.7, -1.3, false, -0.15], [3.2, 2.2, false, -0.35], [3.9, 0.3, true, -0.4]];
const kidHandles = kidsAt.map(([x, z, seated, yaw], i) => pop(...kid(KIDS[i], seated), { x, z, yaw, scale: seated ? 1.0 : 1.05, sway: 0.15 }));
pop(...log(2.4), { x: -2.4, z: 3.2, yaw: 0.25 }); pop(...log(2.2), { x: 3.9, z: 0.2, yaw: -0.4 });
// rumput dan batu di tepi
rnd = P2.rng(91);
for (let i = 0; i < 22; i++) { const x = between(-W / 2 + 0.6, W / 2 - 0.6), z = between(-1.5, FRONT_Z - 0.6); if (Math.hypot(x - FIRE[0], (z - FIRE[1]) * 1.4) < 5.2) continue; pop(...tuft(between(0.9, 1.6)), { x, z, yaw: between(-0.3, 0.3), sway: 0.5 }); }

// ---- kotak teater kardus (statis, bukan pop-up) -------------------------------------------------------------------
const kraftPaint = (P) => {
  const { box, g } = P;
  P.gradient(P2.shade(C.kraft, 0.06), P2.shade(C.kraft, -0.08), 0.6); P.felt(0.7);
  P.marks('hatch', { color: P2.shade(C.kraft, -0.25), alpha: 0.12, size: 0.02, angle: 0.02 });
  P.draw(() => {   // selotip kertas di sudut
    g.fillStyle = P2.rgba(C.tape, 0.85);
    for (const [x, y, a] of [[box.x0 + 1.2, box.y1 - 1.0, 0.6], [box.x1 - 1.2, box.y1 - 1.0, -0.6], [box.x0 + 1.4, box.y0 + 7.2, -0.5], [box.x1 - 1.6, box.y0 + 7.0, 0.4], [box.x0 + box.w * 0.5, box.y0 + 1.6, 0.05]]) { g.save(); g.translate(x, y); g.rotate(a); g.fillRect(-1.1, -0.35, 2.2, 0.7); g.restore(); }
    g.fillStyle = '#3a2a1c'; g.fillRect(box.x0 + box.w * 0.38, box.y1 - 0.75, box.w * 0.24, 0.28);   // celah atas
    g.fillRect(box.x0 + box.w * 0.4, box.y0 + 2.4, box.w * 0.2, 0.28);                              // celah bawah
  });
};
const mk = (pts, paint, seed, o = {}) => makeCard(pts, { paint, paper: H.paper, thickness: 0.35, edgeWidth: 0.12, seed, pxPerUnit: 40, back: 'kraft', folds: [], contact: { amount: 0, height: 0.1 }, ...o });
const theatre = new H.THREE.Group();
{
  const FW = W + 4, top = OPEN_H + 4, bot = -7.5;
  const outer = [[-FW / 2, bot], [FW / 2, bot], [FW / 2, top], [-FW / 2, top]];
  const hole = [[-OPEN_W / 2, 0], [-OPEN_W / 2, OPEN_H], [OPEN_W / 2, OPEN_H], [OPEN_W / 2, 0]];
  const front = mk(outer, kraftPaint, 501, { holes: [hole] }); front.position.set(0, 0, FRONT_Z + 0.4); theatre.add(front);
  for (const s of [-1, 1]) {   // dinding samping dalam
    const side = mk([[0, -0.1], [FRONT_Z - BACK_Z, -0.1], [FRONT_Z - BACK_Z, top - 1], [0, top - 1]], (P) => { P.gradient(P2.shade(C.kraft, -0.1), P2.shade(C.kraft, -0.22), 0); P.felt(0.6); }, 510 + s);
    side.rotation.y = s * Math.PI / 2; side.position.set(s * W / 2, 0, s < 0 ? FRONT_Z : BACK_Z); if (s > 0) side.rotation.y = -Math.PI / 2;
    side.position.set(s * W / 2, 0, s < 0 ? BACK_Z : FRONT_Z); side.rotation.y = s < 0 ? -Math.PI / 2 : Math.PI / 2;
    theatre.add(side);
  }
  const ceil = mk([[-W / 2, 0], [W / 2, 0], [W / 2, FRONT_Z - BACK_Z], [-W / 2, FRONT_Z - BACK_Z]], (P) => { P.fill(P2.shade(C.kraft, -0.3)); P.felt(0.5); }, 520);
  ceil.rotation.x = Math.PI / 2; ceil.position.set(0, OPEN_H + 1.5, BACK_Z); theatre.add(ceil);
  // valance bergelombang + tirai samping yang diikat tali emas
  const val = [[-OPEN_W / 2 - 0.5, 0], ...Array.from({ length: 25 }, (_, i) => { const x = OPEN_W / 2 + 0.5 - i / 24 * (OPEN_W + 1); return [x, -0.45 + 0.45 * Math.abs(Math.sin(i / 24 * Math.PI * 8))]; }).reverse().slice(0, 0), [OPEN_W / 2 + 0.5, 0]];
  const scallop = [[OPEN_W / 2 + 0.5, 0]]; for (let i = 0; i <= 64; i++) { const x = OPEN_W / 2 + 0.5 - i / 64 * (OPEN_W + 1); scallop.push([x, -Math.abs(Math.sin(i / 64 * Math.PI * 8)) * 0.6]); } scallop.push([-OPEN_W / 2 - 0.5, 2.2], [OPEN_W / 2 + 0.5, 2.2]);
  void val;
  const valance = mk(scallop, (P) => { P.gradient(C.curtainLight, C.curtain, 0); P.marks('stripe', { color: C.curtainDark, alpha: 0.35, size: 0.05, angle: Math.PI / 2 }); P.layer((g) => { g.beginPath(); g.rect(P.box.x0 - 1, P.box.y0 + P.box.h * 0.32, P.box.w + 2, P.box.h * 0.06); g.fill(); }, C.curtainDark, { lip: 0.6 }); }, 530, { thickness: 0.12 });
  valance.position.set(0, OPEN_H - 2.2, FRONT_Z - 0.1); theatre.add(valance);
  const drapePaint = (P) => { const { box, g } = P; P.gradient(C.curtainLight, C.curtainDark, 0); P.draw(() => { for (let k = 0; k < 7; k++) { const x = box.x0 + box.w * (k + 0.5) / 7; const gr = g.createLinearGradient(x - box.w * 0.07, 0, x + box.w * 0.07, 0); gr.addColorStop(0, P2.rgba(C.curtainDark, 0.0)); gr.addColorStop(0.5, P2.rgba(C.curtainDark, 0.55)); gr.addColorStop(1, P2.rgba(C.curtainDark, 0.0)); g.fillStyle = gr; g.fillRect(x - box.w * 0.07, box.y0, box.w * 0.14, box.h); } }); P.felt(0.5); };
  for (const s of [-1, 1]) {   // tirai samping terikat: lebar di atas, menyempit di ikatan, melebar lagi di bawah
    const pts = [[0, 0], [2.3, 0], [1.4, 6.8], [1.2, 7.4], [2.0, 18.2], [3.2, OPEN_H], [0, OPEN_H]].map(([x, y]) => [s * x, y]);
    const d = mk(s < 0 ? pts : pts.slice().reverse(), drapePaint, 540 + s, { thickness: 0.12 });
    d.position.set(s * (OPEN_W / 2 + 0.2), 0, FRONT_Z - 0.35); theatre.add(d);
    const cord = mk([[-0.9, -0.12], [0.9, -0.12], [0.9, 0.12], [-0.9, 0.12]], (P) => { P.fill(C.gold); P.marks('hatch', { color: '#8a6a1a', alpha: 0.6, size: 0.25, angle: 0.8 }); }, 550 + s, { thickness: 0.1 });
    cord.position.set(s * (OPEN_W / 2 - 0.9), 7.1, FRONT_Z - 0.25); theatre.add(cord);
  }
  // panggung bawah dan tiang kayu
  const stand = mk([[-5, -16], [5, -16], [5, -9.5], [8.5, -9.5], [8.5, -7.6], [-8.5, -7.6], [-8.5, -9.5], [-5, -9.5]], (P) => { P.gradient('#a06a3c', '#6e4424', 1.2); P.marks('hatch', { color: '#5a3418', alpha: 0.35, size: 0.04, angle: 0.03 }); P.felt(0.5); }, 560);
  stand.position.set(0, 0, FRONT_Z); theatre.add(stand);
  // dinding ruangan di belakang kotak
  const wall = mk([[-120, -80], [120, -80], [120, 120], [-120, 120]], (P) => { P.fill(C.wall); P.felt(0.3); }, 570, { pxPerUnit: 2, thickness: 0.1 });
  wall.position.set(0, 0, BACK_Z - 6); theatre.add(wall);
}
H.scene.add(theatre);

// ---- tirai tengah yang membuka (engsel di tepi luar, putar ke dalam kotak) -------------------------------------------
const curtains = [-1, 1].map((s) => {
  const w = OPEN_W / 2 + 0.3, pts = [[0, 0], [w, 0], [w, OPEN_H - 0.5], [0, OPEN_H - 0.5]].map(([x, y]) => [-s * x, y]);
  const card = mk(s < 0 ? pts.slice().reverse() : pts, (P) => { const { box, g } = P; P.gradient(C.curtainLight, C.curtain, 0.2); P.draw(() => { for (let k = 0; k < 8; k++) { const x = box.x0 + box.w * (k + 0.5) / 8; const gr = g.createLinearGradient(x - box.w * 0.06, 0, x + box.w * 0.06, 0); gr.addColorStop(0, P2.rgba(C.curtainDark, 0)); gr.addColorStop(0.5, P2.rgba(C.curtainDark, 0.6)); gr.addColorStop(1, P2.rgba(C.curtainDark, 0)); g.fillStyle = gr; g.fillRect(x - box.w * 0.06, box.y0, box.w * 0.12, box.h); } P.felt(0.5); }); P.layer((gg) => { gg.beginPath(); gg.rect(box.x0 - 1, box.y0 + 0.6, box.w + 2, 0.35); gg.fill(); }, C.gold, { lip: 0.6 }); }, 600 + s, { thickness: 0.12 });
  const pivot = new H.THREE.Group(); pivot.position.set(s * (OPEN_W / 2), 0, FRONT_Z - 0.7); pivot.add(card); H.scene.add(pivot);
  return { pivot, s };
});
const curtainOpen = (t, t0) => { const u = Math.max(0, t - t0); if (u <= 0) return 0; return 1 - Math.exp(-4.2 * u) * Math.cos(5.5 * u); };   // overshoot kecil lalu diam

// ---- kehidupan: bara naik, kunang-kunang, asap ---------------------------------------------------------------------
const before = new Set(H.scene.children);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 2.6, seed: 5, wind: [0.3, 0.1], box: { w: 20, d: 16, h: 14 } });
life.motes({ count: 26, colors: ['#ffb347', '#ffd25a', '#ff7a2a'], size: [0.06, 0.11], speed: [0.15, 0.35], height: [0.6, 5], rise: 0.9, glow: 1.4, near: 3 });
life.flyers({ count: 10, colors: ['#ffe98a', '#f8f0a0'], size: 0.12, roam: 3.5, height: [1.2, 3.2], glow: 1.6, day: 1, night: 1 });
life.puffs({ at: [[FIRE[0], 2.8, FIRE[1]]], perEmitter: 2, life: 3.2, rise: 0.6, size: [0.12, 0.26], colors: ['#b9b0b8', '#a8a0ac'], day: 1, night: 1 });
life.setNight(0.5);
const lifeMeshes = H.scene.children.filter((o) => !before.has(o));   // bara, kunang-kunang, asap: baru tampil setelah tirai terbuka

// ---- garis waktu film -----------------------------------------------------------------------------------------------
const lerp = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t), clamp01 = (t) => Math.max(0, Math.min(1, t));
H.cue(1.7, () => H.setOpen(true));   // dunia berdiri setelah tirai terbuka
H.onStep((t, dt) => {
  if (!H._hid) {   // lantai cetak hanya di dalam kotak teater: potong dengan bidang klip, sembunyikan lantai luar
    H._hid = true; H.renderer.localClippingEnabled = true;
    const P = H.THREE.Plane, V = H.THREE.Vector3, clip = [new P(new V(0, 0, -1), FRONT_Z), new P(new V(0, 0, 1), -BACK_Z), new P(new V(1, 0, 0), W / 2), new P(new V(-1, 0, 0), W / 2)];
    for (const o of H.scene.children) if (o.isMesh && o.geometry?.type === 'PlaneGeometry') { if (o.geometry.parameters.width === 800) o.visible = false; else { o.material.clippingPlanes = clip; o.material.needsUpdate = true; } }
  }
  for (const { pivot, s } of curtains) pivot.rotation.y = -s * 1.35 * curtainOpen(t, s < 0 ? 0.8 : 0.9);
  flames.forEach((f, i) => { f.group.rotation.z = Math.sin(t * (9 + i * 2.3) + i) * 0.06; f.group.rotation.y = (i === 0 ? 0.4 : i === 1 ? -0.3 : 0.9) + Math.sin(t * (6 + i)) * 0.12; });
  for (const L of H.lampLights || []) L.intensity = (L.userData.base ??= L.intensity) * (0.82 + 0.12 * Math.sin(t * 13) + 0.08 * Math.sin(t * 29 + 1));
  life.update(dt, H.target);
  if (t < 2.8) for (const m of lifeMeshes) m.visible = false;
});
H.onRestart(() => life.reset(H.target));
H.setCameraController((t, dt, ctx) => {
  // wide: seluruh kotak teater -> dolly pelan masuk ke api dan anak-anak
  const u = ease(clamp01((t - 2.4) / (DUR - 2.6)));
  const fov = ctx.camera.fov * Math.PI / 180, frameH = lerp(Math.max(44, (W + 7) / ctx.camera.aspect), 15, u), lookY = lerp(3.5, 3.0, u), lookZ = lerp(4, FIRE[1], u);
  const dist = frameH / 2 / Math.tan(fov / 2), pitch = lerp(9, 13, u) * Math.PI / 180, drift = Math.sin(t * 0.6) * 0.4;
  ctx.target.set(drift * 0.3, lookY, lookZ);
  ctx.camera.position.set(drift + lerp(0, -1.2, u), lookY + Math.sin(pitch) * dist, lookZ + Math.cos(pitch) * dist);
  ctx.camera.lookAt(ctx.target);
  ctx.setFocus(FIRE[0], 2, FIRE[1]);
  ctx.post.o.focusBand = lerp(0.9, 0.42, u); ctx.post.o.ramp = lerp(0.5, 0.4, u); ctx.post.o.maxBlur = lerp(5, 11, u);
  ctx.fitShadow(ctx.lights, new H.THREE.Vector3(0, 2, 0));
});

H.start();
// sembunyikan lantai "di luar" bawaan harness: di luar kotak teater yang terlihat adalah dinding ruangan
H.scene.traverse((o) => { if (o.isMesh && o.geometry?.type === 'PlaneGeometry' && o.geometry.parameters?.width === 800) o.visible = false; });
H.scene.background = new H.THREE.Color(C.wall);

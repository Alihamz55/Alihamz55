import * as THREE from './lib/three.module.js';
import * as T from './toon.js';
import * as P from './paint.js';
import { SHOTS, TOTAL, shotAt, camAt, dofAt, LIGHTS, lightFor, actorsAt, worldAt, fxAt, overlayAt } from './story.js';

const W = 1080, H = 1920;
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.08, 1500);
const rx = (a) => a * Math.PI / 180;

// ---------- materials ----------
const grad = (() => { const d = new Uint8Array([90, 90, 90, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (opts) => new THREE.MeshToonMaterial({ gradientMap: grad, ...opts });
const texM = (c, rx_ = 1, ry_ = 1, color = '#ffffff') => toon({ map: P.tex(c, rx_, ry_), color });
const M = {
  plank: texM(P.planks(1), 1, 6), beam: texM(P.beam(2), 1, 2), beamDark: texM(P.beam(3, [28, 36, 30]), 1, 2),
  rot: texM(P.rotten(4), 1, 1), rotB: texM(P.rotten(14), 1, 1),
  stone: texM(P.stone(4), 1, 1), stoneMoss: texM(P.mossy(P.stone(4), 5, 1.2), 1, 1),
  grass: texM(P.grass(6), 40, 40), dirt: texM(P.dirt(7), 6, 30), plaster: texM(P.plaster(8), 1, 1), plaster2: texM(P.plaster(18, 28), 1, 1),
  roof: texM(P.roof(9), 2, 2), marble: texM(P.marble(10), 1, 1), marbleTop: toon({ color: '#ece2cf' }),
  trunk: toon({ color: '#6a4a32' }), cypress: toon({ color: '#3f6b36' }), pine: toon({ color: '#5c8a3c' }), bush: toon({ color: '#6c9a42' }),
  hill: toon({ color: '#7aa64c' }), hillFar: toon({ color: '#86ad60' }), mount: toon({ color: '#8fa7b8' }), snow: toon({ color: '#f4f6fa' }),
  iron: toon({ color: '#5c5a57' }), bronze: toon({ color: '#b08a4a' }), wood: toon({ color: '#7a5434' }), door: toon({ color: '#5a3a24' }),
  window: toon({ color: '#2b2430' }), red: toon({ color: '#b8282b' }),
};
// ---------- ink / normal-depth contract ----------
const NOINK = 'noink'; // userData flag: never outlined (cards, fx, water handled specially)
const ndMat = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vD; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vD = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*.5+.5, vD); }`,
  side: THREE.DoubleSide,
});
const cardNd = (map) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map } },
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv=uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(0.,0.,0.,vD); }`,
  side: THREE.DoubleSide,
});
const waterNd = new THREE.ShaderMaterial({
  vertexShader: `varying float vD; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `varying float vD; void main(){ gl_FragColor=vec4(.5,1.,.5,vD); }`,
});

// ---------- helpers ----------
const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, opts = {}) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = opts.cast ?? true; m.receiveShadow = true; parent.add(m); return m;
};
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const uvScale = (geo, su, sv) => { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv); return geo; };
/** box with world-scaled UVs per face (texel density 1 tile per `t` metres) */
const tbox = (w, h, d, t = 2) => {
  const g = box(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); }
  return g;
};

// ---------- sky ----------
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, sunCol: { value: new THREE.Color() }, sunSize: { value: 0 } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sunDir, sunCol; uniform float sunSize; varying vec3 vP;
    void main(){ float h = clamp(vP.y,0.,1.); vec3 c = mix(hor, top, pow(h, .55)); if(vP.y<0.) c = hor;
      float s = dot(normalize(vP), normalize(sunDir)); c += sunCol * (smoothstep(1.-sunSize, 1.-sunSize*.6, s) + .35*pow(max(s,0.), 24.)*step(.001,sunSize));
      gl_FragColor = vec4(c,1.); }`,
}));
sky.userData.sky = true; scene.add(sky);

// ---------- lights ----------
const hemi = new THREE.HemisphereLight('#ffffff', '#ffffff', 1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 2;
scene.add(sun); scene.add(sun.target);
scene.fog = new THREE.Fog('#ffffff', 40, 600);

// ---------- world ----------
const DECK = 0; // floor height of every set
const world = new THREE.Group(); scene.add(world);
const MW = {
  club: texM(P.planks(21), 1, 1, '#8a6a5a'), stageWood: texM(P.planks(22), 1, 1, '#d9a070'),
  brick: texM(P.stone(23, 262, 26, 30, 96, 40), 1, 1), velvet: toon({ color: '#b02a35' }), velvetDark: toon({ color: '#7a1822' }),
  floorWood: texM(P.planks(24), 1, 1, '#f0c898'), wallBlue: texM(P.plaster(25, 200), 1, 1, '#cfe3f0'), wallWarm: texM(P.plaster(26, 30), 1, 1, '#f6dcb4'),
  wallDim: texM(P.plaster(27, 250), 1, 1, '#a99cc4'), checker: texM(P.checker(28), 1, 1), stripe: texM(P.stripesTex(), 1, 1),
  wood: toon({ color: '#9a6a42' }), woodDark: toon({ color: '#5e3c26' }), white: toon({ color: '#f4f1ea' }), sheet: toon({ color: '#e6eef6' }),
  blanketY: toon({ color: '#f2c14e' }), blanketB: toon({ color: '#5f7bb5' }), metal: toon({ color: '#3a3f4a' }), black: toon({ color: '#2b2f3a' }),
  green: toon({ color: '#5aa04a' }), pot: toon({ color: '#c8643c' }), rug: toon({ color: '#d8645a' }), rug2: toon({ color: '#6aa6a0' }),
  curtain: toon({ color: '#7a5aa6' }), curtainB: toon({ color: '#d98a3c' }),
  shirtR: toon({ color: '#d8453b' }), shirtG: toon({ color: '#4fa36b' }), shirtB: toon({ color: '#3a7bd5' }), shirtY: toon({ color: '#f2b632' }), shirtP: toon({ color: '#c25a9a' }),
};
const basic = (c, opts = {}) => new THREE.MeshBasicMaterial({ map: P.tex(c), ...opts });
const glow = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: op < 1, opacity: op, fog: false });
const plane = (w, h, mat, x, y, z, parent = world) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.receiveShadow = true; parent.add(m); return m; };
const cyl = (r0, r1, h, mat, x, y, z, parent = world, seg = 16) => add(new THREE.CylinderGeometry(r0, r1, h, seg), mat, x, y, z, parent);

// ===== STAGE (x=0) =====
add(tbox(30, 0.2, 30, 2), MW.club, 0, -0.1, 4, world, { cast: false });
add(tbox(9, 0.5, 4.5, 1.2), MW.stageWood, 0, 0.25, -0.75, world);
add(tbox(9.1, 0.08, 0.12, 1), MW.woodDark, 0, 0.5, 1.5, world);
add(tbox(18, 9, 0.4, 1.4), MW.brick, 0, 4.5, -3.2, world);
for (const s of [-1, 1]) for (let i = 0; i < 7; i++) cyl(0.26, 0.3, 7.2, i % 2 ? MW.velvetDark : MW.velvet, s * (3.3 + i * 0.36), 3.6, -2.55 + (i % 2) * 0.12, world, 10);
add(tbox(10, 1.0, 0.4, 2), MW.velvet, 0, 6.6, -2.5, world);
plane(3.2, 0.94, basic(P.sign('MALAM KOMEDI', { font: 100, fg: '#ffd84a', glow: '#fff1b0', border: '#ff5a5a' }), { fog: false }), 0, 3.75, -2.98);
const stool = new THREE.Group(); stool.position.set(1.35, 0.5, -0.9); world.add(stool);
cyl(0.32, 0.32, 0.09, MW.woodDark, 0, 0.95, 0, stool);
for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.6; const l = cyl(0.035, 0.035, 0.95, MW.metal, Math.cos(a) * 0.22, 0.47, Math.sin(a) * 0.22, stool, 6); l.rotation.set(Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12); }
cyl(0.07, 0.06, 0.2, glow('#bfe6ff', 0.85), 0.05, 1.1, 0, stool, 10);
// spotlight beam + pool (no ink, no fog)
const beamMat = new THREE.MeshBasicMaterial({ color: '#e6d4ff', transparent: true, opacity: 0.11, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
const beamCone = new THREE.Mesh(new THREE.ConeGeometry(1.5, 7.5, 32, 1, true), beamMat); beamCone.position.set(0, 4.25, 0.3); beamCone.userData.ndSkip = true; world.add(beamCone);
const pool = new THREE.Mesh(new THREE.CircleGeometry(1.55, 40), new THREE.MeshBasicMaterial({ map: P.tex(P.radial('226,206,255', 0.55)), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.512, 0.2); pool.userData.ndSkip = true; world.add(pool);
for (let i = 0; i < 12; i++) { const b = add(new THREE.SphereGeometry(0.06, 8, 6), glow(i % 2 ? '#ff9ccb' : '#bfe6ff'), -4.2 + i * 0.76, 0.42, 1.56, world); b.userData.ndSkip = true; }
// ===== PENONTON (audience silhouettes) =====
const audG = new THREE.Group(); world.add(audG);
{ const cols = ['#2a2233', '#33283c', '#251d2c', '#3a2c40'], chair = toon({ color: '#5a1e2a' });
  let k = 0;
  for (const [ri, z] of [3.0, 3.8, 4.6, 5.4, 6.2, 7.0].entries()) for (let x = -4.0 + (ri % 2) * 0.4; x <= 4.2; x += 0.8) {
    k++; if (ri === 0 && Math.abs(x - 1.2) < 0.3) continue;
    const g = new THREE.Group(); g.position.set(x + Math.sin(k * 3.1) * 0.08, 0, z); audG.add(g); g.userData.ph = k * 1.7;
    const m = toon({ color: cols[k % 4] });
    add(tbox(0.5, 0.55, 0.32, 1), m, 0, 0.72 + (k % 3) * 0.04, 0, g);
    add(new THREE.SphereGeometry(0.17, 12, 10), m, 0, 1.2 + (k % 3) * 0.05, 0, g);
    add(tbox(0.56, 0.5, 0.08, 1), chair, 0, 0.62, 0.22, g); }
  // Asep's empty chair in the front row
  add(tbox(0.56, 0.5, 0.08, 1), chair, 1.2, 0.62, 3.25, world); add(tbox(0.5, 0.06, 0.4, 1), chair, 1.2, 0.42, 3.05, world);
}
// front curtain (intro only): two halves of velvet folds that slide open
const frontCurtain = [-1, 1].map((sd) => { const g = new THREE.Group(); world.add(g); g.userData.sd = sd;
  for (let i = 0; i < 12; i++) cyl(0.24, 0.27, 6.6, i % 2 ? MW.velvetDark : MW.velvet, sd * (0.2 + i * 0.4), 3.8, 1.25 + (i % 2) * 0.1, g, 10);
  return g; });


// ===== KAMAR KOS (x=-40), floor top at 0.5 like the stage =====
const RX = -40;
const MR = { floor: texM(P.planks(61), 1, 1, '#c9a07a'), wall: texM(P.plaster(62, 140), 1, 1, '#a8d5b8'), frame: toon({ color: '#f4f1ea' }),
  bed: toon({ color: '#6e4a32' }), sheet: toon({ color: '#e6eef6' }), blanket: toon({ color: '#5f7bb5' }), pillow: toon({ color: '#f7f2e6' }),
  desk: toon({ color: '#9a6a42' }), shade: toon({ color: '#ffd59a' }), poster: toon({ color: '#f28cb8' }), rug: toon({ color: '#f2c14e' }) };
add(tbox(10, 1.0, 9, 1.0), MR.floor, RX, 0, 0.5, world, { cast: false });
add(tbox(10, 6, 0.3, 2), MR.wall, RX, 3, -2.6, world);
for (const sd of [-1, 1]) add(tbox(0.3, 6, 9, 2), MR.wall, RX + sd * 3.6, 3, 1.4, world);
// window behind the comic: night sky + scrolling rain + white frame
const nightC = document.createElement('canvas'); nightC.width = 256; nightC.height = 256;
{ const g = nightC.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#0a1430'); gr.addColorStop(1, '#22305a'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#fff2c0'; g.beginPath(); g.arc(190, 60, 26, 0, 7); g.fill(); g.fillStyle = '#0e1838'; g.beginPath(); g.arc(178, 52, 24, 0, 7); g.fill();
  for (let i = 0; i < 9; i++) { const h = 40 + ((i * 53) % 70); g.fillStyle = '#121a36'; g.fillRect(i * 30 - 4, 256 - h, 26, h); for (let k = 0; k < 4; k++) if ((i + k) % 3) { g.fillStyle = '#ffd98a'; g.fillRect(i * 30 + 3 + (k % 2) * 10, 256 - h + 10 + (k >> 1) * 16, 6, 7); } } }
plane(1.7, 1.4, new THREE.MeshBasicMaterial({ map: P.tex(nightC), fog: false }), RX + 0.75, 2.55, -2.44);
const rainC = document.createElement('canvas'); rainC.width = 128; rainC.height = 256;
{ const g = rainC.getContext('2d'); g.strokeStyle = 'rgba(200,225,255,0.85)'; g.lineCap = 'round'; for (let i = 0; i < 40; i++) { const x = (i * 37) % 128, y = (i * 71) % 256; g.lineWidth = 1.5 + (i % 3); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 5, y + 26); g.stroke(); } }
const rainTex = P.tex(rainC, 2, 1);
// jendela siang (worldAt dayWin: 1): langit biru + awan + atap tetangga
const dayC = document.createElement('canvas'); dayC.width = 256; dayC.height = 256;
{ const g = dayC.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#5aa8f0'); gr.addColorStop(1, '#d8ecff'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#ffffff'; for (const [x, y, r] of [[60, 60, 22], [84, 54, 28], [110, 64, 20], [190, 96, 16], [208, 90, 20]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  for (let i = 0; i < 9; i++) { const h = 50 + ((i * 53) % 60); g.fillStyle = ['#c8643a', '#b85a3a', '#d8a070'][i % 3]; g.fillRect(i * 30 - 4, 256 - h, 26, h); g.fillStyle = '#8a3a2a'; g.beginPath(); g.moveTo(i * 30 - 8, 256 - h); g.lineTo(i * 30 + 9, 256 - h - 16); g.lineTo(i * 30 + 26, 256 - h); g.fill(); } }
const dayWin = plane(1.7, 1.4, new THREE.MeshBasicMaterial({ map: P.tex(dayC), fog: false }), RX + 0.75, 2.55, -2.435); dayWin.userData.ndSkip = true; dayWin.visible = false;
const rainWin = plane(1.7, 1.4, new THREE.MeshBasicMaterial({ map: rainTex, transparent: true, depthWrite: false, fog: false }), RX + 0.75, 2.55, -2.43); rainWin.userData.ndSkip = true; rainWin.visible = false;
for (const [w, h, x, y] of [[1.9, 0.12, 0.75, 3.3], [1.9, 0.12, 0.75, 1.8], [0.12, 1.6, -0.15, 2.55], [0.12, 1.6, 1.65, 2.55], [0.07, 1.4, 0.75, 2.55], [1.7, 0.07, 0.75, 2.55]]) add(tbox(w, h, 0.1, 1), MR.frame, RX + x, y, -2.4, world);
add(tbox(2.1, 0.1, 0.3, 1), MR.frame, RX + 0.75, 1.72, -2.3, world);
// bed (left), messy blanket + pillow
add(tbox(2.0, 0.35, 3.0, 1), MR.bed, RX - 2.3, 0.68, -0.8, world); add(tbox(1.9, 0.25, 2.9, 1), MR.sheet, RX - 2.3, 0.98, -0.8, world);
add(tbox(2.0, 1.1, 0.15, 1), MR.bed, RX - 2.3, 1.05, -2.3, world);
{ const p_ = add(tbox(1.2, 0.22, 0.6, 1), MR.pillow, RX - 2.3, 1.2, -1.9, world); p_.rotation.z = 0.08; }
{ const b_ = add(tbox(1.95, 0.18, 1.7, 1), MR.blanket, RX - 2.25, 1.17, -0.2, world); b_.rotation.set(0.05, 0.12, -0.04); }
// desk + warm lamp (right)
add(tbox(1.3, 0.08, 0.8, 1), MR.desk, RX + 2.6, 1.3, -1.6, world);
for (const [dx, dz] of [[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]]) add(tbox(0.08, 0.8, 0.08, 1), MR.desk, RX + 2.6 + dx, 0.9, -1.6 + dz, world);
cyl(0.03, 0.03, 0.5, MW.metal, RX + 2.9, 1.6, -1.8, world, 6); cyl(0.12, 0.25, 0.28, MR.shade, RX + 2.9, 1.9, -1.8, world, 14);
let deskGlow; { const lg = deskGlow = add(new THREE.SphereGeometry(0.9, 16, 12), new THREE.MeshBasicMaterial({ map: P.tex(P.radial('255,200,120', 0.35)), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }), RX + 2.9, 1.8, -1.6, world); lg.userData.ndSkip = true; }
// poster (heart) + rug
add(tbox(0.7, 0.9, 0.04, 1), MR.poster, RX - 1.0, 2.7, -2.43, world);
{ const r_ = add(new THREE.CylinderGeometry(1.3, 1.3, 0.02, 32), MR.rug, RX, 0.51, 0.3, world); r_.scale.z = 0.6; r_.receiveShadow = true; }


// ===== DEK KAPAL (x=80), film jadul: floor top at 0.5 =====
const SX = 80;
const MS = { deck: texM(P.planks(71), 1, 1, '#d9b48a'), white: toon({ color: '#f4efe2' }), red: toon({ color: '#c0392b' }), black: toon({ color: '#2b2522' }),
  hull: toon({ color: '#3a3330' }), rope: toon({ color: '#c8a46a' }) };
const seaC = document.createElement('canvas'); seaC.width = 256; seaC.height = 256;
{ const g = seaC.getContext('2d'); g.fillStyle = '#3f7896'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#8fc0d6'; g.lineWidth = 3; g.lineCap = 'round';
  for (let i = 0; i < 46; i++) { const x = (i * 83) % 256, y = (i * 47) % 256; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 9, y - 6, x + 18, y); g.stroke(); } }
const seaTex = P.tex(seaC, 40, 40);
{ const sea = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ map: seaTex })); sea.rotation.x = -Math.PI / 2; sea.position.set(SX, -0.6, -150); sea.userData.ndSkip = true; world.add(sea); }
add(tbox(9, 1.1, 6, 1.2), MS.deck, SX, -0.05, -0.2, world, { cast: false });
add(tbox(9.2, 1.4, 0.3, 1), MS.hull, SX, -0.3, 2.85, world, { cast: false });
// railing behind the hero
for (let i = 0; i < 13; i++) cyl(0.035, 0.035, 1.0, MS.white, SX - 4.2 + i * 0.7, 1.0, -2.7, world, 8);
add(tbox(8.8, 0.08, 0.08, 1), MS.white, SX, 1.5, -2.7, world); add(tbox(8.8, 0.05, 0.05, 1), MS.white, SX, 1.0, -2.7, world);
// lifebuoy on the rail
for (let k = 0; k < 8; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.1, 10, 24, Math.PI / 4), k % 2 ? MS.red : MS.white); t.position.set(SX - 1.5, 1.15, -2.62); t.rotation.z = k * Math.PI / 4; t.castShadow = true; world.add(t); }
// funnel + mast (left/back)
cyl(0.55, 0.6, 3.2, MS.white, SX - 2.9, 2.1, -1.9, world, 20); cyl(0.57, 0.57, 0.5, MS.black, SX - 2.9, 3.5, -1.9, world, 20);
cyl(0.06, 0.08, 6, MS.rope, SX + 2.6, 3.5, -2.2, world, 8); add(tbox(1.6, 0.06, 0.06, 1), MS.rope, SX + 2.6, 5.2, -2.2, world);
{ const r1 = cyl(0.015, 0.015, 4.3, MS.rope, SX + 3.5, 3.1, -2.4, world, 4); r1.rotation.z = 0.32; }


// ===== POS RONDA (x=120), malam kampung; floor top at 0.5 =====
const PX = 120;
const MP = { ground: texM(P.stone(81, 30, 8, 40, 64, 64), 1, 1, '#8a8478'), wall: texM(P.plaster(82, 35), 1, 1, '#e8c890'), wall2: texM(P.plaster(83, 190), 1, 1, '#9fc3c8'),
  wood: toon({ color: '#8a5a32' }), woodD: toon({ color: '#5e3c26' }), roof: toon({ color: '#9aa4ac' }), roofD: toon({ color: '#6e7880' }), door: toon({ color: '#6e4a32' }),
  kent: toon({ color: '#c8925a' }), pole: toon({ color: '#4a4f5a' }), sign: toon({ color: '#2b6a3a' }) };
add(tbox(60, 1.0, 40, 1.2), MP.ground, PX, 0, -5, world, { cast: false });
// house fronts behind
for (const [x, w, mat] of [[-4.2, 3.2, MP.wall], [-0.6, 3.6, MP.wall2], [3.2, 3.4, MP.wall]]) {
  add(tbox(w, 3.4, 0.3, 1.5), mat, PX + x, 2.2, -4.4, world);
  add(tbox(w + 0.3, 0.12, 0.9, 1), MP.roofD, PX + x, 3.95, -4.15, world);
  add(tbox(0.8, 1.7, 0.06, 1), MP.door, PX + x - w * 0.25, 1.35, -4.23, world);
  const win = plane(0.6, 0.45, glow('#ffd98a', 0.9), PX + x + w * 0.22, 2.1, -4.23); win.userData.ndSkip = true;
  add(tbox(0.7, 0.06, 0.08, 1), MP.woodD, PX + x + w * 0.22, 1.85, -4.2, world);
}
// pos ronda hut (left)
const HX_ = PX - 2.0, HZ = -1.2;
add(tbox(2.2, 0.12, 1.4, 1), MP.wood, HX_, 1.0, HZ, world);
for (const [dx, dz] of [[-1.0, -0.6], [1.0, -0.6], [-1.0, 0.6], [1.0, 0.6]]) add(tbox(0.1, 2.6, 0.1, 1), MP.woodD, HX_ + dx, 1.8, HZ + dz, world);
for (const [dx, dz] of [[-0.9, -0.5], [0.9, -0.5], [-0.9, 0.5], [0.9, 0.5]]) add(tbox(0.08, 0.5, 0.08, 1), MP.woodD, HX_ + dx, 0.75, HZ + dz, world);
{ const r_ = add(tbox(2.6, 0.08, 1.9, 1), MP.roof, HX_, 3.15, HZ, world); r_.rotation.x = 0.18; }
{ const k_ = cyl(0.09, 0.09, 0.6, MP.kent, HX_ + 0.95, 2.4, HZ + 0.62, world, 10); k_.rotation.z = 0.1; }
plane(1.4, 0.4, basic(P.sign('POS RONDA', { font: 120, bg: '#2b6a3a', fg: '#ffffff', glow: '#ffffff', border: '#ffd84a' }), { fog: false }), HX_, 2.85, HZ + 0.72);
// street lamp (right) with warm glow
cyl(0.05, 0.06, 4.2, MP.pole, PX + 2.4, 2.6, -1.6, world, 8);
add(tbox(0.7, 0.06, 0.06, 1), MP.pole, PX + 2.1, 4.7, -1.6, world);
{ const b_ = add(new THREE.SphereGeometry(0.14, 12, 8), glow('#fff2c0'), PX + 1.8, 4.6, -1.6, world); b_.userData.ndSkip = true; }
// plastic chairs + gorengan table (right front)
add(tbox(0.9, 0.06, 0.6, 1), MP.wood, PX + 1.9, 1.25, -0.6, world);
for (const [dx, dz] of [[-0.4, -0.25], [0.4, -0.25], [-0.4, 0.25], [0.4, 0.25]]) add(tbox(0.05, 0.7, 0.05, 1), MP.woodD, PX + 1.9 + dx, 0.88, -0.6 + dz, world);
for (let i = 0; i < 6; i++) add(new THREE.SphereGeometry(0.06, 8, 6), toon({ color: i % 2 ? '#d9a04a' : '#c8803a' }), PX + 1.7 + (i % 3) * 0.12, 1.32, -0.68 + Math.floor(i / 3) * 0.12, world);


// ===== WARUNG TERAS SORE (x=160); floor top at 0.5 =====
const WX = 160;
const MWg = { ground: texM(P.stone(91, 28, 20, 62, 80, 80), 1, 1, '#d8c0a0'), wall: texM(P.plaster(92, 45), 1, 1, '#f2d8a8'), counter: toon({ color: '#3a8f6a' }),
  glass: toon({ color: '#cfe8f0', transparent: true, opacity: 0.55 }), wood: toon({ color: '#9a6a42' }), woodD: toon({ color: '#5e3c26' }),
  awnA: toon({ color: '#3a8f6a' }), awnB: toon({ color: '#f4f1ea' }), pot: toon({ color: '#c8643c' }), leaf: toon({ color: '#5aa04a' }),
  jar: toon({ color: '#f7f2e6', transparent: true, opacity: 0.8 }), snack: toon({ color: '#e8a040' }), snack2: toon({ color: '#d8453b' }) };
add(tbox(54, 1.0, 40, 1.2), MWg.ground, WX - 3, 0, -5, world, { cast: false }); // x 130..184
add(tbox(9, 4.2, 0.3, 1.5), MWg.wall, WX, 2.6, -3.4, world);
// counter + glass display + jars
add(tbox(3.6, 1.0, 0.8, 1), MWg.counter, WX + 0.2, 1.0, -2.6, world);
add(tbox(3.6, 0.5, 0.7, 1), MWg.glass, WX + 0.2, 1.75, -2.6, world);
for (let i = 0; i < 6; i++) { cyl(0.16, 0.16, 0.32, MWg.jar, WX - 1.2 + i * 0.55, 2.16, -2.6, world, 14); cyl(0.12, 0.12, 0.2, i % 2 ? MWg.snack : MWg.snack2, WX - 1.2 + i * 0.55, 2.1, -2.6, world, 12); }
// striped awning
for (let i = 0; i < 12; i++) { const a_ = add(tbox(0.75, 0.06, 1.6, 1), i % 2 ? MWg.awnB : MWg.awnA, WX - 4.1 + i * 0.75, 3.75, -2.6, world); a_.rotation.x = 0.28; }
for (const dx of [-3.9, 3.9]) add(tbox(0.1, 3.3, 0.1, 1), MWg.woodD, WX + dx, 2.15, -1.9, world);
plane(2.6, 0.55, basic(P.sign('WARUNG BU INAH', { font: 110, bg: '#fff3d0', fg: '#c0302c', glow: '#ffffff', border: '#3a8f6a' }), { fog: false }), WX + 0.2, 4.35, -3.2);
// bench (left) + potted plants
add(tbox(1.8, 0.1, 0.5, 1), MWg.wood, WX - 2.6, 1.0, -1.6, world);
for (const dx of [-0.8, 0.8]) add(tbox(0.08, 0.5, 0.4, 1), MWg.woodD, WX - 2.6 + dx, 0.75, -1.6, world);
for (const dx of [-3.6, 3.4]) { cyl(0.28, 0.22, 0.5, MWg.pot, WX + dx, 0.75, -2.2, world, 12); const b_ = add(new THREE.SphereGeometry(0.45, 12, 10), MWg.leaf, WX + dx, 1.35, -2.2, world); b_.scale.y = 1.3; }


// ===== PANTAI SORE (x=200); sand top at 0.5 =====
const BX = 200;
const MB = { sand: texM(P.plaster(95, 40), 1, 1, '#f2d8a0'), trunk: toon({ color: '#9a6a42' }), leaf: toon({ color: '#3a9a4a' }),
  umbA: toon({ color: '#e0352b' }), umbB: toon({ color: '#f4f1ea' }), pole: toon({ color: '#d8d0c0' }), board: toon({ color: '#3ab0c8' }), board2: toon({ color: '#ffd84a' }) };
add(tbox(34, 1.0, 44, 1.2), MB.sand, BX + 3, 0, -16.0, world, { cast: false }); // x 186..220: pasir sampai ke laut, tidak bertumpuk dengan warung/rumah
{ const sea2 = new THREE.Mesh(new THREE.PlaneGeometry(400, 200), new THREE.MeshBasicMaterial({ map: P.tex(seaC, 40, 20) })); sea2.rotation.x = -Math.PI / 2; sea2.position.set(BX, 0.42, -108); sea2.userData.ndSkip = true; world.add(sea2); }
// palm tree (left)
for (let i = 0; i < 8; i++) { const c_ = cyl(0.16 - i * 0.008, 0.18 - i * 0.008, 0.6, MB.trunk, BX - 2.0 + i * 0.06, 0.8 + i * 0.58, -3.2, world, 10); c_.rotation.z = -0.08; }
for (let k = 0; k < 7; k++) { const a = k * Math.PI * 2 / 7; const l_ = add(new THREE.ConeGeometry(0.25, 2.2, 6), MB.leaf, BX - 1.55 + Math.cos(a) * 0.8, 5.3 + 0.1 * Math.sin(k), -3.2 + Math.sin(a) * 0.8, world); l_.rotation.set(Math.sin(a) * 1.3, 0, -Math.cos(a) * 1.3); }
// beach umbrella (right) + surfboard
cyl(0.04, 0.04, 2.6, MB.pole, BX + 1.9, 1.8, -2.6, world, 8);
for (let k = 0; k < 8; k++) { const seg = new THREE.Mesh(new THREE.ConeGeometry(1.4, 0.6, 16, 1, true, k * Math.PI / 4, Math.PI / 4), k % 2 ? MB.umbA : MB.umbB); seg.position.set(BX + 1.9, 3.2, -2.6); seg.castShadow = true; world.add(seg); }
{ const b_ = add(tbox(0.55, 2.2, 0.08, 1), MB.board, BX + 2.5, 1.55, -3.0, world); b_.rotation.z = 0.12; const s_ = add(tbox(0.1, 2.0, 0.09, 1), MB.board2, BX + 2.5, 1.55, -2.98, world); s_.rotation.z = 0.12; }

// ===== DEPAN RUMAH + PAGAR (x=240); ground top at 0.5 =====
const HR = 240;
const MRm = { road: texM(P.stone(101, 12, 4, 30, 60, 60), 1, 1, '#6a6a70'), side: texM(P.stone(102, 30, 20, 50, 70, 70), 1, 1, '#cfc6b4'),
  yard: texM(P.grass(103), 10, 10), wall: toon({ color: '#f8e2a0' }), wallB: texM(P.plaster(105, 190), 1, 1, '#bfe0d8'),
  genteng: texM(P.roof(106), 3, 2, "#ffd8c0"), gentengD: toon({ color: '#a8492a' }), fence: toon({ color: '#2f8a5a' }), fenceD: toon({ color: '#1f5f3e' }),
  pillar: texM(P.plaster(107, 20), 1, 1, '#f4efe2'), cap: toon({ color: '#c8643c' }), door: toon({ color: '#8a5a32' }), frame: toon({ color: '#f4f1ea' }),
  glass: toon({ color: '#9fd4ee' }), trunk: toon({ color: '#7a5434' }), leaf: toon({ color: '#4f9a3c' }), leaf2: toon({ color: '#6cb04a' }),
  pole: toon({ color: '#8a8478' }), wire: toon({ color: '#2b2f3a' }), pot: toon({ color: '#c8643c' }), line: toon({ color: '#f4f1ea' }),
  hill: toon({ color: '#7aa64c' }), mango: toon({ color: '#f2b632' }) };
add(tbox(60, 1.0, 40.1, 1.2), MRm.yard, HR + 10, 0, -19.95, world, { cast: false }); // x 220..280 (tidak bertumpuk dengan pantai)           // yard/ground behind
add(tbox(60, 1.0, 3.2, 1.2), MRm.road, HR + 10, -0.02, 3.6, world, { cast: false });      // asphalt road (front)
for (let i = 0; i < 14; i++) add(tbox(1.2, 0.02, 0.12, 1), MRm.line, HR - 26 + i * 4, 0.49, 3.6, world, { cast: false });
add(tbox(60, 1.06, 2.0, 1.2), MRm.side, HR + 10, 0.03, 1.1, world, { cast: false });       // sidewalk in front of the fence
add(tbox(60, 1.06, 2.0, 1.2), MRm.side, HR + 10, 0.03, 6.2, world, { cast: false }); // trotoar seberang (delman)
add(tbox(60, 1.0, 14, 1.2), MRm.yard, HR + 10, 0, 14.2, world, { cast: false });
// house
add(tbox(9, 3.4, 0.3, 1.5), MRm.wall, HR, 2.2, -4.2, world).receiveShadow = false;
for (const sd of [-1, 1]) add(tbox(0.3, 3.4, 3, 1.5), MRm.wall, HR + sd * 4.35, 2.2, -2.85, world);
for (const sd of [-1, 1]) { const r_ = add(tbox(10.2, 0.14, 3.4, 1.2), MRm.genteng, HR, 4.55 + 0.0, -3.0 + sd * 1.45, world); r_.rotation.x = sd * 0.62; r_.position.y = 4.6; r_.position.z = -3.0 + sd * 1.32; }
add(tbox(10.3, 0.22, 0.22, 1), MRm.gentengD, HR, 5.55, -3.0, world);
add(tbox(10.2, 0.16, 0.3, 1), MRm.gentengD, HR, 3.92, -1.55, world);
{ const tri = new THREE.Shape([new THREE.Vector2(-1.6, 0), new THREE.Vector2(1.6, 0), new THREE.Vector2(0, 1.6)]);
  for (const sd of [-1, 1]) { const m_ = add(new THREE.ShapeGeometry(tri), MRm.wall, HR + sd * 4.5, 3.9, -3.0, world); m_.rotation.y = Math.PI / 2; m_.material = toon({ color: '#f6e0a0', side: THREE.DoubleSide }); } }
add(tbox(1.1, 2.2, 0.08, 1), MRm.door, HR + 0.2, 1.6, -4.03, world);
add(tbox(1.3, 0.12, 0.12, 1), MRm.frame, HR + 0.2, 2.75, -4.0, world);
add(new THREE.SphereGeometry(0.05, 8, 6), toon({ color: '#ffd84a' }), HR + 0.6, 1.6, -3.97, world);
for (const dx of [-2.6, 2.8]) { add(tbox(1.5, 1.2, 0.06, 1), MRm.glass, HR + dx, 2.2, -4.03, world);
  for (const [w, h, x, y] of [[1.7, 0.1, 0, 0.62], [1.7, 0.1, 0, -0.62], [0.1, 1.3, -0.78, 0], [0.1, 1.3, 0.78, 0], [0.07, 1.2, 0, 0]]) add(tbox(w, h, 0.1, 1), MRm.frame, HR + dx + x, 2.2 + y, -3.98, world); }
plane(1.2, 0.36, basic(P.sign('No. 17', { font: 120, bg: '#ffffff', fg: '#2b2f3a', glow: '#ffffff', border: '#2f8a5a' }), { fog: false }), HR - 1.0, 3.1, -4.02);
// teras pillars + pots
for (const dx of [-3.9, 3.9]) add(tbox(0.25, 3.0, 0.25, 1), MRm.pillar, HR + dx, 2.0, -1.6, world);
for (const dx of [-1.4, 1.8, -3.2]) { cyl(0.22, 0.17, 0.4, MRm.pot, HR + dx, 0.7, -2.2, world, 12); const b_ = add(new THREE.SphereGeometry(0.34, 12, 10), MRm.leaf2, HR + dx, 1.15, -2.2, world); b_.scale.y = 1.2; }
// FENCE (pagar besi hijau) along z=0.1 with brick pillars and a gate
const FZ = 0.1;
for (const dx of [-4.8, -1.2, 1.2, 4.8]) { add(tbox(0.42, 1.7, 0.42, 1), MRm.pillar, HR + dx, 1.35, FZ, world); add(tbox(0.52, 0.14, 0.52, 1), MRm.cap, HR + dx, 2.26, FZ, world); }
add(tbox(9.6, 0.32, 0.3, 1), MRm.pillar, HR, 0.66, FZ, world);
for (const [a, b_] of [[-4.6, -1.4], [-1.0, 1.0], [1.4, 4.6]]) {
  const gate = a === -1.0, top = gate ? 1.85 : 1.65;
  add(tbox(b_ - a, 0.07, 0.07, 1), MRm.fenceD, HR + (a + b_) / 2, top, FZ, world);
  add(tbox(b_ - a, 0.06, 0.06, 1), MRm.fenceD, HR + (a + b_) / 2, 1.0, FZ, world);
  for (let x = a + 0.12; x < b_ - 0.05; x += 0.2) { cyl(0.025, 0.025, top - 0.82, MRm.fence, HR + x, 0.82 + (top - 0.82) / 2, FZ, world, 6);
    const sp = add(new THREE.ConeGeometry(0.05, 0.14, 6), MRm.fenceD, HR + x, top + 0.09, FZ, world); }
}
// mango tree (left, in the yard) + electric pole with wires (right, sidewalk)
cyl(0.18, 0.24, 3.2, MRm.trunk, HR - 6.3, 2.1, -1.4, world, 10);
for (const [x, y, z, r] of [[-6.3, 4.1, -1.4, 1.5], [-5.4, 3.7, -1.0, 1.1], [-7.1, 3.6, -1.6, 1.1], [-6.0, 4.9, -1.7, 1.0]]) { const b_ = add(new THREE.SphereGeometry(r, 14, 10), MRm.leaf, HR + x, y, z, world); b_.scale.y = 0.85; }
for (const [x, y, z] of [[-5.3, 3.3, -0.2], [-6.6, 3.2, -0.3], [-5.9, 3.9, -0.3]]) add(new THREE.SphereGeometry(0.13, 8, 6), MRm.mango, HR + x, y, z, world);
cyl(0.1, 0.12, 7.5, MRm.pole, HR + 6.0, 4.25, 1.6, world, 8);
add(tbox(1.4, 0.1, 0.1, 1), MRm.pole, HR + 6.0, 7.6, 1.6, world);
for (const dy of [0, 0.25]) { const w_ = cyl(0.012, 0.012, 30, MRm.wire, HR + 0, 7.45 - dy, 1.6, world, 4); w_.rotation.z = Math.PI / 2 + 0.01; w_.castShadow = false; }
// far hills + neighbour houses
for (const [x, z, r, c] of [[-14, -22, 9, MRm.hill], [6, -26, 12, MRm.hill], [22, -22, 8, MRm.hill]]) { const h_ = add(new THREE.SphereGeometry(r, 20, 12), c, HR + x, -2, z, world, { cast: false }); h_.scale.y = 0.6; }
for (const [x, mat] of [[-11, MRm.wallB], [11, MRm.wallB]]) { add(tbox(5, 3.0, 4, 1.5), mat, HR + x, 2.0, -4.5, world); const r_ = add(tbox(5.6, 0.14, 4.6, 1.2), MRm.genteng, HR + x, 3.7, -4.5, world); r_.rotation.x = 0.1; }
// ===== SET "GANG MALAM" (dipakai video Token Habis, worldAt gang: 1): tetangga terang, No.17 gelap, meteran token =====
const gangG = new THREE.Group(); world.add(gangG); gangG.visible = false;
{ const warm = glow('#ffd88a'), halo = (r, x, y, z, rgb = '255,210,130', a = 0.5) => { const m_ = add(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshBasicMaterial({ map: P.tex(P.radial(rgb, a)), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }), x, y, z, gangG); m_.userData.ndSkip = true; return m_; };
  // rumah tetangga kanan (dekat, terlihat di shot lebar)
  add(tbox(3.0, 3.0, 3.0, 1.5), toon({ color: '#e8b8c8' }), HR + 6.0, 2.0, -3.0, gangG);
  { const r_ = add(tbox(3.4, 0.14, 3.6, 1.2), MRm.genteng, HR + 6.0, 3.65, -3.0, gangG); r_.rotation.x = 0.12; }
  for (const dx of [-0.75, 0.75]) { add(tbox(0.9, 0.9, 0.06, 1), warm, HR + 6.0 + dx, 2.2, -1.48, gangG); add(tbox(1.0, 0.08, 0.1, 1), MRm.frame, HR + 6.0 + dx, 2.68, -1.45, gangG); }
  halo(1.4, HR + 6.0, 2.2, -1.3);
  for (const dx of [-2.6, 2.8]) add(tbox(1.5, 1.2, 0.04, 1), glow('#141a30'), HR + dx, 2.2, -3.96, gangG); // jendela No.17 gelap
  // rumah tetangga kiri (di balik pohon mangga)
  add(tbox(3.4, 3.0, 3.0, 1.5), toon({ color: '#c8e0a8' }), HR - 7.2, 2.0, -3.8, gangG);
  add(tbox(0.9, 0.9, 0.06, 1), warm, HR - 6.6, 2.2, -2.28, gangG); halo(1.2, HR - 6.6, 2.2, -2.1);
  // jendela terang rumah-rumah jauh
  for (const [x, z] of [[-11, -2.45], [-10, -2.45], [10, -2.45], [12, -2.45]]) { add(tbox(0.8, 0.8, 0.06, 1), warm, HR + x, 2.1, z, gangG); halo(0.9, HR + x, 2.1, z + 0.2, '255,210,130', 0.4); }
  // lampu jalan di tiang listrik (menyala)
  add(tbox(0.9, 0.08, 0.08, 1), MRm.pole, HR + 5.6, 5.8, 1.6, gangG); add(tbox(0.3, 0.12, 0.2, 1), glow('#fff4d0'), HR + 5.2, 5.72, 1.6, gangG); halo(2.6, HR + 5.2, 5.5, 1.6, '255,236,190', 0.45);
  // meteran token di dinding No.17 (kanan pintu): kotak abu, layar hijau redup, LED merah
  add(tbox(0.42, 0.62, 0.14, 1), toon({ color: '#d8dcd8' }), HR + 1.35, 2.15, -3.98, gangG);
  add(tbox(0.3, 0.12, 0.02, 1), glow('#5a8a5a'), HR + 1.35, 2.3, -3.9, gangG);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) add(tbox(0.06, 0.05, 0.02, 1), toon({ color: '#3a3f4a' }), HR + 1.25 + i * 0.1, 2.12 - j * 0.07, -3.9, gangG);
  const led = add(new THREE.SphereGeometry(0.035, 8, 6), glow('#ff3030'), HR + 1.5, 2.38, -3.89, gangG); gangG.userData.led = led; gangG.userData.ledHalo = halo(0.25, HR + 1.5, 2.38, -3.85, '255,60,60', 0.6); }

// night sky stars (flashback on the roof)
const starsG = new THREE.Group(); world.add(starsG); starsG.visible = false;
for (let i = 0; i < 70; i++) { const a = i * 2.399, r = 30 + (i * 37) % 60; const st = add(new THREE.SphereGeometry(0.12 + (i % 4) * 0.05, 6, 4), glow(i % 5 ? '#fff6d0' : '#bfe6ff'), HR + Math.cos(a) * r * 0.9, 12 + (i * 53) % 34, -40 - Math.sin(a) * 10, starsG); st.userData.ndSkip = true; st.castShadow = false; }
{ const moon = add(new THREE.SphereGeometry(2.4, 24, 16), glow('#fff3c4'), HR - 1.5, 31, -60, starsG); moon.userData.ndSkip = true;
  const halo = add(new THREE.SphereGeometry(4.5, 24, 16), new THREE.MeshBasicMaterial({ map: P.tex(P.radial('255,240,190', 0.35)), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }), HR - 1.5, 31, -62, starsG); halo.userData.ndSkip = true; }
for (const dx of [-2.6, 2.8]) { const wl = plane(1.45, 1.15, glow('#ffd98a', 0.85), HR + dx, 2.2, -3.99, starsG); wl.userData.ndSkip = true; }
{ const big = add(new THREE.OctahedronGeometry(0.9, 0), glow('#ffe066'), HR - 4, 20, -40, starsG); big.userData.ndSkip = true; big.userData.bigStar = true; starsG.userData.big = big; }

// ===== PERKEMAHAN GUNUNG (x=320), malam; ground top at 0.5 =====
const MX = 320;
const MG = { ground: texM(P.grass(121), 12, 12, '#7a9a6a'), dirt: texM(P.dirt(122), 2, 2, '#b89a7a'), pine: toon({ color: '#2f5a3e' }), pine2: toon({ color: '#3d6e48' }),
  trunk: toon({ color: '#5a3e2a' }), rock: toon({ color: '#7a8088' }), tent: toon({ color: '#e8742c' }), tentD: toon({ color: '#3a2418' }),
  log: toon({ color: '#6a4428' }), mountA: toon({ color: '#2c3c5c' }), mountB: toon({ color: '#3a4c70' }), snow: toon({ color: '#dfe6f2' }) };
add(tbox(90, 1.0, 70, 1.2), MG.ground, MX, 0, -20, world, { cast: false });
{ const d_ = add(new THREE.CylinderGeometry(1.5, 1.5, 0.04, 24), MG.dirt, MX, 0.51, -0.2, world, { cast: false }); }
// far mountains (night silhouettes) with snow caps
for (const [x, z, r, h, m] of [[-26, -60, 18, 22, MG.mountA], [0, -75, 26, 30, MG.mountB], [24, -58, 16, 18, MG.mountA], [-8, -50, 12, 13, MG.mountB], [12, -46, 10, 11, MG.mountA]]) {
  add(new THREE.ConeGeometry(r, h, 7), m, MX + x, h / 2 - 1, z, world, { cast: false });
  add(new THREE.ConeGeometry(r * 0.28, h * 0.28, 7), MG.snow, MX + x, h - 1 - h * 0.14 + 0.05, z, world, { cast: false }); }
// pine forest around the clearing
const pineAt = (x, z, k = 1) => { cyl(0.12 * k, 0.16 * k, 1.2 * k, MG.trunk, MX + x, 0.5 + 0.6 * k, z, world, 8);
  for (let i = 0; i < 3; i++) add(new THREE.ConeGeometry((1.15 - i * 0.28) * k, 1.5 * k, 9), i % 2 ? MG.pine2 : MG.pine, MX + x, 0.5 + (1.5 + i * 0.85) * k, z, world); };
for (const [x, z, k] of [[-5.2, -3.5, 1.3], [-3.6, -5.5, 1.5], [-6.8, -1.2, 1.2], [4.6, -3.0, 1.35], [6.2, -5.8, 1.6], [3.2, -6.8, 1.2], [7.4, -1.0, 1.1], [-1.2, -8.5, 1.6], [1.6, -10, 1.8], [-8.5, -7, 1.7], [9, -8, 1.7], [-4.5, -11, 2], [5.5, -12, 2]]) pineAt(x, z, k);
// tent (left-back) as a 4-sided pyramid
{ const t_ = add(new THREE.ConeGeometry(1.35, 1.7, 4), MG.tent, MX - 2.3, 0.5 + 0.85, -2.0, world); t_.rotation.y = Math.PI / 4;
  const dr = add(new THREE.ConeGeometry(0.42, 0.95, 3), MG.tentD, MX - 2.3, 0.5 + 0.47, -1.08, world); dr.scale.z = 0.05; }
// rocks
for (const [x, z, r] of [[2.6, -1.6, 0.45], [3.1, -1.2, 0.28], [-3.6, 0.2, 0.35], [1.9, -3.4, 0.6]]) { const r_ = add(new THREE.DodecahedronGeometry(r, 0), MG.rock, MX + x, 0.5 + r * 0.55, z, world); r_.scale.y = 0.7; }
// campfire: logs + stone ring + warm glow
for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; add(new THREE.DodecahedronGeometry(0.1, 0), MG.rock, MX + Math.cos(a) * 0.42, 0.56, -0.2 + Math.sin(a) * 0.42, world); }
for (const r of [0.5, -0.6, 1.6]) { const l_ = cyl(0.06, 0.06, 0.75, MG.log, MX, 0.6, -0.2, world, 8); l_.rotation.z = Math.PI / 2; l_.rotation.y = r; }
{ const fg = add(new THREE.SphereGeometry(0.9, 16, 12), new THREE.MeshBasicMaterial({ map: P.tex(P.radial('255,150,60', 0.22)), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }), MX, 1.0, -0.2, world); fg.userData.ndSkip = true; }
// moon + stars
{ const mn = add(new THREE.SphereGeometry(2.2, 24, 16), glow('#fff3c4'), MX + 9, 26, -70, world); mn.userData.ndSkip = true;
  const hl = add(new THREE.SphereGeometry(5, 24, 16), new THREE.MeshBasicMaterial({ map: P.tex(P.radial('255,240,190', 0.3)), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }), MX + 9, 26, -71, world); hl.userData.ndSkip = true;
  for (let i = 0; i < 80; i++) { const a = i * 2.399, r = 25 + (i * 37) % 55; const st = add(new THREE.SphereGeometry(0.1 + (i % 4) * 0.05, 6, 4), glow(i % 5 ? '#fff6d0' : '#bfe6ff'), MX + Math.cos(a) * r, 16 + (i * 13) % 30, -75 + Math.sin(a) * 8, world); st.userData.ndSkip = true; } }

const TEXQ = [];
const texFile = (url, rx = 1, ry = 1, color = '#ffffff') => { const t = new THREE.Texture(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  TEXQ.push(new Promise((res) => { const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; res(); }; im.onerror = () => res(); im.src = url; })); return toon({ map: t, color }); };
// ===== PASAR TRADISIONAL (x=400), pagi; ground top at 0.5 =====
const PQ = 400;
const MPs = { floor: texFile('tex/gravel.jpg', 14, 10), wood: texFile('tex/wood.jpg', 1, 0.5), woodD: texFile('tex/wood.jpg', 0.5, 1, '#8a6a52'), cloth: texFile('tex/cloth.jpg', 2, 1),
  chili: toon({ color: '#d42a1e' }), chiliD: toon({ color: '#a81a12' }), stem: toon({ color: '#3f8a2a' }), tomato: toon({ color: '#e8452c' }), onion: toon({ color: '#b84a7a' }),
  lime: toon({ color: '#8ac43a' }), basket: texFile('tex/wood.jpg', 2, 2, '#e8c890'), wall: texFile('tex/plaster.jpg', 4, 1), pole: toon({ color: '#5a5a62' }) };
add(tbox(40, 1.0, 30, 1.2), MPs.floor, PQ, 0, -10, world, { cast: false });
add(tbox(20, 5, 0.3, 1.5), MPs.wall, PQ, 2.5, -4.6, world);
// background stalls with striped tarps
const TARP = ['#e8452c', '#2f6ae8', '#f2b632', '#3f9a4a', '#e8742c'];
for (let i = 0; i < 7; i++) { const x = -6 + i * 2.0, c = TARP[i % TARP.length];
  add(tbox(1.8, 0.9, 1.0, 1), MPs.woodD, PQ + x, 0.95, -3.6, world);
  for (let k = 0; k < 6; k++) { const s_ = add(new THREE.SphereGeometry(0.12, 8, 6), [MPs.tomato, MPs.onion, MPs.lime, MPs.chili][(i + k) % 4], PQ + x - 0.6 + k * 0.24, 1.5, -3.5 + (k % 2) * 0.2, world); }
  for (let k = 0; k < 4; k++) { const t_ = add(tbox(0.46, 0.06, 1.3, 1), texFile('tex/tarp.jpg', 0.4, 1, k % 2 ? '#ffffff' : c), PQ + x - 0.69 + k * 0.46, 2.85, -3.4, world); t_.rotation.x = 0.28; }
  cyl(0.04, 0.04, 2.4, MPs.pole, PQ + x - 0.9, 1.7, -2.9, world, 6); cyl(0.04, 0.04, 2.4, MPs.pole, PQ + x + 0.9, 1.7, -2.9, world, 6);
  const b_ = add(new THREE.SphereGeometry(0.09, 10, 8), glow('#fff2b0'), PQ + x, 2.55, -3.0, world); b_.userData.ndSkip = true; }
// Mang Ujang's lapak: table + green cloth + chili mountain + baskets
const TXQ = PQ + 0.45, TZQ = -0.15;
add(tbox(1.9, 0.08, 0.9, 1), MPs.wood, TXQ, 1.24, TZQ, world);
add(tbox(1.92, 0.62, 0.04, 1), MPs.cloth, TXQ, 0.93, TZQ + 0.46, world);
for (const [dx, dz] of [[-0.85, -0.38], [0.85, -0.38], [-0.85, 0.38], [0.85, 0.38]]) add(tbox(0.07, 0.74, 0.07, 1), MPs.woodD, TXQ + dx, 0.87, TZQ + dz, world);
{ let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  for (let i = 0; i < 90; i++) { const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * 0.42, h = 0.3 * (1 - rr / 0.45) ** 1.2;
    const c_ = add(new THREE.ConeGeometry(0.035, 0.2, 6), rnd() < 0.3 ? MPs.chiliD : MPs.chili, TXQ - 0.25 + Math.cos(a) * rr, 1.31 + h * rnd(), TZQ + Math.sin(a) * rr * 0.6, world); c_.rotation.set(rnd() * 3, rnd() * 3, 1.3 + rnd()); } }
for (const [dx, m_] of [[0.55, MPs.tomato], [0.8, MPs.lime]]) { cyl(0.2, 0.15, 0.16, MPs.basket, TXQ + dx, 1.36, TZQ - 0.05, world, 14);
  for (let k = 0; k < 7; k++) add(new THREE.SphereGeometry(0.06, 8, 6), m_, TXQ + dx - 0.12 + (k % 4) * 0.08, 1.47 + (k > 3 ? 0.05 : 0), TZQ - 0.1 + (k % 2) * 0.08, world); }

// ===== DAPUR (x=480), sore hujan; floor top at 0.5 =====
const KX = 480;
const MK = { floor: texM(P.checker(141, '#e8e0d0', '#c8bca8'), 10, 10), tile: texM(P.checker(142, '#f4f1ea', '#e2ddd2'), 8, 4), wood: texFile('tex/wood.jpg', 1, 0.4), woodD: texFile('tex/wood.jpg', 0.6, 1, '#8a6a52'),
  steel: toon({ color: '#b8bcc4' }), dark: toon({ color: '#2a2a30' }), glass: toon({ color: '#3a4a5a' }), red: toon({ color: '#c8382c' }), ceil: texFile('tex/plaster.jpg', 3, 2, '#f0ece4'),
  bucket: toon({ color: '#2f6ae8' }), frame: toon({ color: '#f4f1ea' }) };
add(tbox(14, 1.0, 12, 1.2), MK.floor, KX, 0, -2, world, { cast: false });
add(tbox(14, 4.2, 0.3, 1.5), MK.tile, KX, 2.6, -2.4, world);
for (const sd of [-1, 1]) add(tbox(0.3, 4.2, 6, 1.5), MK.tile, KX + sd * 3.4, 2.6, 0.4, world);
add(tbox(7, 0.12, 6, 1.2), MK.ceil, KX, 4.0, 0.2, world, { cast: false });
{ const st = add(new THREE.CircleGeometry(0.32, 20), new THREE.MeshBasicMaterial({ color: '#8a7a60', transparent: true, opacity: 0.6 }), KX + 1.35, 3.93, 0.15, world); st.rotation.x = Math.PI / 2; st.userData.ndSkip = true; }
// counter + stove + oven along the back wall
add(tbox(4.4, 0.12, 0.9, 1), MK.wood, KX - 0.2, 1.42, -1.75, world);
add(tbox(4.4, 0.9, 0.85, 1), MK.woodD, KX - 0.2, 0.95, -1.75, world);
add(tbox(0.9, 0.08, 0.6, 1), MK.dark, KX - 1.4, 1.52, -1.75, world);
for (const dx of [-0.2, 0.2]) cyl(0.14, 0.14, 0.03, MK.steel, KX - 1.4 + dx, 1.57, -1.75, world, 16);
add(tbox(0.95, 0.7, 0.7, 1), MK.steel, KX + 0.9, 1.83, -1.75, world);
add(tbox(0.62, 0.4, 0.04, 1), MK.glass, KX + 0.82, 1.83, -1.39, world);
add(tbox(0.7, 0.04, 0.05, 1), MK.dark, KX + 0.82, 2.08, -1.37, world);
cyl(0.05, 0.05, 0.04, MK.dark, KX + 1.25, 1.95, -1.38, world, 12).rotation.x = Math.PI / 2;
// bowl + flour bag on the counter
cyl(0.24, 0.16, 0.18, toon({ color: '#e8e2d6' }), KX - 0.35, 1.57, -1.6, world, 18);
add(tbox(0.3, 0.42, 0.2, 1), toon({ color: '#f4e8c8' }), KX - 0.8, 1.69, -1.85, world);
// window with rain + shelf + bucket under the leak
plane(1.3, 1.0, new THREE.MeshBasicMaterial({ color: '#5a6a80' }), KX - 0.1, 2.85, -2.23);
for (const [w, h, x, y] of [[1.5, 0.1, -0.1, 3.37], [1.5, 0.1, -0.1, 2.33], [0.1, 1.1, -0.82, 2.85], [0.1, 1.1, 0.62, 2.85], [0.06, 1.0, -0.1, 2.85]]) add(tbox(w, h, 0.1, 1), MK.frame, KX + x, y, -2.2, world);
add(tbox(1.6, 0.06, 0.3, 1), MK.woodD, KX + 2.2, 2.7, -2.1, world);
for (let k = 0; k < 4; k++) cyl(0.08, 0.08, 0.24, [MK.red, MK.steel, toon({ color: '#f2b632' })][k % 3], KX + 1.6 + k * 0.38, 2.85, -2.1, world, 10);
cyl(0.2, 0.16, 0.32, MK.bucket, KX + 1.35, 0.66, 0.15, world, 16);

// ===== TERMINAL BANDARA (x=560), siang; lantai atas di y=0.5 =====
const AX = 560;
const MA = { floor: texM(P.checker(71, '#e8ecf0', '#cfd6de'), 1, 1), wall: texM(P.plaster(72, 30), 1, 1, '#eef3f8'), desk: toon({ color: '#3a5f95' }), deskTop: toon({ color: '#f4f1ea' }),
  metal: toon({ color: '#9aa4ae' }), seat: toon({ color: '#2f7ac8' }), glass: toon({ color: '#bfe2ff', transparent: true, opacity: 0.55 }), belt: toon({ color: '#2a2e36' }), sky: toon({ color: '#9fd0ff' }) };
add(tbox(24, 1.0, 16, 1.0), MA.floor, AX, 0, 0, world, { cast: false });
add(tbox(24, 6, 0.3, 2), MA.wall, AX, 3, -3.4, world);
// jendela kaca besar + langit di belakang
plane(10, 2.6, MA.sky, AX + 3.5, 2.9, -3.23); for (let i = 0; i < 6; i++) add(tbox(0.08, 2.7, 0.08, 1), MA.metal, AX - 1.5 + i * 2.0, 2.9, -3.2, world);
add(tbox(10.2, 0.1, 0.12, 1), MA.metal, AX + 3.5, 4.25, -3.2, world); add(tbox(10.2, 0.1, 0.12, 1), MA.metal, AX + 3.5, 1.6, -3.2, world);
plane(3.4, 0.6, basic(P.sign('KEBERANGKATAN', { font: 96, bg: '#1d3a6a', fg: '#ffffff', border: '#ffd84a' }), { fog: false }), AX - 2.6, 4.2, -3.2);
// meja check-in + timbangan bagasi
add(tbox(2.4, 1.0, 0.7, 1), MA.desk, AX - 1.6, 1.0, -1.4, world); add(tbox(2.5, 0.08, 0.8, 1), MA.deskTop, AX - 1.6, 1.54, -1.4, world);
plane(1.4, 0.32, basic(P.sign('CHECK-IN', { font: 90, bg: '#ffd84a', fg: '#1d3a6a' }), { fog: false }), AX - 1.6, 1.25, -1.04);
add(tbox(0.9, 0.12, 0.7, 1), MA.metal, AX - 0.1, 0.56, -1.3, world); add(tbox(0.5, 0.35, 0.08, 1), MA.belt, AX - 0.1, 0.8, -1.66, world);
// meja pemeriksaan (x-ray) dengan ban berjalan
add(tbox(2.2, 0.7, 0.8, 1), MA.belt, AX + 3.2, 0.85, -1.2, world); add(tbox(1.0, 1.1, 0.9, 1), MA.metal, AX + 3.2, 1.6, -1.2, world);
for (const dx of [-0.55, 0.55]) add(tbox(0.12, 2.3, 0.12, 1), MA.metal, AX + 5.0 + dx, 1.65, -0.6, world); add(tbox(1.25, 0.14, 0.14, 1), MA.metal, AX + 5.0, 2.8, -0.6, world);
// kursi tunggu
for (let i = 0; i < 5; i++) { add(tbox(0.5, 0.08, 0.5, 1), MA.seat, AX - 6 + i * 0.6, 0.95, -2.4, world); add(tbox(0.5, 0.5, 0.08, 1), MA.seat, AX - 6 + i * 0.6, 1.25, -2.62, world); }
add(tbox(3.0, 0.08, 0.1, 1), MA.metal, AX - 4.8, 0.75, -2.4, world);
// ===== KABIN PESAWAT (x=660) + KOKPIT (x=680) =====
const CXP = 660;
const MPS = { carpet: toon({ color: '#3a4a6a' }), wall: toon({ color: '#eef1f4' }), seat: toon({ color: '#2f5fa8' }), head: toon({ color: '#f4f1ea' }), bin: toon({ color: '#dfe4ea' }), sky: glow('#bfe2ff'), stripe: toon({ color: '#d8322f' }), dark: toon({ color: '#5a6470' }) };
add(tbox(5.4, 1.0, 14, 1.0), MPS.carpet, CXP, 0, -1, world, { cast: false });
for (const sx of [-1, 1]) { add(tbox(0.25, 4.2, 14, 2), MPS.wall, CXP + sx * 2.5, 2.1, -1, world); add(tbox(1.1, 0.55, 14, 1), MPS.bin, CXP + sx * 1.85, 3.25, -1, world);
  add(tbox(0.05, 0.06, 14, 1), MPS.stripe, CXP + sx * 2.36, 1.55, -1, world);
  for (let r = 0; r < 7; r++) { const z = 2.9 - r * 1.05; add(tbox(0.04, 0.42, 0.3, 1), MPS.sky, CXP + sx * 2.37, 2.1, z - 0.2, world);
    for (const k of [0.75, 1.4]) { const x = CXP + sx * k; add(tbox(0.56, 0.16, 0.55, 1), MPS.seat, x, 0.95, z, world); add(tbox(0.56, 1.0, 0.14, 1), MPS.seat, x, 1.45, z + 0.3, world); add(tbox(0.46, 0.22, 0.16, 1), MPS.head, x, 1.85, z + 0.3, world);
      add(tbox(0.1, 0.4, 0.5, 1), MPS.dark, x + 0.3, 0.75, z, world); } } }
add(tbox(5.4, 0.2, 14, 1), MPS.bin, CXP, 3.95, -1, world);
for (let r = 0; r < 7; r++) { const b = add(tbox(0.5, 0.04, 0.12, 1), glow('#fff6d8'), CXP, 3.84, 2.9 - r * 1.05, world); b.userData.ndSkip = true; }
add(tbox(5.4, 4.2, 0.2, 1), MPS.wall, CXP, 2.1, -4.6, world); add(tbox(0.95, 2.2, 0.1, 1), MPS.dark, CXP, 1.6, -4.45, world);
plane(1.0, 0.25, basic(P.sign('KOKPIT', { font: 90, bg: '#1d3a6a', fg: '#ffffff' }), { fog: false }), CXP, 2.95, -4.4);
{ const s17 = plane(0.42, 0.2, basic(P.sign('17A', { font: 110, bg: '#ffd84a', fg: '#1d3a6a' }), { fog: false }), CXP - 1.4, 2.85, 0.8 - 0.3); s17.rotation.y = Math.PI; }
add(tbox(6, 1.0, 8, 1.0), MPS.carpet, 680, 0, -1, world, { cast: false }); add(tbox(6, 5, 0.2, 1), MPS.dark, 680, 2.5, -2.6, world);
// ===== WEDDING HALL (x=40) =====
const HX = 40;
const MH = {
  floor: texM(P.checker(41, '#f6ead2', '#d8b878'), 1, 1), wall: texM(P.plaster(42, 40), 1, 1, '#f7ead6'),
  drape: texM(P.stripesTex('#fff6e6', '#f2dcae', 10), 1, 1), gold: toon({ color: '#e2b04a' }), goldDark: toon({ color: '#b8862e' }),
  cloth: toon({ color: '#fbf7ee' }), skirt: toon({ color: '#e9c46a' }), silver: toon({ color: '#c9cfd6' }), marble: toon({ color: '#f4efe6' }),
  pink: toon({ color: '#f28cb0' }), rose: toon({ color: '#e0577f' }), leaf: toon({ color: '#5aa04a' }), sofa: toon({ color: '#c0392b' }),
  bowl: toon({ color: '#ffd1dc', transparent: true, opacity: 0.85 }), rendang: toon({ color: '#6b3a1f' }),
};
add(tbox(18, 0.2, 12, 1.0), MH.floor, HX, -0.1, 0, world, { cast: false });
add(tbox(18, 6, 0.3, 2), MH.wall, HX, 3, -3.9, world);
add(tbox(0.3, 6, 10, 2), MH.wall, HX - 8, 3, 0.5, world);
add(tbox(0.3, 6, 10, 2), MH.wall, HX + 8.5, 3, 0.5, world);
// pelaminan: platform, draped backdrop with gold arch, sofa, flowers
add(tbox(5.6, 0.4, 2.4, 1), MH.goldDark, HX, 0.2, -2.6, world);
add(tbox(5.8, 0.06, 2.5, 1), MH.sofa, HX, 0.43, -2.6, world);
add(tbox(6.2, 4.2, 0.2, 1.4), MH.drape, HX, 2.5, -3.7, world);
for (let i = 0; i < 13; i++) { const a = Math.PI * i / 12; add(new THREE.SphereGeometry(0.16, 10, 8), MH.gold, HX + Math.cos(a) * 2.7, 2.2 + Math.sin(a) * 1.9, -3.55, world); }
for (const s of [-1, 1]) { add(tbox(0.3, 3.0, 0.3, 1), MH.gold, HX + s * 2.75, 1.9, -3.5, world);
  for (let k = 0; k < 7; k++) add(new THREE.SphereGeometry(0.22 + (k % 3) * 0.04, 10, 8), k % 2 ? MH.pink : MH.rose, HX + s * (2.4 + (k % 3) * 0.25), 0.55 + k * 0.42, -3.3 + (k % 2) * 0.2, world);
  cyl(0.28, 0.22, 0.6, MH.gold, HX + s * 3.4, 0.3, -1.5, world, 12); const b = add(new THREE.SphereGeometry(0.5, 12, 10), MH.leaf, HX + s * 3.4, 0.95, -1.5, world); b.scale.y = 1.2;
  for (let k = 0; k < 5; k++) add(new THREE.SphereGeometry(0.13, 8, 6), MH.pink, HX + s * 3.4 + Math.cos(k * 1.3) * 0.4, 1.05 + Math.sin(k * 2.1) * 0.35, -1.15, world); }
add(tbox(2.6, 0.5, 0.8, 1), MH.sofa, HX, 0.65, -3.05, world); add(tbox(2.6, 1.0, 0.25, 1), MH.sofa, HX, 1.2, -3.4, world);
for (const s of [-1, 1]) add(tbox(0.25, 0.8, 0.8, 1), MH.gold, HX + s * 1.4, 0.8, -3.05, world);
// buffet (prasmanan) on the left
const BUF = [HX - 3.8, -1.0];
add(tbox(3.0, 0.9, 1.0, 1), MH.skirt, BUF[0], 0.45, BUF[1], world); add(tbox(3.1, 0.06, 1.1, 1), MH.cloth, BUF[0], 0.93, BUF[1], world);
for (let i = 0; i < 3; i++) { const x = BUF[0] - 1.0 + i * 1.0; cyl(0.36, 0.3, 0.26, MH.silver, x, 1.09, BUF[1], world, 16);
  if (i === 1) for (let k = 0; k < 7; k++) add(new THREE.SphereGeometry(0.08, 8, 6), MH.rendang, x + Math.cos(k * 0.9) * 0.18, 1.24, BUF[1] + Math.sin(k * 0.9) * 0.16, world);
  else { const lid = add(new THREE.SphereGeometry(0.36, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), MH.silver, x, 1.22, BUF[1], world); lid.scale.y = 0.5; } }
for (let i = 0; i < 5; i++) cyl(0.14, 0.14, 0.03 + i * 0.012, MH.cloth, BUF[0] + 1.25, 0.98 + i * 0.012, BUF[1] + 0.25, world, 14);
// the pillar (tiang) to hide behind
const PIL = [HX - 1.6, 0.7];
cyl(0.36, 0.36, 4.6, MH.marble, PIL[0], 2.3, PIL[1], world, 20);
for (const y of [0.15, 4.45]) cyl(0.48, 0.48, 0.3, MH.gold, PIL[0], y, PIL[1], world, 20);
for (const y of [1.4, 2.6]) cyl(0.38, 0.38, 0.08, MH.gold, PIL[0], y, PIL[1], world, 20);
// es buah table on the right
const ESB = [HX + 4.6, -0.6];
cyl(0.7, 0.7, 0.07, MH.cloth, ESB[0], 1.0, ESB[1], world, 24); cyl(0.07, 0.07, 1.0, MH.goldDark, ESB[0], 0.5, ESB[1], world, 8); cyl(0.35, 0.35, 0.04, MH.goldDark, ESB[0], 0.02, ESB[1], world, 16);
const bowl = add(new THREE.SphereGeometry(0.42, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), MH.bowl, ESB[0], 1.45, ESB[1], world);
{ const cols = ['#ff5f5f', '#7dd38b', '#ffd84a', '#f2f2f2', '#ff9a3c']; for (let k = 0; k < 14; k++) add(tbox(0.09, 0.09, 0.09, 1), toon({ color: cols[k % 5] }), ESB[0] + Math.cos(k * 2.4) * 0.25, 1.33 + (k % 3) * 0.04, ESB[1] + Math.sin(k * 2.4) * 0.22, world); }
for (let i = 0; i < 4; i++) cyl(0.07, 0.06, 0.18, MH.bowl, ESB[0] - 0.45 + i * 0.3, 1.13, ESB[1] + 0.45, world, 10);
// string lights + hanging lanterns
for (let i = 0; i < 30; i++) { const x = HX - 7.5 + i * 0.52, y = 4.6 - 0.35 * Math.sin(Math.PI * ((i % 10) / 10)); const b = add(new THREE.SphereGeometry(0.07, 8, 6), glow(i % 3 ? '#fff2c0' : '#ffd27a'), x, y, -2.0, world); b.userData.ndSkip = true; }
for (const x of [HX - 4.5, HX + 4.5]) { cyl(0.01, 0.01, 1.2, MW.black, x, 5.1, 0.4, world, 4); const l = cyl(0.35, 0.35, 0.6, glow('#fff0c8'), x, 4.2, 0.4, world, 16); }
// background guests' tables
for (const [x, z] of [[HX - 6.2, -2.6], [HX + 6.4, -2.4]]) { cyl(0.6, 0.6, 0.07, MH.cloth, x, 0.9, z, world, 20); cyl(0.06, 0.06, 0.9, MH.goldDark, x, 0.45, z, world, 8); }

// ---------- cards ----------
// ===== TERAS MASJID (x=760), siang: halaman paving, teras keramik, tiang, pintu lengkung, atap tajug hijau, beduk (tanpa tulisan) =====
const MJX = 760;
const MQ = { pave: texM(P.stone(161, 40, 30, 55, 80, 80), 1, 1, '#d8d0c0'), tile: texM(P.checker(162, '#f6f3ec', '#e4ded2'), 1, 1), wall: texM(P.plaster(163, 40), 1, 1, '#f4ecd8'),
  green: toon({ color: '#2f7a4a' }), greenD: toon({ color: '#1f5a36' }), pillar: toon({ color: '#f8f4ea' }), gold: toon({ color: '#e2b04a' }), door: toon({ color: '#3a6a4a' }),
  roof: toon({ color: '#2a6a44' }), roofD: toon({ color: '#1c4a30' }), wood: toon({ color: '#8a5a32' }), woodD: toon({ color: '#5e3c26' }), skin: toon({ color: '#f0e2c0' }),
  dark: toon({ color: '#2a3a30' }), leaf: toon({ color: '#4f9a3c' }), pot: toon({ color: '#c8643c' }), wallOut: toon({ color: '#e8e0cc' }) };
add(tbox(40, 1.0, 30, 1.0), MQ.pave, MJX, 0, 3, world, { cast: false });                       // halaman paving, atas y=0.5
add(tbox(16, 0.35, 5.0, 1.0), MQ.tile, MJX, 0.675, -2.5, world, { cast: false });               // teras keramik, atas y=0.85
add(tbox(16, 0.17, 0.45, 1.0), MQ.tile, MJX, 0.585, 0.22, world, { cast: false });              // anak tangga
add(tbox(16.2, 0.06, 0.08, 1), MQ.green, MJX, 0.84, 0.0, world);                                // list hijau tepi teras
add(tbox(16, 5.2, 0.3, 1.5), MQ.wall, MJX, 3.1, -5.0, world);                                  // dinding depan masjid
for (const dx of [-4.2, 0, 4.2]) { // pintu kayu hijau + lengkung + kusen emas
  add(tbox(1.5, 2.6, 0.1, 1), MQ.door, MJX + dx, 2.15, -4.82, world); add(tbox(0.04, 2.5, 0.12, 1), MQ.greenD, MJX + dx, 2.15, -4.78, world);
  const ar = add(new THREE.CylinderGeometry(0.75, 0.75, 0.1, 24, 1, false, 0, Math.PI), MQ.door, MJX + dx, 3.45, -4.82, world); ar.rotation.set(Math.PI / 2, 0, Math.PI / 2); ar.rotation.order = 'ZXY';
  const tr = add(new THREE.TorusGeometry(0.8, 0.07, 8, 24, Math.PI), MQ.gold, MJX + dx, 3.45, -4.78, world);
  for (const sd of [-1, 1]) add(tbox(0.12, 2.65, 0.12, 1), MQ.gold, MJX + dx + sd * 0.8, 2.12, -4.78, world);
  for (const sd of [-1, 1]) add(new THREE.SphereGeometry(0.05, 8, 6), MQ.gold, MJX + dx + sd * 0.25, 2.1, -4.74, world); }
for (const dx of [-6.3, -2.1, 2.1, 6.3]) { // jendela lengkung dengan kisi geometris
  add(tbox(0.9, 1.4, 0.06, 1), MQ.dark, MJX + dx, 2.4, -4.83, world);
  const aw = add(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 20, 1, false, 0, Math.PI), MQ.dark, MJX + dx, 3.1, -4.83, world); aw.rotation.set(Math.PI / 2, 0, Math.PI / 2); aw.rotation.order = 'ZXY';
  for (const k of [-0.22, 0, 0.22]) add(tbox(0.04, 1.4, 0.05, 1), MQ.pillar, MJX + dx + k, 2.4, -4.79, world);
  for (const y of [2.0, 2.4, 2.8]) add(tbox(0.9, 0.04, 0.05, 1), MQ.pillar, MJX + dx, y, -4.79, world); }
for (const dx of [-7.2, -3.6, 0.0, 3.6, 7.2]) { if (dx === 0) continue; // tiang teras putih + kaki & kepala emas
  cyl(0.2, 0.2, 3.6, MQ.pillar, MJX + dx, 2.65, -0.35, world, 16); cyl(0.3, 0.3, 0.16, MQ.gold, MJX + dx, 0.93, -0.35, world, 16); cyl(0.3, 0.26, 0.2, MQ.gold, MJX + dx, 4.4, -0.35, world, 16); }
add(tbox(16.6, 0.3, 5.6, 1), MQ.wall, MJX, 4.62, -2.5, world, { cast: true });                 // plafon/atap datar teras
add(tbox(16.6, 0.45, 0.16, 1), MQ.green, MJX, 4.55, 0.3, world);                                // lisplang hijau
for (let i = 0; i < 20; i++) add(tbox(0.42, 0.18, 0.1, 1), MQ.gold, MJX - 7.9 + i * 0.83, 4.25, 0.33, world); // ornamen gigi emas
{ const t1 = add(new THREE.ConeGeometry(7.0, 2.4, 4), MQ.roof, MJX, 6.0, -6.5, world); t1.rotation.y = Math.PI / 4; // atap tajug bertingkat
  add(tbox(6.0, 0.9, 6.0, 1), MQ.wallOut, MJX, 7.4, -6.5, world);
  const t2 = add(new THREE.ConeGeometry(4.6, 2.0, 4), MQ.roofD, MJX, 8.8, -6.5, world); t2.rotation.y = Math.PI / 4;
  cyl(0.05, 0.05, 0.9, MQ.gold, MJX, 10.1, -6.5, world, 8); add(new THREE.SphereGeometry(0.22, 12, 10), MQ.gold, MJX, 9.9, -6.5, world); }
{ // beduk di teras kanan
  const BX = MJX + 5.4, BZ = -2.6, BY = 1.75;
  const bd = cyl(0.6, 0.6, 1.25, MQ.wood, BX, BY, BZ, world, 24); bd.rotation.z = Math.PI / 2;
  for (const sd of [-1, 1]) { const fc = cyl(0.58, 0.58, 0.03, MQ.skin, BX + sd * 0.63, BY, BZ, world, 24); fc.rotation.z = Math.PI / 2; }
  for (const k of [-0.35, 0, 0.35]) { const rg = add(new THREE.TorusGeometry(0.61, 0.03, 6, 24), MQ.woodD, BX + k, BY, BZ, world); rg.rotation.y = Math.PI / 2; }
  for (const sd of [-1, 1]) { add(tbox(0.14, 1.4, 0.14, 1), MQ.woodD, BX + sd * 0.75, 1.55, BZ - 0.35, world); add(tbox(0.14, 1.4, 0.14, 1), MQ.woodD, BX + sd * 0.75, 1.55, BZ + 0.35, world); }
  add(tbox(1.7, 0.12, 0.9, 1), MQ.woodD, BX, 1.12, BZ, world);
  const pm = cyl(0.03, 0.03, 0.8, MQ.woodD, BX - 0.95, 1.4, BZ + 0.5, world, 8); pm.rotation.z = 0.5; add(new THREE.SphereGeometry(0.08, 8, 6), MQ.skin, BX - 1.13, 1.05, BZ + 0.5, world); }
for (const dx of [-7.5, 7.6]) { cyl(0.26, 0.2, 0.45, MQ.pot, MJX + dx, 0.72, 1.0, world, 12); const b_ = add(new THREE.SphereGeometry(0.42, 12, 10), MQ.leaf, MJX + dx, 1.25, 1.0, world); b_.scale.y = 1.2; }
for (const [x, z, r] of [[-12, -3, 2.2], [12.5, -3.5, 2.4], [-14, 2, 1.6]]) { cyl(0.18, 0.24, 3.2, MRm.trunk, MJX + x, 2.1, z, world, 10); add(new THREE.SphereGeometry(r, 14, 10), MRm.leaf, MJX + x, 4.3, z, world); }
add(tbox(40, 1.4, 0.3, 1), MQ.wallOut, MJX, 1.2, 9.5, world);                                   // pagar tembok depan (di belakang kamera)

const CW = 1200, CH = 2000, CM = 2.25; // canvas px, card height in metres (design 600x1000 -> 2.25 m)
const cardGeo = new THREE.PlaneGeometry(CM * 0.6, CM); cardGeo.translate(0, CM / 2 - CM * 0.025, 0);
const blobTex = P.tex(P.radial('20,14,30', 0.6));
class Card {
  constructor(scale = 1) {
    [this.c, this.g] = (() => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; return [c, c.getContext('2d')]; })();
    this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace; this.t.anisotropy = 4;
    this.mat = new THREE.MeshBasicMaterial({ map: this.t, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: true });
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.userData.nd = cardNd(this.t); this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.t, alphaTest: 0.5 });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, fog: true }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.userData.ndSkip = true; this.blob.renderOrder = 1;
    scene.add(this.mesh); scene.add(this.blob); this.key = ''; this.mesh.visible = this.blob.visible = false;
  }
  draw(key, fn) {
    if (key === this.key) return; this.key = key;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CH); g.setTransform(CW / 600, 0, 0, CH / 1000, 0, 0);
    const p = new T.Pen(g); fn(p); this.t.needsUpdate = true;
  }
}
const cards = []; const getCard = (i) => cards[i] || (cards[i] = new Card());

// ===== PANGKAS RAMBUT (x=840), sore hujan: lantai catur, dinding toska, jendela hujan, tiang spiral, kursi cukur merah, neon (tanpa merek) =====
const BBX = 840;
const MCK = { floor: texM(P.checker(171, '#f4f1ea', '#2b2b30'), 1, 1), wall: texM(P.plaster(172, 175), 1, 1, '#7ac8c0'), wallLow: texM(P.planks(173), 1, 1, '#a87a52'),
  ceil: texM(P.plaster(174, 40), 1, 1, '#ece6da'), chrome: toon({ color: '#c8ccd4' }), red: toon({ color: '#c8323a' }), redD: toon({ color: '#8a1e26' }), black: toon({ color: '#26262c' }),
  frame: toon({ color: '#f4f1ea' }), wood: toon({ color: '#8a5a32' }), shelf: toon({ color: '#e8e2d2' }) };
add(tbox(14, 1.0, 12, 1.0), MCK.floor, BBX, 0, -1.5, world, { cast: false });                 // lantai catur, atas y=0.5
add(tbox(14, 4.4, 0.3, 1.6), MCK.wall, BBX, 2.7, -2.6, world);                                // dinding belakang
add(tbox(14, 1.0, 0.1, 0.6), MCK.wallLow, BBX, 1.0, -2.42, world);                            // lambris kayu
add(tbox(14, 0.08, 0.12, 1), MCK.frame, BBX, 1.52, -2.4, world);
for (const sd of [-1, 1]) add(tbox(0.3, 4.4, 7, 1.6), MCK.wall, BBX + sd * 4.6, 2.7, 0.8, world);
add(tbox(9.5, 0.14, 7, 1.2), MCK.ceil, BBX, 4.4, 0.8, world, { cast: false });
// jendela besar kiri: jalan basah + hujan
{ const sk = document.createElement('canvas'); sk.width = 256; sk.height = 256; const g = sk.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#5a6a7e'); gr.addColorStop(0.62, '#8a98a6'); gr.addColorStop(0.63, '#4a525c'); gr.addColorStop(1, '#3a4048'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6; i++) { g.fillStyle = ['#6a7480', '#727c88', '#606a76'][i % 3]; const h = 50 + (i * 37) % 50; g.fillRect(i * 46 - 8, 160 - h, 40, h); }
  for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(255,220,150,0.55)'; g.fillRect(14 + i * 50, 200 + (i % 2) * 14, 22, 4); }
  plane(2.6, 1.9, new THREE.MeshBasicMaterial({ map: P.tex(sk), fog: false }), BBX - 2.4, 2.55, -2.44); }
{ const rw = plane(2.6, 1.9, new THREE.MeshBasicMaterial({ map: rainTex, transparent: true, opacity: 0.9, depthWrite: false, fog: false }), BBX - 2.4, 2.55, -2.43); rw.userData.ndSkip = true;
  const fg = document.createElement('canvas'); fg.width = 128; fg.height = 128; const g = fg.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, 'rgba(230,240,245,0.05)'); gr.addColorStop(1, 'rgba(230,240,245,0.4)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse((i * 41) % 128, (i * 67) % 128, 1.6, 2.6, 0, 0, 7); g.fill(); }
  const em = plane(2.6, 1.9, new THREE.MeshBasicMaterial({ map: P.tex(fg), transparent: true, depthWrite: false, fog: false }), BBX - 2.4, 2.55, -2.42); em.userData.ndSkip = true; }
for (const [w, h, x, y] of [[2.8, 0.12, -2.4, 3.55], [2.8, 0.12, -2.4, 1.56], [0.12, 2.1, -3.75, 2.55], [0.12, 2.1, -1.05, 2.55], [0.07, 1.9, -2.4, 2.55]]) add(tbox(w, h, 0.12, 1), MCK.frame, BBX + x, y, -2.38, world);
// tiang spiral (berputar) di samping jendela
const poleC = document.createElement('canvas'); poleC.width = 128; poleC.height = 256;
{ const g = poleC.getContext('2d'); g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, 128, 256); const cols = ['#d8323a', '#f4f1ea', '#2f5ab8', '#f4f1ea'];
  for (let i = -8; i < 16; i++) { g.fillStyle = cols[((i % 4) + 4) % 4]; g.beginPath(); g.moveTo(0, i * 32); g.lineTo(128, i * 32 - 64); g.lineTo(128, i * 32 - 32); g.lineTo(0, i * 32 + 32); g.fill(); } }
const poleTex = P.tex(poleC, 1, 1);
{ cyl(0.16, 0.16, 1.2, new THREE.MeshBasicMaterial({ map: poleTex, fog: false }), BBX - 0.6, 2.75, -2.25, world, 20);
  for (const y of [2.1, 3.4]) cyl(0.2, 0.2, 0.12, MCK.chrome, BBX - 0.6, y, -2.25, world, 16);
  add(new THREE.SphereGeometry(0.17, 12, 8), MCK.chrome, BBX - 0.6, 3.5, -2.25, world); }
// papan nama + poster gaya rambut buatan tangan
plane(2.6, 0.55, basic(P.sign('PANGKAS RAMBUT', { font: 104, bg: '#f4f1ea', fg: '#c8323a', glow: '#ffffff', border: '#2f5ab8' }), { fog: false }), BBX + 1.5, 3.9, -2.43);
{ const pc = document.createElement('canvas'); pc.width = 512; pc.height = 340; const g = pc.getContext('2d'); g.fillStyle = '#fff6e0'; g.fillRect(0, 0, 512, 340);
  g.strokeStyle = '#3a3030'; g.lineWidth = 6; g.strokeRect(6, 6, 500, 328); g.fillStyle = '#c8323a'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('PILIH GAYA', 256, 50);
  const hs = ['#2a1a10']; for (let i = 0; i < 4; i++) { const x = 68 + i * 125, y = 170; g.fillStyle = '#e0b088'; g.beginPath(); g.arc(x, y, 42, 0, 7); g.fill(); g.fillStyle = hs[0];
    if (i === 0) { g.beginPath(); g.ellipse(x + 6, y - 44, 44, 24, -0.3, 0, 7); g.fill(); } if (i === 1) { g.fillRect(x - 44, y - 46, 88, 20); } if (i === 2) { g.beginPath(); g.ellipse(x, y - 40, 46, 18, 0, 0, 7); g.fill(); g.fillStyle = '#e0b088'; g.fillRect(x - 3, y - 58, 6, 22); } if (i === 3) { for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(x + k * 12 - 6, y - 36); g.lineTo(x + k * 12, y - 70); g.lineTo(x + k * 12 + 6, y - 36); g.fill(); } }
    g.fillStyle = '#3a3030'; g.beginPath(); g.arc(x - 14, y, 4, 0, 7); g.arc(x + 14, y, 4, 0, 7); g.fill(); g.fillStyle = '#3a3030'; g.font = 'bold 34px sans-serif'; g.fillText('ABCD'[i], x, y + 90); }
  plane(1.5, 1.0, new THREE.MeshBasicMaterial({ map: P.tex(pc) }), BBX + 2.9, 2.55, -2.43); }
// rak botol tanpa label + gunting & sisir di meja
add(tbox(2.2, 0.06, 0.32, 1), MCK.shelf, BBX + 1.3, 2.25, -2.3, world);
for (let k = 0; k < 6; k++) cyl(0.07, 0.08, 0.26 + (k % 3) * 0.06, toon({ color: ['#4aa0d8', '#f2b632', '#5aa04a', '#d8645a', '#e8e2d2', '#7a5aa6'][k] }), BBX + 0.45 + k * 0.34, 2.42, -2.3, world, 10);
add(tbox(2.4, 0.08, 0.6, 1), MCK.wood, BBX + 1.3, 1.45, -2.05, world); add(tbox(2.4, 0.9, 0.55, 1), MCK.frame, BBX + 1.3, 0.96, -2.08, world);
add(tbox(0.5, 0.06, 0.25, 1), MCK.black, BBX + 0.6, 1.52, -1.95, world); add(tbox(0.3, 0.12, 0.12, 1), MCK.black, BBX + 1.6, 1.55, -1.95, world);
// neon panjang di plafon
{ const nm = add(tbox(2.4, 0.08, 0.14, 1), glow('#f0fbff'), BBX + 0.3, 4.28, 0.2, world, { cast: false }); nm.userData.ndSkip = false;
  const nh = add(new THREE.SphereGeometry(1.4, 16, 10), new THREE.MeshBasicMaterial({ map: P.tex(P.radial('210,240,255', 0.22)), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }), BBX + 0.3, 4.1, 0.2, world); nh.userData.ndSkip = true; nh.scale.set(1.6, 0.5, 1); }
// kursi cukur (sandaran di belakang tokoh; dudukan di depan = fxKursiCukurDepan di story)
const barberChair = (x, z) => {
  cyl(0.32, 0.4, 0.12, MCK.chrome, x, 0.56, z, world, 20); cyl(0.09, 0.09, 0.5, MCK.chrome, x, 0.84, z, world, 12);
  add(tbox(0.78, 1.15, 0.16, 1), MCK.red, x, 1.75, z - 0.3, world); add(tbox(0.8, 0.08, 0.18, 1), MCK.chrome, x, 2.36, z - 0.3, world);
  add(tbox(0.5, 0.22, 0.12, 1), MCK.redD, x, 2.52, z - 0.28, world); };
barberChair(BBX, -0.2); barberChair(BBX + 2.6, -0.6);
{ const x = BBX + 2.6, z = -0.6; add(tbox(0.82, 0.18, 0.62, 1), MCK.red, x, 1.12, z, world); for (const sd of [-1, 1]) add(tbox(0.1, 0.1, 0.55, 1), MCK.chrome, x + sd * 0.44, 1.38, z + 0.02, world); }
// bangku tunggu + koran
add(tbox(1.8, 0.1, 0.45, 1), MCK.wood, BBX - 3.3, 1.0, -1.9, world); for (const dx of [-0.8, 0.8]) add(tbox(0.08, 0.5, 0.4, 1), MCK.black, BBX - 3.3 + dx, 0.75, -1.9, world);
add(tbox(0.5, 0.03, 0.34, 1), toon({ color: '#e8e2d2' }), BBX - 3.6, 1.07, -1.9, world);

// ===== KANTOR COWORKING (x=920), pagi: open space (kiri), ruang meeting (tengah), pojok colokan + AC (kanan); tanpa merek =====
const OFX = 920;
const MOF = { floor: texM(P.planks(181), 1, 1, '#d8c0a0'), wall: texM(P.plaster(182, 30), 1, 1, '#f2efe8'), accent: texM(P.plaster(183, 120), 1, 1, '#9cc8b0'),
  ceil: texM(P.plaster(184, 40), 1, 1, '#f4f2ee'), desk: toon({ color: '#e8dcc4' }), leg: toon({ color: '#2b2b30' }), grey: toon({ color: '#9aa0aa' }), dark: toon({ color: '#3a3d44' }),
  white: toon({ color: '#f8f8f4' }), pot: toon({ color: '#c8704a' }), leaf: toon({ color: '#4a9a4a' }), chair: toon({ color: '#3a6ab8' }), blue: toon({ color: '#6ab0e0' }), ac: toon({ color: '#eef0f2' }) };
add(tbox(14, 1.0, 12, 1.0), MOF.floor, OFX, 0, -1.5, world, { cast: false });
add(tbox(14, 4.4, 0.3, 1.6), MOF.wall, OFX, 2.7, -2.6, world);
add(tbox(4.2, 4.4, 0.1, 1.6), MOF.accent, OFX + 1.0, 2.7, -2.42, world);                    // dinding aksen ruang meeting
for (const sd of [-1, 1]) add(tbox(0.3, 4.4, 7, 1.6), MOF.wall, OFX + sd * 6.6, 2.7, 0.8, world);
add(tbox(13.5, 0.14, 7, 1.2), MOF.ceil, OFX, 4.6, 0.8, world, { cast: false });
// jendela besar kiri: gedung kota pagi
{ const sk = document.createElement('canvas'); sk.width = 512; sk.height = 256; const g = sk.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#8ec8f0'); gr.addColorStop(1, '#d8eef8'); g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 10; i++) { const w = 40 + (i * 23) % 30, h = 90 + (i * 53) % 120, x = i * 52 - 10; g.fillStyle = ['#a8b8c8', '#b8c4d0', '#98a8bc'][i % 3]; g.fillRect(x, 256 - h, w, h);
    g.fillStyle = 'rgba(255,255,255,0.55)'; for (let yy = 256 - h + 10; yy < 250; yy += 16) for (let xx = x + 6; xx < x + w - 6; xx += 12) g.fillRect(xx, yy, 6, 8); }
  plane(3.6, 2.2, new THREE.MeshBasicMaterial({ map: P.tex(sk), fog: false }), OFX - 3.6, 2.7, -2.44); }
for (const [w, h, x, y] of [[3.8, 0.12, -3.6, 3.8], [3.8, 0.12, -3.6, 1.6], [0.12, 2.3, -5.45, 2.7], [0.12, 2.3, -1.75, 2.7], [0.07, 2.2, -3.6, 2.7]]) add(tbox(w, h, 0.12, 1), MOF.dark, OFX + x, y, -2.38, world);
// open space: meja panjang + 2 laptop + monitor + tanaman + kursi
const desk = (x, z) => { add(tbox(2.6, 0.08, 0.9, 1), MOF.desk, x, 1.42, z, world); for (const dx of [-1.2, 1.2]) for (const dz of [-0.38, 0.38]) add(tbox(0.06, 0.92, 0.06, 1), MOF.leg, x + dx, 0.96, z + dz, world); };
desk(OFX - 3.2, -1.6);
const wallC = (cols) => { const c = document.createElement('canvas'); c.width = 128; c.height = 80; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 128, 80);
  gr.addColorStop(0, cols[0]); gr.addColorStop(1, cols[1]); g.fillStyle = gr; g.fillRect(0, 0, 128, 80); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.arc(90, 30, 14, 0, 7); g.fill(); return c; };
const laptop = (x, z, cols, ry = 0) => { const gL = new THREE.Group(); gL.position.set(x, 1.47, z); gL.rotation.y = ry; world.add(gL);
  add(tbox(0.6, 0.03, 0.4, 1), MOF.grey, 0, 0, 0, gL); const sc = add(tbox(0.6, 0.4, 0.03, 1), MOF.dark, 0, 0.2, -0.2, gL); sc.rotation.x = -0.2;
  const s = plane(0.54, 0.34, new THREE.MeshBasicMaterial({ map: P.tex(wallC(cols)), fog: false }), 0, 0.2, -0.18, gL); s.rotation.x = -0.2; };
laptop(OFX - 3.8, -1.55, ['#ff8ac0', '#7a5ae0']); laptop(OFX - 2.5, -1.7, ['#4ac8a0', '#2a6ab8']);
add(tbox(0.7, 0.45, 0.04, 1), MOF.dark, OFX - 3.0, 1.95, -1.95, world); add(tbox(0.05, 0.3, 0.05, 1), MOF.dark, OFX - 3.0, 1.6, -1.95, world);
cyl(0.16, 0.12, 0.3, MOF.pot, OFX - 4.3, 1.6, -1.8, world, 12); add(new THREE.SphereGeometry(0.28, 10, 8), MOF.leaf, OFX - 4.3, 1.95, -1.8);
// pot besar di lantai
cyl(0.3, 0.24, 0.6, MOF.pot, OFX - 5.6, 0.8, -1.9, world, 14); for (let i = 0; i < 5; i++) add(new THREE.SphereGeometry(0.38 - i * 0.03, 10, 8), MOF.leaf, OFX - 5.6 + Math.sin(i * 2) * 0.15, 1.4 + i * 0.32, -1.9);
// galon + dispenser di pojok kiri depan rak
{ const gx = OFX - 1.3, gz = -2.1; add(tbox(0.45, 1.0, 0.45, 1), MOF.white, gx, 1.0, gz, world); cyl(0.2, 0.2, 0.5, new THREE.MeshToonMaterial({ color: '#8ad0f0', transparent: true, opacity: 0.8 }), gx, 1.78, gz, world, 16);
  for (const [c, dx] of [['#d8322f', -0.08], ['#3a6ab8', 0.08]]) add(tbox(0.05, 0.06, 0.05, 1), toon({ color: c }), gx + dx, 1.2, gz + 0.24, world); }
// kursi kantor (dudukan biru + kaki)
const oChair = (x, z) => { cyl(0.04, 0.04, 0.45, MOF.leg, x, 0.75, z, world, 8); add(tbox(0.55, 0.1, 0.5, 1), MOF.chair, x, 1.02, z, world); add(tbox(0.55, 0.6, 0.08, 1), MOF.chair, x, 1.38, z - 0.25, world); };
oChair(OFX - 4.4, -0.9);
// ruang meeting: meja bulat + papan tulis "Q4" + sticky notes + jam dinding
cyl(0.8, 0.8, 0.07, MOF.white, OFX + 1.0, 1.42, -1.4, world, 28); cyl(0.07, 0.25, 0.9, MOF.leg, OFX + 1.0, 0.96, -1.4, world, 12);
{ const c = document.createElement('canvas'); c.width = 512; c.height = 300; const g = c.getContext('2d'); g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, 512, 300);
  g.strokeStyle = '#8a8f9a'; g.lineWidth = 8; g.strokeRect(4, 4, 504, 292); g.fillStyle = '#2f5ab8'; g.font = 'bold 64px sans-serif'; g.fillText('Q4', 30, 80);
  g.strokeStyle = '#d8322f'; g.lineWidth = 6; g.beginPath(); g.moveTo(40, 250); g.lineTo(140, 200); g.lineTo(230, 230); g.lineTo(330, 140); g.lineTo(440, 90); g.stroke();
  g.fillStyle = '#3a3d44'; g.font = 'bold 34px sans-serif'; g.fillText('SINERGI', 170, 70); g.fillText('???', 400, 260);
  plane(2.2, 1.3, new THREE.MeshBasicMaterial({ map: P.tex(c) }), OFX + 1.0, 2.75, -2.35); }
for (let i = 0; i < 8; i++) plane(0.22, 0.22, glow(['#ffe066', '#ff9ac0', '#9ae0a0', '#8ad0f0'][i % 4]), OFX + 2.45 + (i % 2) * 0.3, 2.2 + Math.floor(i / 2) * 0.3, -2.36);
{ const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#2b2b30'; g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 22); g.moveTo(64, 64); g.lineTo(92, 74); g.stroke();
  const ck = plane(0.5, 0.5, new THREE.MeshBasicMaterial({ map: P.tex(c), transparent: true }), OFX - 0.6, 3.7, -2.4); }
// pojok colokan: AC di dinding + stop kontak berisi banyak charger + bean bag
{ const ax = OFX + 4.4; add(tbox(1.5, 0.45, 0.32, 1), MOF.ac, ax, 3.85, -2.3, world); add(tbox(1.3, 0.05, 0.04, 1), MOF.grey, ax, 3.66, -2.13, world);
  plane(0.18, 0.08, glow('#4ae08a'), ax + 0.55, 3.9, -2.135);
  add(tbox(0.9, 0.16, 0.08, 1), MOF.white, ax, 1.75, -2.42, world);
  for (let k = 0; k < 5; k++) { add(tbox(0.1, 0.14, 0.08, 1), toon({ color: ['#2b2b30', '#f8f8f4', '#2b2b30', '#d8322f', '#f8f8f4'][k] }), ax - 0.34 + k * 0.17, 1.75, -2.35, world);
  }
  const bb = add(new THREE.SphereGeometry(0.55, 16, 12), toon({ color: '#f2b632' }), ax + 1.2, 0.85, -1.5); bb.scale.set(1, 0.6, 1); }
// lampu gantung
for (const lx of [-3.2, 1.0, 4.4]) { cyl(0.01, 0.01, 0.6, MOF.dark, OFX + lx, 4.3, -0.6, world, 6); cyl(0.12, 0.34, 0.26, MOF.dark, OFX + lx, 3.9, -0.6, world, 16);
  const h = add(new THREE.SphereGeometry(1.0, 16, 10), new THREE.MeshBasicMaterial({ map: P.tex(P.radial('255,230,180', 0.18)), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }), OFX + lx, 3.7, -0.6); h.userData.ndSkip = true; h.scale.set(1.2, 0.6, 1); }

// ===== GERBONG KERETA KOMUTER (x=1000), fiktif tanpa logo: bangku panjang, tiang, gantungan tangan, rak tas, jendela dengan pemandangan bergerak =====
// worldAt: krlSky = warna langit jendela ('#ffffff' siang, '#ffc890' sore, '#3a4268' malam, '#7a8ab0' subuh); krlMove = kecepatan (0 = berhenti)
const KX2 = 1000;
const MKR = { floor: texM(P.plaster(191, 60), 1, 1, '#9a9ea6'), wall: texM(P.plaster(192, 20), 1, 1, '#e8eaee'), seat: toon({ color: '#4a7ab8' }), seatD: toon({ color: '#3a5a8a' }),
  chrome: toon({ color: '#c8ccd4' }), dark: toon({ color: '#3a3d44' }), strap: toon({ color: '#f2c232' }), door: toon({ color: '#cfd4dc' }), red: toon({ color: '#d8322f' }) };
add(tbox(10, 1.0, 6, 1.0), MKR.floor, KX2, 0, -0.5, world, { cast: false });
add(tbox(10, 4.0, 0.3, 1.6), MKR.wall, KX2, 2.4, -2.1, world);
for (const sd of [-1, 1]) add(tbox(0.3, 4.0, 5, 1.6), MKR.wall, KX2 + sd * 4.6, 2.4, 0.3, world);
add(tbox(9.5, 0.14, 5, 1.2), MKR.wall, KX2, 4.15, 0.3, world, { cast: false });
for (const lx of [-2.5, 0, 2.5]) { const lm = add(tbox(1.8, 0.06, 0.3, 1), glow('#f4fbff'), KX2 + lx, 4.06, 0.3, world, { cast: false }); }
// jendela: pemandangan bergerak (tekstur digeser di worldState)
const krlC = document.createElement('canvas'); krlC.width = 1024; krlC.height = 256;
{ const g = krlC.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#8ec8f0'); gr.addColorStop(1, '#e0f0f8'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 22; i++) { const w = 30 + (i * 37) % 50, h = 60 + (i * 71) % 110, x = i * 48; g.fillStyle = ['#a8b8c8', '#b8c4d0', '#98a8bc', '#c8b8a8'][i % 4]; g.fillRect(x, 200 - h, w, h);
    g.fillStyle = 'rgba(255,255,230,0.7)'; for (let yy = 200 - h + 8; yy < 195; yy += 14) for (let xx = x + 5; xx < x + w - 5; xx += 10) if ((xx + yy + i) % 3) g.fillRect(xx, yy, 5, 7); }
  g.fillStyle = '#5a9a4a'; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(i * 26 + 10, 205, 16 + (i % 3) * 6, 0, 7); g.fill(); }
  g.fillStyle = '#6a6a72'; g.fillRect(0, 222, 1024, 34); g.fillStyle = '#3a3a40'; for (let x = 0; x < 1024; x += 64) g.fillRect(x, 222, 6, 34); }
const krlTex = P.tex(krlC, 1, 1); krlTex.wrapS = THREE.RepeatWrapping; krlTex.repeat.set(0.35, 1);
const krlWinMat = new THREE.MeshBasicMaterial({ map: krlTex, fog: false });
for (const wx of [-2.8, -0.6, 1.6]) { plane(1.7, 1.0, krlWinMat, KX2 + wx, 2.55, -1.94);
  for (const [w, h, x, y] of [[1.85, 0.08, 0, 0.54], [1.85, 0.08, 0, -0.54], [0.08, 1.1, -0.9, 0], [0.08, 1.1, 0.9, 0]]) add(tbox(w, h, 0.1, 1), MKR.dark, KX2 + wx + x, 2.55 + y, -1.9, world); }
// pintu geser kanan (dengan kaca kecil)
for (const dx of [-0.42, 0.42]) { add(tbox(0.8, 2.9, 0.08, 1), MKR.door, KX2 + 3.55 + dx, 1.95, -1.92, world); plane(0.4, 0.9, krlWinMat, KX2 + 3.55 + dx, 2.7, -1.87); }
add(tbox(0.06, 2.9, 0.1, 1), MKR.dark, KX2 + 3.55, 1.95, -1.88, world);
// bangku panjang di bawah jendela
add(tbox(6.4, 0.18, 0.6, 1), MKR.seat, KX2 - 0.6, 1.05, -1.6, world); add(tbox(6.4, 0.55, 0.5, 1), MKR.dark, KX2 - 0.6, 0.72, -1.65, world);
add(tbox(6.4, 0.75, 0.12, 1), MKR.seatD, KX2 - 0.6, 1.55, -1.88, world);
// rak tas (di atas jendela): rangka + jeruji
add(tbox(6.6, 0.05, 0.55, 1), MKR.chrome, KX2 - 0.6, 3.3, -1.68, world);
for (let k = 0; k < 14; k++) add(tbox(0.03, 0.18, 0.5, 1), MKR.chrome, KX2 - 3.8 + k * 0.49, 3.2, -1.68, world);
add(tbox(6.6, 0.04, 0.04, 1), MKR.chrome, KX2 - 0.6, 3.3, -1.42, world);
// peta rute fiktif
{ const c = document.createElement('canvas'); c.width = 1024; c.height = 96; const g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 1024, 96);
  g.fillStyle = '#e0303a'; g.fillRect(60, 44, 904, 8); const st = ['PONDOK MENTOK', 'KALI BINGUNG', 'CIPUTER', 'KANTOR ASEP', 'UJUNG BANGET'];
  st.forEach((s, i) => { const x = 60 + i * 226; g.fillStyle = '#ffffff'; g.strokeStyle = '#e0303a'; g.lineWidth = 6; g.beginPath(); g.arc(x, 48, 12, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#2b2b30'; g.font = 'bold 20px sans-serif'; g.textAlign = 'center'; g.fillText(s, x, 88); });
  plane(4.6, 0.43, new THREE.MeshBasicMaterial({ map: P.tex(c) }), KX2 - 0.6, 3.68, -1.94); }
// tiang pegangan + palang + gantungan tangan
for (const px of [-2.4, -0.3, 2.0]) cyl(0.04, 0.04, 3.6, MKR.chrome, KX2 + px, 2.3, 0.2, world, 10);
{ const bar = cyl(0.03, 0.03, 8, MKR.chrome, KX2, 3.62, 0.2, world, 8); bar.rotation.z = Math.PI / 2; }
for (let k = 0; k < 12; k++) { const sx = KX2 - 3.6 + k * 0.62; add(tbox(0.04, 0.32, 0.03, 1), MKR.strap, sx, 3.44, 0.2, world);
  const r = add(new THREE.TorusGeometry(0.09, 0.02, 6, 16), MKR.strap, sx, 3.2, 0.2); }
// tombol darurat merah kecil + stiker kursi prioritas (generik)
add(tbox(0.12, 0.12, 0.04, 1), MKR.red, KX2 + 2.9, 2.0, -1.92, world);

// ===== GYM "OTOT JAYA" (x=1100), fiktif tanpa merek: lantai karet, dinding gelap + garis kuning, cermin besar, rak dumbel, squat rack, treadmill & sepeda statis latar, samsak gantung, papan "DILARANG BAWA GORENGAN" =====
// zona (relatif GX): pintu masuk -4.4, barbel -2.4, treadmill +0.6, samsak +2.9, sepeda +4.4
const GX = 1100;
const MGY = { floor: texM(P.plaster(201, 0), 1, 1, '#4a4d55'), wall: texM(P.plaster(202, 220), 1, 1, '#3a3f4a'), wall2: texM(P.plaster(203, 30), 1, 1, '#d8d2c8'),
  yel: toon({ color: '#f2c232' }), steel: toon({ color: '#b8bec8' }), black: toon({ color: '#22242a' }), red: toon({ color: '#d8322f' }), blue: toon({ color: '#2f6ac8' }),
  green: toon({ color: '#3aa86a' }), mirror: toon({ color: '#9fb4c8' }), wood: toon({ color: '#a8743a' }), mat: toon({ color: '#2a2c32' }) };
add(tbox(12, 1.0, 7, 1.0), MGY.floor, GX, 0, -0.5, world, { cast: false });
// garis sambungan matras lantai
for (let k = -5; k <= 5; k++) { const ln = add(tbox(0.02, 0.01, 7, 1), MGY.mat, GX + k, 0.505, -0.5, world, { cast: false }); }
for (let k = -3; k <= 2; k++) add(tbox(12, 0.01, 0.02, 1), MGY.mat, GX, 0.505, k, world, { cast: false });
add(tbox(12, 4.2, 0.3, 1.6), MGY.wall, GX, 2.5, -2.7, world);
for (const sd of [-1, 1]) add(tbox(0.3, 4.2, 6, 1.6), MGY.wall, GX + sd * 5.6, 2.5, 0.2, world);
add(tbox(11.5, 0.14, 6, 1.2), MGY.black, GX, 4.45, 0.2, world, { cast: false });
add(tbox(12, 0.22, 0.05, 1), MGY.yel, GX, 1.3, -2.53, world, { cast: false });          // garis kuning di dinding
for (const lx of [-3.6, -1.2, 1.2, 3.6]) add(tbox(1.6, 0.06, 0.28, 1), glow('#f4f8ff'), GX + lx, 4.36, 0.0, world, { cast: false });
// cermin besar (bingkai hitam)
add(tbox(3.2, 2.0, 0.04, 1), MGY.mirror, GX + 0.6, 2.5, -2.52, world, { cast: false });
for (const [w, h, x, y] of [[3.3, 0.08, 0, 1.0], [3.3, 0.08, 0, -1.0], [0.08, 2.1, -1.62, 0], [0.08, 2.1, 1.62, 0]]) add(tbox(w, h, 0.06, 1), MGY.black, GX + 0.6 + x, 2.5 + y, -2.5, world);
{ const hl = plane(0.5, 1.8, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.18 }), GX + 0.1, 2.5, -2.49); hl.rotation.z = -0.35; hl.userData.ndSkip = true; }
// papan nama gym + papan larangan (tulisan fiktif)
const gymSign = (txt, sub, bg, fg, w, h) => { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(8, 8, c.width - 16, c.height - 16);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `bold ${Math.round(c.height * (sub ? 0.36 : 0.5))}px sans-serif`; g.fillText(txt, 256, c.height * (sub ? 0.4 : 0.52));
  if (sub) { g.font = `bold ${Math.round(c.height * 0.2)}px sans-serif`; g.fillText(sub, 256, c.height * 0.76); } return new THREE.MeshBasicMaterial({ map: P.tex(c) }); };
plane(2.6, 0.62, gymSign('OTOT JAYA', 'GYM • BUKA 24 JAM', '#22242a', '#f2c232', 2.6, 0.62), GX - 2.4, 3.6, -2.53);
plane(1.3, 0.85, gymSign('DILARANG', 'BAWA GORENGAN', '#fff4e0', '#d8322f', 1.3, 0.85), GX + 3.0, 2.65, -2.53);
plane(1.0, 0.7, gymSign('NO PAIN', 'NO GAIN', '#2f6ac8', '#ffffff', 1.0, 0.7), GX + 4.5, 2.7, -2.53);
// pintu masuk (kiri) + keset
add(tbox(1.2, 2.5, 0.08, 1), MGY.wall2, GX - 4.4, 1.75, -2.5, world);
add(tbox(0.06, 0.4, 0.08, 1), MGY.steel, GX - 3.95, 1.75, -2.42, world);
plane(0.9, 0.4, gymSign('MASUK', '', '#3aa86a', '#ffffff', 0.9, 0.4), GX - 4.4, 3.25, -2.45);
add(tbox(1.2, 0.03, 0.7, 1), MGY.red, GX - 4.4, 0.52, -1.6, world, { cast: false });
// rak dumbel (belakang zona barbel)
add(tbox(2.4, 0.08, 0.6, 1), MGY.black, GX - 2.4, 0.95, -2.2, world); add(tbox(2.4, 0.08, 0.6, 1), MGY.black, GX - 2.4, 1.45, -2.2, world);
for (const lx of [-1.15, 1.15]) add(tbox(0.08, 1.2, 0.6, 1), MGY.black, GX - 2.4 + lx, 1.1, -2.2, world);
for (let k = 0; k < 8; k++) for (const ry of [1.05, 1.55]) { const dx = GX - 3.4 + k * 0.28, col = [MGY.red, MGY.blue, MGY.yel, MGY.green][(k + (ry > 1.2 ? 1 : 0)) % 4];
  const h = cyl(0.025, 0.025, 0.36, MGY.steel, dx, ry, -2.15, world, 8); h.rotation.x = Math.PI / 2;
  for (const dz of [-0.15, 0.15]) { const b = cyl(0.07 + k * 0.006, 0.07 + k * 0.006, 0.06, col, dx, ry, -2.15 + dz, world, 12); b.rotation.x = Math.PI / 2; } }
// treadmill latar (2 buah)
for (const tx of [1.2, 2.2]) { add(tbox(0.7, 0.18, 1.6, 1), MGY.black, GX + tx, 0.6, -1.8, world); add(tbox(0.6, 0.02, 1.4, 1), MGY.mat, GX + tx, 0.7, -1.8, world);
  for (const sx of [-0.3, 0.3]) add(tbox(0.05, 1.0, 0.05, 1), MGY.steel, GX + tx + sx, 1.2, -1.1, world);
  add(tbox(0.7, 0.3, 0.12, 1), MGY.black, GX + tx, 1.75, -1.1, world); add(tbox(0.4, 0.14, 0.02, 1), glow('#7ad8ff'), GX + tx, 1.78, -1.03, world, { cast: false }); }
// samsak gantung (rantai ke plafon)
cyl(0.015, 0.015, 1.0, MGY.steel, GX + 2.9, 3.95, -0.7, world, 6);
cyl(0.32, 0.32, 1.5, MGY.red, GX + 2.9, 2.7, -0.7, world, 20);
cyl(0.33, 0.33, 0.12, MGY.black, GX + 2.9, 3.4, -0.7, world, 20); cyl(0.33, 0.33, 0.12, MGY.black, GX + 2.9, 2.0, -0.7, world, 20);
// sepeda statis latar
for (const bx of [4.0, 4.9]) { add(tbox(0.12, 0.08, 1.0, 1), MGY.black, GX + bx, 0.56, -1.9, world); const p_ = add(tbox(0.08, 0.9, 0.08, 1), MGY.steel, GX + bx, 1.0, -1.65, world); p_.rotation.x = -0.3;
  add(tbox(0.2, 0.06, 0.3, 1), MGY.black, GX + bx, 1.45, -1.6, world); const q_ = add(tbox(0.06, 1.0, 0.06, 1), MGY.steel, GX + bx, 1.1, -2.25, world); q_.rotation.x = 0.25;
  add(tbox(0.4, 0.05, 0.08, 1), MGY.black, GX + bx, 1.62, -2.35, world); const fw = cyl(0.22, 0.22, 0.08, MGY.black, GX + bx, 0.8, -2.2, world, 18); fw.rotation.z = Math.PI / 2; }

// ===== PASAR MALAM (x=1200), fiktif tanpa merek: tanah, lampu untai, bianglala berputar (latar), 2 tenda bergaris (sate kiri, mainan kanan),
// pagar rendah wahana koin di tengah, papan "WAHANA KOIN Rp5.000", bangku plastik Mang. Zona (relatif PMX): wahana 0, antrean bocah +1.4..+4, sate -3.2
const PMX = 1200;
const MPM = { dirt: texM(P.plaster(301, 30), 1, 1, '#6a5440'), red: toon({ color: '#d8322f' }), wht: toon({ color: '#f4f1ea' }), blu: toon({ color: '#2f6ac8' }),
  yel: toon({ color: '#f2c232' }), wood: toon({ color: '#8a5a32' }), dark: toon({ color: '#2a2630' }), steel: toon({ color: '#c8ccd4' }), grn: toon({ color: '#3aa86a' }),
  tree: toon({ color: '#1e3a34' }), pink: toon({ color: '#e86aa6' }) };
add(tbox(26, 1.0, 22, 1.4), MPM.dirt, PMX, 0, -3, world, { cast: false });
// tenda bergaris (atap miring dari tekstur garis)
const stripeM = (a, b) => { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d');
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * 32, 0, 32, 64); } return toon({ map: P.tex(c, 1, 1) }); };
const tenda = (x, z, w, a, b, label, lfg, lbg) => {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(0.04, 0.04, 2.3, MPM.steel, x + sx * w / 2, 1.65, z + sz * 0.8, world, 6);
  const r = add(tbox(w + 0.3, 0.06, 2.0, 1), stripeM(a, b), x, 2.85, z, world); r.rotation.x = 0.18;
  for (let i = 0; i < 7; i++) { const fl = add(new THREE.ConeGeometry(0.12, 0.22, 3), i % 2 ? stripeM(a, a) : stripeM(b, b), x - w / 2 + (i + 0.5) * w / 7, 2.6, z + 1.0, world); fl.rotation.x = Math.PI; }
  add(tbox(w, 0.9, 0.7, 1), MPM.wood, x, 0.95, z + 0.4, world);
  if (label) plane(w * 0.8, 0.4, gymSign(label, '', lbg, lfg, w * 0.8, 0.4), x, 2.4, z + 1.05);
  return r; };
tenda(PMX - 3.4, -1.6, 2.2, '#d8322f', '#f4f1ea', 'SATE MANG ODING', '#ffffff', '#d8322f');
tenda(PMX + 4.2, -2.4, 2.4, '#2f6ac8', '#f2c232', 'MAINAN & BALON', '#22242a', '#f2c232');
// panggangan sate (bara menyala) di depan tenda kiri
add(tbox(1.2, 0.18, 0.35, 1), MPM.dark, PMX - 3.4, 1.48, -1.05, world); add(tbox(1.1, 0.04, 0.28, 1), glow('#ff7a2a'), PMX - 3.4, 1.58, -1.05, world, { cast: false });
for (let i = 0; i < 8; i++) add(tbox(0.03, 0.03, 0.5, 1), MPM.wood, PMX - 3.85 + i * 0.13, 1.63, -1.05, world);
// pagar rendah wahana (lingkaran, rel atas FL+0.9)
for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; if (Math.abs(a - Math.PI / 2) < 0.3) continue;   // celah pintu depan
  cyl(0.035, 0.035, 0.9, MPM.yel, PMX + Math.cos(a) * 1.5, 0.95, Math.sin(a) * 1.5, world, 6); }
{ const rail = add(new THREE.TorusGeometry(1.5, 0.035, 6, 48, Math.PI * 2 - 0.55), MPM.red, PMX, 1.4, 0, world); rail.rotation.x = Math.PI / 2; rail.rotation.z = Math.PI / 2 + 0.275; }
{ const base = cyl(1.35, 1.4, 0.12, MPM.blu, PMX, 0.56, 0, world, 32); base.castShadow = false; }
// papan wahana di tiang
cyl(0.05, 0.05, 2.9, MPM.steel, PMX - 2.3, 1.95, -1.6, world, 8);
plane(1.4, 0.7, gymSign('WAHANA KOIN', 'Rp5.000 • 3 MENIT', '#f2c232', '#d8322f', 1.4, 0.7), PMX - 2.3, 3.2, -1.58);
// bangku plastik Mang (merah) di kiri depan pagar
add(tbox(0.4, 0.04, 0.4, 1), MPM.red, PMX - 1.75, 0.95, 2.05, world); for (const [dx, dz] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) cyl(0.025, 0.03, 0.45, MPM.red, PMX - 1.75 + dx, 0.72, 2.05 + dz, world, 6);
// lampu untai (bohlam berpijar) zigzag di atas
const pmBulbs = [];
const bulbCols = ['#ffd84a', '#ff6a5a', '#7ad8ff', '#8aff8a', '#ff9ae0'];
const strand = (x0, y0, z0, x1, y1, z1, n, sag) => { for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, y = y0 + (y1 - y0) * t - sag * Math.sin(Math.PI * t);
  const b = add(new THREE.SphereGeometry(0.05, 8, 6), glow(bulbCols[i % 5]), x, y, z, world, { cast: false }); b.userData.ndSkip = true; pmBulbs.push(b);
  if (i < n) { const t2 = (i + 1) / n, x2 = x0 + (x1 - x0) * t2, z2 = z0 + (z1 - z0) * t2, y2 = y0 + (y1 - y0) * t2 - sag * Math.sin(Math.PI * t2);
    const w = add(new THREE.CylinderGeometry(0.006, 0.006, Math.hypot(x2 - x, y2 - y, z2 - z), 4), MPM.dark, (x + x2) / 2, (y + y2) / 2, (z + z2) / 2, world, { cast: false });
    w.lookAt(x2, y2, z2); w.rotateX(Math.PI / 2); w.userData.ndSkip = true; } } };
for (const [x, z] of [[-6, -5], [6, -5], [-6, 3], [6, 3]]) cyl(0.06, 0.06, 4.5, MPM.dark, PMX + x, 2.75, z, world, 6);
strand(PMX - 6, 4.9, -5, PMX + 6, 4.9, -5, 24, 0.5); strand(PMX - 6, 4.9, 3, PMX + 6, 4.9, 3, 24, 0.5);
strand(PMX - 6, 4.9, -5, PMX + 6, 4.9, 3, 28, 0.7); strand(PMX + 6, 4.9, -5, PMX - 6, 4.9, 3, 28, 0.7);
// lampu di atas wahana (mati saat wahana berhenti)
const rideLights = [];
for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; const b = add(new THREE.SphereGeometry(0.045, 8, 6), glow(bulbCols[k % 5]), PMX + Math.cos(a) * 1.5, 1.45, Math.sin(a) * 1.5, world, { cast: false }); b.userData.ndSkip = true; rideLights.push(b); }
// bianglala besar di latar (berputar)
const wheelG = new THREE.Group(); wheelG.position.set(PMX + 2.5, 7.4, -14); world.add(wheelG);
{ const rim = add(new THREE.TorusGeometry(6, 0.09, 8, 64), MPM.steel, 0, 0, 0, wheelG, { cast: false });
  const rim2 = add(new THREE.TorusGeometry(5.6, 0.05, 6, 64), MPM.steel, 0, 0, 0, wheelG, { cast: false });
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; const sp = add(new THREE.CylinderGeometry(0.035, 0.035, 6, 4), MPM.steel, Math.cos(a) * 3, Math.sin(a) * 3, 0, wheelG, { cast: false }); sp.rotation.z = a - Math.PI / 2;
    const cab = add(tbox(0.7, 0.6, 0.6, 1), [MPM.red, MPM.yel, MPM.blu, MPM.grn, MPM.pink][k % 5], Math.cos(a) * 6, Math.sin(a) * 6 - 0.4, 0, wheelG, { cast: false }); cab.userData.cab = true;
    for (let j = 0; j < 4; j++) { const aa = a + j / 4 * Math.PI / 6; const b = add(new THREE.SphereGeometry(0.09, 6, 5), glow(bulbCols[(k + j) % 5]), Math.cos(aa) * 6.12, Math.sin(aa) * 6.12, 0.1, wheelG, { cast: false }); b.userData.ndSkip = true; } }
  add(new THREE.SphereGeometry(0.4, 12, 8), MPM.yel, 0, 0, 0, wheelG, { cast: false }); }
for (const sx of [-1, 1]) { const l = add(tbox(0.18, 8.2, 0.18, 1), MPM.steel, PMX + 2.5 + sx * 2.1, 3.5, -14.2, world, { cast: false }); l.rotation.z = sx * 0.27; }
// tenda-tenda kecil & pepohonan gelap di kejauhan
for (const [x, z, a, b] of [[-8, -9, '#e86aa6', '#f4f1ea'], [-4, -10, '#3aa86a', '#f2c232'], [8, -9, '#d8322f', '#f2c232'], [11, -12, '#2f6ac8', '#f4f1ea']]) {
  const c = add(new THREE.ConeGeometry(1.4, 1.3, 4), stripeM(a, b), PMX + x, 2.4, z, world, { cast: false }); c.rotation.y = 0.78; add(tbox(1.9, 1.3, 1.9, 1), MPM.wht, PMX + x, 1.15, z, world, { cast: false }); }
for (let k = 0; k < 9; k++) { const tx = -12 + k * 3.1, tz = -17 - (k % 3); add(new THREE.SphereGeometry(1.6 + (k % 2) * 0.5, 10, 8), MPM.tree, PMX + tx, 2.6 + (k % 2), tz, world, { cast: false }); }

// ===== MINIMARKET "SERBA MURAH 24 JAM" (x=1300), fiktif tanpa merek: lantai keramik putih, meja kasir + mesin kasir + printer struk, rak produk warna-warni,
// rak voucher di belakang kasir, kulkas minuman menyala, pintu kaca kanan (malam di luar), lampu neon plafon. Zona (relatif MMX): kasir -0.3 (Teteh z -1.35, pembeli z 0.45), rak kiri -3.5, kulkas +2.8, pintu +4.6
const MMX = 1300;
const MMM = { floor: texM(P.checker(301, '#f6f6f2', '#e6e8e8'), 8, 6), wall: texM(P.plaster(302, 10), 1, 1, '#f4f2ec'), red: toon({ color: '#d8322f' }), blu: toon({ color: '#2f6ac8' }),
  yel: toon({ color: '#f2c232' }), wht: toon({ color: '#f8f8f4' }), grey: toon({ color: '#9aa2ac' }), dark: toon({ color: '#2a2c32' }), steel: toon({ color: '#c8ccd4' }), counter: toon({ color: '#e8e4dc' }) };
add(tbox(12, 1.0, 9, 1.0), MMM.floor, MMX, 0, -0.5, world, { cast: false });
add(tbox(12, 4.4, 0.3, 1.6), MMM.wall, MMX, 2.6, -2.85, world);
add(tbox(0.3, 4.4, 8, 1.6), MMM.wall, MMX - 5.6, 2.6, 0.5, world);
add(tbox(11.5, 0.14, 8, 1.2), MMM.wht, MMX, 4.6, 0.5, world, { cast: false });
add(tbox(12, 0.5, 0.05, 1), MMM.red, MMX, 3.9, -2.68, world, { cast: false }); add(tbox(12, 0.12, 0.05, 1), MMM.yel, MMX, 3.6, -2.68, world, { cast: false });
for (const lx of [-3.6, -1.2, 1.2, 3.6]) for (const lz of [-1.2, 1.2]) add(tbox(1.6, 0.06, 0.22, 1), glow('#f6fbff'), MMX + lx, 4.5, lz, world, { cast: false });
plane(3.2, 0.62, gymSign('SERBA MURAH', 'MINIMARKET • 24 JAM', '#d8322f', '#ffffff', 3.2, 0.62), MMX - 0.3, 3.15, -2.68);
plane(1.4, 0.9, gymSign('PROMO!', 'BELI 2 GRATIS 1', '#f2c232', '#d8322f', 1.4, 0.9), MMX - 3.4, 3.1, -2.68);
// rak voucher/pulsa di belakang kasir (kartu-kartu warna)
add(tbox(2.4, 1.6, 0.35, 1), MMM.dark, MMX - 0.3, 1.75, -2.55, world);
for (let r = 0; r < 4; r++) for (let k = 0; k < 10; k++) add(tbox(0.17, 0.28, 0.03, 1), [MMM.red, MMM.blu, MMM.yel, MMM.wht, toon({ color: '#3aa86a' })][(k + r * 2) % 5], MMX - 1.3 + k * 0.22, 1.12 + r * 0.38, -2.36, world, { cast: false });
plane(1.0, 0.32, gymSign('PULSA', '', '#2f6ac8', '#ffffff', 1.0, 0.32), MMX - 0.3, 2.75, -2.36);
// meja kasir
add(tbox(3.0, 1.0, 0.8, 1), MMM.counter, MMX - 0.3, 1.0, -0.65, world);
add(tbox(3.1, 0.06, 0.9, 1), MMM.grey, MMX - 0.3, 1.53, -0.65, world);
add(tbox(3.0, 0.12, 0.05, 1), MMM.red, MMX - 0.3, 1.2, -0.24, world, { cast: false });
// mesin kasir + layar + printer struk (struknya digambar di story)
add(tbox(0.5, 0.18, 0.42, 1), MMM.dark, MMX - 0.75, 1.65, -0.75, world);
{ const sc = add(tbox(0.42, 0.3, 0.04, 1), MMM.dark, MMX - 0.75, 1.98, -0.85, world); sc.rotation.x = -0.25; add(tbox(0.36, 0.24, 0.01, 1), glow('#7ad8ff'), MMX - 0.75, 1.985, -0.825, world, { cast: false }).rotation.x = -0.25; }
add(tbox(0.26, 0.2, 0.3, 1), MMM.dark, MMX + 0.15, 1.66, -0.7, world);
add(tbox(0.18, 0.02, 0.05, 1), MMM.wht, MMX + 0.15, 1.77, -0.56, world, { cast: false });
// rak permen kecil di ujung meja
add(tbox(0.5, 0.5, 0.3, 1), MMM.steel, MMX + 0.95, 1.8, -0.75, world);
for (let k = 0; k < 6; k++) add(tbox(0.12, 0.14, 0.06, 1), [MMM.red, MMM.yel, MMM.blu][k % 3], MMX + 0.8 + (k % 3) * 0.15, 1.7 + Math.floor(k / 3) * 0.22, -0.58, world, { cast: false });
// rak produk kiri (2 baris, menghadap kamera)
const prodC = ['#d8322f', '#f2c232', '#2f6ac8', '#3aa86a', '#e86aa6', '#f08a2a', '#f8f8f4', '#7a4aa8'].map((c) => toon({ color: c }));
for (const [rx, rz] of [[-3.6, -1.9], [-3.6, 0.4]]) { add(tbox(2.6, 2.0, 0.6, 1), MMM.wht, MMX + rx, 1.5, rz, world);
  for (let s_ = 0; s_ < 4; s_++) { add(tbox(2.6, 0.04, 0.66, 1), MMM.grey, MMX + rx, 0.75 + s_ * 0.45, rz + 0.02, world, { cast: false });
    for (let k = 0; k < 9; k++) add(tbox(0.22, 0.28 + ((k + s_) % 3) * 0.04, 0.12, 1), prodC[(k * 3 + s_) % 8], MMX + rx - 1.12 + k * 0.28, 0.92 + s_ * 0.45, rz + 0.33, world, { cast: false }); } }
// kulkas minuman menyala (belakang kanan)
for (const kx of [2.3, 3.4]) { add(tbox(1.05, 2.4, 0.7, 1), MMM.dark, MMX + kx, 1.7, -2.3, world); add(tbox(0.9, 2.1, 0.02, 1), glow('#dff4ff', 0.9), MMX + kx, 1.75, -1.94, world, { cast: false });
  for (let s_ = 0; s_ < 4; s_++) for (let k = 0; k < 5; k++) cyl(0.06, 0.06, 0.26, prodC[(k + s_ + (kx > 3 ? 2 : 0)) % 8], MMX + kx - 0.32 + k * 0.16, 0.95 + s_ * 0.5, -1.98, world, 8); }
// dinding kaca + pintu (kanan), malam di luar
add(tbox(0.12, 4.4, 8, 1), MMM.dark, MMX + 5.6, 2.6, 0.5, world);
plane(7.6, 3.6, new THREE.MeshBasicMaterial({ color: '#1c2a48' }), MMX + 5.5, 2.3, 0.5).rotation.y = -Math.PI / 2;
for (const z of [-2.2, -0.2, 1.8, 3.8]) add(tbox(0.16, 3.8, 0.1, 1), MMM.steel, MMX + 5.45, 2.4, z, world);
plane(0.9, 0.3, gymSign('KELUAR', '', '#3aa86a', '#ffffff', 0.9, 0.3), MMX + 5.4, 3.75, 0.8).rotation.y = -Math.PI / 2;
for (const [x, z, r] of [[5.48, -1.2, 0.3], [5.48, 2.6, 0.25]]) { const l = add(new THREE.SphereGeometry(r, 10, 8), glow('#ffd27a', 0.8), MMX + x + 0.1, 3.2, z, world, { cast: false }); l.userData.ndSkip = true; }

// ===== LAPANGAN FUTSAL INDOOR "GOR RT 05" (x=1400), malam, fiktif tanpa merek: lantai vinil hijau + garis putih, gawang (tiang putih, jaring), dinding biru tua + jaring pengaman,
// spanduk "FUTSAL CUP RT 05", papan skor kosong (angka di overlay), bangku cadangan kiri (galon di atasnya digambar di story), lampu sorot. Zona (relatif FSX): gawang x 0 (garis gawang z -2, jaring belakang z -3), kiper z -1.2, bangku x -4.3
const FSX = 1400;
const MFS = { floor: texM(P.plaster(401, 0), 1, 1, '#2f8a4a'), floor2: toon({ color: '#2a7a42' }), line: toon({ color: '#f4f4ee' }), wall: texM(P.plaster(402, 200), 1, 1, '#24345a'),
  post: toon({ color: '#f8f8f4' }), red: toon({ color: '#d8322f' }), yel: toon({ color: '#f2c232' }), dark: toon({ color: '#1d222c' }), wood: toon({ color: '#b07a42' }), steel: toon({ color: '#9aa2ac' }) };
add(tbox(16, 1.0, 14, 1.0), MFS.floor, FSX, 0, 0.5, world, { cast: false });
for (let k = -7; k <= 7; k += 2) add(tbox(1, 0.004, 14, 1), MFS.floor2, FSX + k, 0.502, 0.5, world, { cast: false });
const fline = (w, d, x, z) => add(tbox(w, 0.01, d, 1), MFS.line, FSX + x, 0.506, z, world, { cast: false });
fline(12, 0.07, 0, -2.0); fline(0.07, 9, -6, 2.5); fline(0.07, 9, 6, 2.5);
{ const arc = add(new THREE.TorusGeometry(2.6, 0.035, 4, 48, Math.PI), MFS.line, FSX, 0.507, -2.0, world, { cast: false }); arc.rotation.x = Math.PI / 2; arc.scale.z = 0.02; }
{ const sp = add(new THREE.CircleGeometry(0.08, 16), MFS.line, FSX, 0.508, 1.0, world, { cast: false }); sp.rotation.x = -Math.PI / 2; }
// gawang: tiang + mistar putih bergaris merah, jaring (tekstur kisi transparan)
for (const sx of [-1.5, 1.5]) { cyl(0.045, 0.045, 2.0, MFS.post, FSX + sx, 1.5, -2.0, world, 10); for (let k = 0; k < 4; k++) cyl(0.047, 0.047, 0.18, MFS.red, FSX + sx, 0.75 + k * 0.5, -2.0, world, 10); }
{ const cb = cyl(0.045, 0.045, 3.09, MFS.post, FSX, 2.5, -2.0, world, 10); cb.rotation.z = Math.PI / 2; }
const netTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.strokeStyle = 'rgba(250,250,250,0.85)'; g.lineWidth = 3;
  for (let i = 0; i <= 256; i += 21) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } const t = P.tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
const netM = (rx, ry) => { const t = netTex.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false }); };
{ const b = plane(3.0, 2.0, netM(6, 4), FSX, 1.5, -3.0); b.userData.ndSkip = true;
  const tp = plane(3.0, 1.0, netM(6, 2), FSX, 2.5, -2.5); tp.rotation.x = Math.PI / 2; tp.userData.ndSkip = true;
  for (const sx of [-1.5, 1.5]) { const sd = plane(1.0, 2.0, netM(2, 4), FSX + sx, 1.5, -2.5); sd.rotation.y = Math.PI / 2; sd.userData.ndSkip = true; }
  for (const sx of [-1.5, 1.5]) { const bar = cyl(0.02, 0.02, 1.0, MFS.steel, FSX + sx, 0.52, -2.5, world, 6); bar.rotation.x = Math.PI / 2; } cyl(0.02, 0.02, 3.0, MFS.steel, FSX, 0.52, -3.0, world, 6).rotation.z = Math.PI / 2; }
// dinding, jaring pengaman, spanduk, papan skor
add(tbox(16, 6, 0.3, 1.6), MFS.wall, FSX, 3.4, -4.2, world);
for (const sd of [-1, 1]) add(tbox(0.3, 6, 12, 1.6), MFS.wall, FSX + sd * 7.6, 3.4, 1.0, world);
add(tbox(16, 0.9, 0.06, 1), MFS.dark, FSX, 0.95, -4.0, world, { cast: false });
{ const sn = plane(14, 3.6, netM(40, 10), FSX, 3.3, -3.95); sn.userData.ndSkip = true; }
plane(4.6, 0.8, gymSign('FUTSAL CUP RT 05', 'MALAM MINGGU • JUARA DAPET GALON', '#d8322f', '#ffffff', 4.6, 0.8), FSX - 0.2, 4.3, -3.9);
add(tbox(2.6, 1.0, 0.12, 1), MFS.dark, FSX + 4.2, 4.2, -3.9, world); plane(2.4, 0.22, gymSign('SKOR', '', '#1d222c', '#f2c232', 2.4, 0.22), FSX + 4.2, 4.58, -3.83);
for (const sx of [-0.62, 0.62]) add(tbox(0.9, 0.5, 0.02, 1), glow('#ff5a3a', 0.9), FSX + 4.2 + sx, 4.1, -3.83, world, { cast: false });
// bangku cadangan kiri
add(tbox(2.4, 0.08, 0.5, 1), MFS.wood, FSX - 4.3, 0.95, -1.0, world); for (const lx of [-1.0, 1.0]) add(tbox(0.08, 0.45, 0.45, 1), MFS.steel, FSX - 4.3 + lx, 0.72, -1.0, world);
// lampu sorot di plafon
add(tbox(15, 0.12, 10, 1), MFS.dark, FSX, 6.3, 0.5, world, { cast: false });
for (const lx of [-4.5, -1.5, 1.5, 4.5]) for (const lz of [-2.0, 2.0]) { add(tbox(0.9, 0.18, 0.5, 1), MFS.dark, FSX + lx, 6.1, lz, world); add(tbox(0.8, 0.03, 0.4, 1), glow('#f8fbff'), FSX + lx, 6.0, lz, world, { cast: false }); }

// ===== BENGKEL MOTOR "OLI JAYA" (x=1500), sore hangat, fiktif tanpa merek: lantai semen bernoda oli, dinding krem kusam, papan alat (siluet kunci), tumpukan ban kiri,
// drum oli + kompresor kanan, meja kerja + ragum, kanopi seng, jalan aspal di depan (z>2.6). Zona (relatif BX): motor Asep x -1.3 z -0.4, motor Ucup x +0.9 z -1.0, Kang z -0.6
const BKX = 1500;
const MBK = { floor: texM(P.plaster(501, 0), 1, 1, '#8c8a82'), wall: toon({ color: '#efe4c8' }), dark: toon({ color: '#26242a' }), tire: toon({ color: '#1e1c20' }),
  board: toon({ color: '#a8845a' }), tool: toon({ color: '#9aa2ac' }), red: toon({ color: '#c8382c' }), blue: toon({ color: '#2f5aa8' }), wood: toon({ color: '#8a5a32' }),
  asph: texM(P.plaster(503, 0), 1, 1, '#4a4a50'), curb: toon({ color: '#b8b4aa' }), roof: toon({ color: '#8a9298' }), yel: toon({ color: '#f2c232' }) };
add(tbox(12, 1.0, 6.4, 1.0), MBK.floor, BKX, 0, -0.5, world, { cast: false });
add(tbox(30, 1.0, 10, 1.0), MBK.asph, BKX, -0.02, 7.6, world, { cast: false });
add(tbox(30, 0.12, 0.3, 1), MBK.curb, BKX, 0.52, 2.7, world, { cast: false });
for (let k = -6; k <= 6; k += 3) add(tbox(1.4, 0.004, 0.12, 1), toon({ color: '#e8e4d8' }), BKX + k, 0.485, 5.0, world, { cast: false });
{ let sd = 21; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };   // noda oli
  for (let i = 0; i < 9; i++) { const m = add(new THREE.CircleGeometry(0.2 + rnd() * 0.35, 18), new THREE.MeshBasicMaterial({ color: '#3a3832', transparent: true, opacity: 0.35 + rnd() * 0.2, depthWrite: false }), BKX - 3.5 + rnd() * 7, 0.504 + i * 0.0005, -2.2 + rnd() * 3.6, world, { cast: false }); m.rotation.x = -Math.PI / 2; m.scale.y = 0.6 + rnd() * 0.6; } }
add(tbox(12, 5, 0.3, 1.5), MBK.wall, BKX, 3.0, -3.2, world);
for (const sd of [-1, 1]) add(tbox(0.3, 5, 6, 1.5), MBK.wall, BKX + sd * 5.0, 3.0, -0.4, world);
add(tbox(10.6, 0.08, 6.6, 1), MBK.roof, BKX, 4.6, -0.2, world, { cast: false });
for (let k = -5; k <= 5; k += 0.5) add(tbox(0.06, 0.06, 6.6, 1), toon({ color: '#6a7278' }), BKX + k, 4.55, -0.2, world, { cast: false });
add(tbox(10.6, 0.5, 0.1, 1), MBK.yel, BKX, 4.35, 3.05, world);
plane(4.4, 0.8, gymSign('BENGKEL OLI JAYA', 'TAMBAL BAN • SERVIS • GANTI OLI', '#2f5aa8', '#ffffff', 4.4, 0.8), BKX - 0.4, 3.75, -3.03);
// papan alat dengan siluet kunci-kunci
add(tbox(2.6, 1.3, 0.05, 1), MBK.board, BKX - 1.4, 2.35, -3.03, world);
for (let k = 0; k < 7; k++) { const x = BKX - 2.5 + k * 0.36, h = 0.45 + (k % 3) * 0.12; add(tbox(0.06, h, 0.03, 1), MBK.tool, x, 2.55 - h / 2 + 0.25, -2.99, world);
  cyl(0.07, 0.07, 0.03, MBK.tool, x, 2.8, -2.99, world, 10).rotation.x = Math.PI / 2; }
for (let k = 0; k < 4; k++) add(tbox(0.4, 0.07, 0.03, 1), MBK.red, BKX - 2.2 + k * 0.55, 1.95, -2.99, world);
// tumpukan ban kiri
for (let k = 0; k < 5; k++) { const tr = add(new THREE.TorusGeometry(0.34, 0.13, 10, 24), MBK.tire, BKX - 3.9 + (k % 2) * 0.05, 0.63 + k * 0.25, -2.4, world); tr.rotation.x = Math.PI / 2; }
{ const tr = add(new THREE.TorusGeometry(0.34, 0.13, 10, 24), MBK.tire, BKX - 3.2, 0.97, -2.75, world); tr.rotation.y = 0.3; }
// meja kerja + ragum (kanan belakang)
add(tbox(2.0, 0.1, 0.7, 1), MBK.wood, BKX + 1.4, 1.35, -2.7, world); for (const lx of [-0.9, 0.9]) add(tbox(0.08, 0.85, 0.6, 1), MBK.dark, BKX + 1.4 + lx, 0.9, -2.7, world);
add(tbox(0.3, 0.22, 0.3, 1), MBK.blue, BKX + 0.7, 1.52, -2.6, world); add(tbox(0.5, 0.3, 0.35, 1), MBK.red, BKX + 1.8, 1.55, -2.7, world);
for (let k = 0; k < 4; k++) cyl(0.05, 0.05, 0.22, [MBK.yel, MBK.red, MBK.blue, MBK.tool][k], BKX + 2.15 + k * 0.12, 1.51, -2.55, world, 10);
// drum oli + kompresor
cyl(0.32, 0.32, 0.95, MBK.blue, BKX + 3.9, 0.98, -2.4, world, 20); cyl(0.33, 0.33, 0.05, MBK.dark, BKX + 3.9, 1.2, -2.4, world, 20); cyl(0.33, 0.33, 0.05, MBK.dark, BKX + 3.9, 0.75, -2.4, world, 20);
{ const tk = cyl(0.25, 0.25, 0.9, MBK.red, BKX + 3.1, 0.85, -2.6, world, 18); tk.rotation.z = Math.PI / 2; add(tbox(0.4, 0.3, 0.3, 1), MBK.dark, BKX + 3.1, 1.25, -2.6, world); }
// lampu bohlam gantung
for (const lx of [-1.5, 1.5]) { add(tbox(0.02, 0.6, 0.02, 1), MBK.dark, BKX + lx, 4.25, -0.8, world); add(new THREE.SphereGeometry(0.1, 12, 10), glow('#fff0c0'), BKX + lx, 3.9, -0.8, world, { cast: false }); }
// rumah seberang (latar jalan, terlihat dari dalam bengkel tidak; dari jalan: tiang)
// ===== WARUNG KOPI "WARKOP SINGGAH" (x=1600), pagi cerah, fiktif tanpa merek: lantai tegel, dinding papan toska, etalase kaca + toples + gorengan, rak + renceng sachet polos,
// kompor + ceret, papan menu kapur, bangku panjang (ada papan depan untuk tokoh duduk), terpal belang; SEBELAH KANAN: kantor fiktif "PT MAJU TERUS" (pintu kaca x≈+3.7, papan INTERVIEW), jalan aspal z>2.6.
// Zona (relatif WKX): etalase x -1.3 z -1.75, Ojol berdiri x -0.2 z -0.8, bangku x -3.0 z -0.05, sekat warkop|kantor x +1.75, pintu kantor x +3.7 z -1.55.
const WKX = 1600;
const MWK = { floor: texM(P.checker(601, '#ece4d2', '#d4c8ae'), 10, 10), wall: texM(P.planks(602), 1, 1, '#5fb0a8'), wood: toon({ color: '#9a6a3e' }), woodD: toon({ color: '#6a4426' }), dark: toon({ color: '#26242a' }),
  glass: new THREE.MeshBasicMaterial({ color: '#cfeaf4', transparent: true, opacity: 0.35, depthWrite: false }), jar: new THREE.MeshBasicMaterial({ color: '#f4f8f4', transparent: true, opacity: 0.55, depthWrite: false }),
  asph: texM(P.plaster(603, 0), 1, 1, '#4a4a50'), curb: toon({ color: '#c8c4ba' }), ofc: toon({ color: '#eef1f4' }), ofcD: toon({ color: '#5a6a7a' }), blue: toon({ color: '#2f6ab8' }), red: toon({ color: '#d8322f' }),
  yel: toon({ color: '#f2c232' }), tarpB: toon({ color: '#2f7ac8' }), tarpW: toon({ color: '#f4f1ea' }), steel: toon({ color: '#aab2ba' }) };
add(tbox(14, 1.0, 6.4, 1.0), MWK.floor, WKX, 0, -0.5, world, { cast: false });
add(tbox(30, 1.0, 10, 1.0), MWK.asph, WKX, -0.02, 7.6, world, { cast: false });
add(tbox(30, 0.12, 0.3, 1), MWK.curb, WKX, 0.52, 2.7, world, { cast: false });
for (let k = -6; k <= 6; k += 3) add(tbox(1.4, 0.004, 0.12, 1), toon({ color: '#e8e4d8' }), WKX + k, 0.485, 5.0, world, { cast: false });
// dinding warkop (papan toska) + lambris bawah
add(tbox(7.0, 5, 0.3, 1.5), MWK.wall, WKX - 1.75, 3.0, -3.2, world);
add(tbox(7.0, 0.9, 0.05, 1), MWK.woodD, WKX - 1.75, 0.95, -3.03, world);
add(tbox(0.3, 5, 6, 1.5), MWK.wall, WKX - 5.2, 3.0, -0.4, world);
plane(3.4, 0.72, gymSign('WARKOP SINGGAH', 'KOPI • TEH • MI REBUS • GORENGAN', '#7a3a1e', '#ffe8b0', 3.4, 0.72), WKX - 1.6, 3.55, -3.03);
plane(1.1, 0.8, gymSign('MENU', 'KOPI 4RB • SUSU 5RB', '#2a3a30', '#f4f1ea', 1.1, 0.8), WKX - 4.0, 2.4, -3.03);
// rak + toples + renceng sachet polos
add(tbox(2.8, 0.06, 0.35, 1), MWK.wood, WKX - 1.3, 2.35, -2.9, world); add(tbox(2.8, 0.06, 0.35, 1), MWK.wood, WKX - 1.3, 1.85, -2.9, world);
for (let k = 0; k < 7; k++) { cyl(0.1, 0.1, 0.26, MWK.jar, WKX - 2.5 + k * 0.4, 2.51, -2.88, world, 12); cyl(0.11, 0.11, 0.04, [MWK.red, MWK.yel, MWK.blue][k % 3], WKX - 2.5 + k * 0.4, 2.66, -2.88, world, 12); }
{ const cols = ['#e8423a', '#f2c232', '#7a4a2a', '#3a8fd5', '#f4f1ea', '#5aa84a'];
  for (let s = 0; s < 6; s++) for (let k = 0; k < 7; k++) add(tbox(0.2, 0.15, 0.02, 1), toon({ color: cols[(s + k) % cols.length] }), WKX + 0.05 + (s % 3) * 0.26 - (s > 2 ? 3.9 : 0), 3.05 - k * 0.17, -2.98, world, { cast: false }); }
// etalase kaca + gorengan + ceret di kompor
add(tbox(2.8, 0.6, 0.7, 1), MWK.wood, WKX - 1.3, 0.8, -1.75, world);
add(tbox(2.8, 0.36, 0.7, 1), MWK.glass, WKX - 1.3, 1.28, -1.75, world, { cast: false });
add(tbox(2.86, 0.05, 0.76, 1), MWK.woodD, WKX - 1.3, 1.485, -1.75, world);
for (let k = 0; k < 3; k++) { cyl(0.16, 0.16, 0.03, MWK.tarpW, WKX - 2.3 + k * 0.7, 1.12, -1.75, world, 16); for (let j = 0; j < 4; j++) add(tbox(0.12, 0.06, 0.07, 1), toon({ color: ['#d89a3a', '#c8842a', '#e0aa4a'][j % 3] }), WKX - 2.36 + k * 0.7 + (j % 2) * 0.1, 1.17 + Math.floor(j / 2) * 0.05, -1.75 + (j % 2 ? 0.05 : -0.05), world); }
add(tbox(0.5, 0.2, 0.4, 1), MWK.dark, WKX - 3.3, 2.06, -2.75, world); cyl(0.17, 0.2, 0.26, MWK.steel, WKX - 3.3, 2.3, -2.75, world, 16);
// bangku panjang (papan depan menutupi kaki tokoh duduk)
add(tbox(2.2, 0.07, 0.42, 1), MWK.wood, WKX - 3.0, 0.98, -0.05, world); add(tbox(2.2, 0.45, 0.04, 1), MWK.woodD, WKX - 3.0, 0.74, 0.17, world);
for (const lx of [-1.0, 1.0]) add(tbox(0.07, 0.45, 0.38, 1), MWK.woodD, WKX - 3.0 + lx, 0.73, -0.05, world);
// terpal belang biru-putih + tiang
for (let k = 0; k < 14; k++) { const t = add(tbox(0.5, 0.05, 5.0, 1), k % 2 ? MWK.tarpW : MWK.tarpB, WKX - 5.0 + k * 0.5 + 0.25, 3.75, 0.0, world, { cast: false }); t.rotation.x = -0.08; }
for (const lx of [-4.9]) cyl(0.05, 0.05, 3.3, MWK.steel, WKX + lx, 2.15, 2.35, world, 8);
// sekat warkop | kantor
add(tbox(0.25, 5, 3.2, 1.5), MWK.ofcD, WKX + 1.75, 3.0, -1.7, world);
// kantor fiktif PT MAJU TERUS (sebelah kanan)
add(tbox(5.0, 5, 0.3, 1.5), MWK.ofc, WKX + 4.35, 3.0, -1.9, world);
add(tbox(1.5, 2.3, 0.06, 1), MWK.glass, WKX + 3.7, 1.65, -1.72, world, { cast: false });
add(tbox(1.6, 2.4, 0.04, 1), MWK.ofcD, WKX + 3.7, 1.7, -1.76, world);
add(tbox(0.04, 2.3, 0.08, 1), MWK.steel, WKX + 3.7, 1.65, -1.7, world);
for (const lx of [2.45, 5.3]) add(tbox(1.0, 1.4, 0.06, 1), MWK.glass, WKX + lx, 2.0, -1.72, world, { cast: false });
plane(2.6, 0.6, gymSign('PT MAJU TERUS', 'KANTOR PUSAT • LANTAI 1', '#2f6ab8', '#ffffff', 2.6, 0.6), WKX + 3.7, 3.35, -1.72);
add(tbox(0.06, 1.0, 0.06, 1), MWK.dark, WKX + 2.7, 1.0, -1.0, world);
plane(1.2, 0.55, gymSign('INTERVIEW', 'HARI INI • 09.00', '#f4f1ea', '#2f6ab8', 1.2, 0.55), WKX + 2.7, 1.55, -0.96);
for (const lx of [3.0, 4.4]) { cyl(0.22, 0.18, 0.4, MWK.dark, WKX + lx, 0.7, -1.4, world, 14); add(new THREE.SphereGeometry(0.32, 12, 10), toon({ color: '#4a9a4a' }), WKX + lx, 1.1, -1.4, world); }
// ===== KOS-KOSAN "KOS PUTRA BERKAH" (x=1700), lorong teras kamar + halaman, fiktif: dinding krem + lis coklat, pintu kamar 2/3/4 bernomor, jendela kecil bergorden,
// lampu neon plafon, rak sandal, dispenser galon, papan peraturan, jemuran lipat berisi baju di halaman, pagar rendah. Zona (relatif KSX): pintu kamar 3 (Asep) x -1.6, kamar 4 (Togar) x +1.4 (dinding z -1.6),
// lantai lorong z -1.6..+0.7 (y 0.5), halaman paving z>0.7 (sedikit lebih rendah, y 0.44), jemuran x +3.8 z 1.4.
const KSX = 1700;
const MKS = { floor: texM(P.checker(701, '#e8e0cc', '#cfc4aa'), 10, 10), yard: texM(P.plaster(702, 0), 1, 1, '#9a948a'), wall: toon({ color: '#f0e0a8' }), band: toon({ color: '#b88a58' }),
  door: toon({ color: '#8a5a32' }), doorD: toon({ color: '#5a3a20' }), win: toon({ color: '#2a3a4a' }), cur: toon({ color: '#d86a6a' }), ceil: toon({ color: '#e8e4dc' }), dark: toon({ color: '#26242a' }),
  steel: toon({ color: '#aab2ba' }), blue: toon({ color: '#3a8fd5' }), white: toon({ color: '#f4f1ea' }), green: toon({ color: '#4a9a4a' }), fence: toon({ color: '#4a6a5a' }) };
add(tbox(12, 1.0, 2.3, 1.0), MKS.floor, KSX, 0, -0.45, world, { cast: false });
add(tbox(14, 1.0, 6, 1.0), MKS.yard, KSX, -0.06, 3.7, world, { cast: false });
add(tbox(12, 0.06, 0.12, 1), MKS.band, KSX, 0.47, 0.72, world, { cast: false });
add(tbox(12, 5, 0.3, 1.5), MKS.wall, KSX, 3.0, -1.75, world);
add(tbox(12, 0.7, 0.04, 1), MKS.band, KSX, 0.85, -1.58, world);
for (const sd of [-1, 1]) add(tbox(0.3, 5, 2.4, 1.5), MKS.wall, KSX + sd * 6.0, 3.0, -0.5, world);
add(tbox(12.2, 0.1, 2.6, 1), MKS.ceil, KSX, 3.25, -0.45, world, { cast: false });
add(tbox(12.2, 0.25, 0.12, 1), MKS.band, KSX, 3.15, 0.85, world);
for (const lx of [-3.0, 0, 3.0]) { add(tbox(1.0, 0.05, 0.08, 1), glow('#f4fbff'), KSX + lx, 3.17, -0.6, world, { cast: false }); add(tbox(1.1, 0.03, 0.12, 1), MKS.steel, KSX + lx, 3.2, -0.6, world, { cast: false }); }
for (const lx of [-5.4, -3.4, 3.4, 5.4]) add(tbox(0.18, 2.75, 0.18, 1), MKS.white, KSX + lx, 1.88, 0.75, world);
// pintu kamar + nomor + jendela bergorden
for (const [lx, no] of [[-4.4, '2'], [-1.6, '3'], [1.4, '4']]) {
  add(tbox(0.98, 2.15, 0.06, 1), MKS.doorD, KSX + lx, 1.58, -1.58, world); add(tbox(0.86, 2.05, 0.06, 1), MKS.door, KSX + lx, 1.55, -1.55, world);
  cyl(0.04, 0.04, 0.05, MKS.steel, KSX + lx + 0.3, 1.5, -1.5, world, 8).rotation.x = Math.PI / 2;
  plane(0.32, 0.3, gymSign(no, null, '#f4f1ea', '#2a2630', 0.32, 0.3), KSX + lx, 2.3, -1.51);
  add(tbox(0.9, 0.7, 0.04, 1), MKS.win, KSX + lx + 1.05, 2.0, -1.57, world); for (const sx of [-0.22, 0.22]) add(tbox(0.4, 0.66, 0.02, 1), MKS.cur, KSX + lx + 1.05 + sx, 2.0, -1.54, world); }
plane(1.9, 0.62, gymSign('KOS PUTRA BERKAH', 'JAM MALAM 22.00 • TAMU LAPOR', '#2f6a4a', '#fff8e0', 1.9, 0.62), KSX + 3.6, 2.45, -1.58);
// rak sandal + sandal warna-warni, dispenser galon
add(tbox(0.8, 0.06, 0.3, 1), MKS.door, KSX - 0.35, 0.75, -1.35, world); add(tbox(0.8, 0.06, 0.3, 1), MKS.door, KSX - 0.35, 0.98, -1.35, world);
for (const sd of [-0.38, 0.38]) add(tbox(0.04, 0.55, 0.3, 1), MKS.doorD, KSX - 0.35 + sd, 0.78, -1.35, world);
for (let k = 0; k < 5; k++) add(tbox(0.12, 0.04, 0.26, 1), toon({ color: ['#d8322f', '#3a8fd5', '#f2c232', '#2a2630', '#5aa84a'][k] }), KSX - 0.62 + k * 0.14, 0.8 + (k % 2) * 0.23, -1.35, world);
add(tbox(0.36, 0.9, 0.36, 1), MKS.white, KSX - 3.2, 0.95, -1.35, world); cyl(0.17, 0.17, 0.42, toon({ color: '#9ad0f0' }), KSX - 3.2, 1.62, -1.35, world, 16);
// jemuran lipat di halaman
{ const jx = KSX + 3.8, jz = 1.4; for (const sd of [-0.8, 0.8]) add(tbox(0.05, 1.3, 0.05, 1), MKS.steel, jx + sd, 1.1, jz, world); add(tbox(1.7, 0.04, 0.04, 1), MKS.steel, jx, 1.72, jz, world);
  const cl = ['#d8322f', '#f4f1ea', '#3a8fd5', '#f2c232', '#6a3fa0']; for (let k = 0; k < 5; k++) add(tbox(0.28, 0.42 + (k % 2) * 0.12, 0.02, 1), toon({ color: cl[k] }), jx - 0.64 + k * 0.32, 1.48 - (k % 2) * 0.06, jz, world); }
// pagar rendah + tanaman pot
add(tbox(14, 0.9, 0.08, 1), MKS.fence, KSX, 0.85, 4.4, world); for (const lx of [-4.6, -2.2, 2.3]) { cyl(0.2, 0.16, 0.35, toon({ color: '#b8603a' }), KSX + lx, 0.62, 1.2, world, 12); add(new THREE.SphereGeometry(0.3, 12, 10), MKS.green, KSX + lx, 0.98, 1.2, world); }
// genangan habis hujan di depan rumah No.17 (worldAt wet: 1)
const wetG = new THREE.Group(); world.add(wetG); wetG.visible = false;
{ const pm = new THREE.MeshBasicMaterial({ color: '#2a3a5a', transparent: true, opacity: 0.55, depthWrite: false });
  for (const [x, z, sx, sz] of [[-1.6, 1.6, 1.2, 0.5], [0.9, 2.1, 1.6, 0.6], [2.6, 1.3, 0.8, 0.35], [-0.2, 3.2, 2.0, 0.7]]) {
    const m = add(new THREE.CircleGeometry(0.5, 24), pm, 240 + x, 0.535, z, wetG, { cast: false }); m.rotation.x = -Math.PI / 2; m.scale.set(sx, sz * 2, 1);
    const hl = add(new THREE.CircleGeometry(0.5, 20), new THREE.MeshBasicMaterial({ color: '#ffe2a8', transparent: true, opacity: 0.35, depthWrite: false }), 240 + x + 0.15, 0.537, z - 0.05, wetG, { cast: false }); hl.rotation.x = -Math.PI / 2; hl.scale.set(sx * 0.25, sz * 0.4, 1); } }

// ---------- render targets & post ----------
const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const rtNd = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtInk = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsGeo = new THREE.PlaneGeometry(2, 2);
const fs = (mat) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(fsGeo, mat)); return s; };
const inkU = { col: { value: rtColor.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, px: { value: 1.6 }, fogCol: { value: new THREE.Color() },
  sat: { value: 1.08 }, lift: { value: new THREE.Color(0, 0, 0) }, gain: { value: new THREE.Color(1, 1, 1) }, vig: { value: 0.22 }, flash: { value: 0 } };
const inkScene = fs(new THREE.ShaderMaterial({ uniforms: inkU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D col, nd; uniform vec2 res; uniform float px, sat, vig, flash; uniform vec3 fogCol, lift, gain; varying vec2 vUv;
  float edgeAt(vec2 uv, float r){
    vec4 c = texture2D(nd, uv); if (dot(c.rgb,c.rgb) < .01) return 0.; float d = c.a; vec3 n = c.rgb*2.-1.;
    float e = 0.; float rr = r * clamp(7./d, .62, 1.25);
    for (int i=0;i<16;i++){ float a = float(i)*.785398 + (i>7 ? .39 : 0.); float k = i>7 ? .5 : 1.;
      vec2 o = vec2(cos(a), sin(a))*rr*k/res; vec4 s = texture2D(nd, uv+o);
      float ds = s.a; bool card = dot(s.rgb,s.rgb) < .01;
      if (card && ds > 0.) continue;            // character cards: never outlined by the world ink
      if (card) ds = 1e4;                        // sky
      vec3 ns = s.rgb*2.-1.;
      e = max(e, smoothstep(.006, .02, (ds - d)/d));                           // depth jump, near side only
      if (!card && abs(ds-d)/d < .06) e = max(e, smoothstep(.88, .72, dot(n, ns)) * .9); // crease
    }
    return e * (1. - smoothstep(140., 520., d)*.8);
  }
  void main(){
    vec3 c = texture2D(col, vUv).rgb;
    float e = edgeAt(vUv, px);
    c = mix(c, vec3(.012,.01,.014), e);
    if (flash < -0.5) c = vec3(e);
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat);
    c = c*gain + lift;
    vec2 q = vUv-.5; c *= 1. - vig*dot(q*vec2(1.,.75), q*vec2(1.,.75))*2.2;
    c = mix(c, vec3(1.), flash);
    gl_FragColor = vec4(c,1.); }` }));
const dofU = { src: { value: rtInk.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, focus: { value: 5 }, cinf: { value: 0 }, near: { value: 1 } };
const dofScene = fs(new THREE.ShaderMaterial({ uniforms: dofU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D src, nd; uniform vec2 res; uniform float focus, cinf, near; varying vec2 vUv;
  float coc(vec2 uv){ float d = texture2D(nd, uv).a; if (d <= 0.) d = 2000.; float k = 1. - focus/d; return k > 0. ? cinf*k : min(-k*cinf*near, cinf*1.4); }
  void main(){
    float c0 = coc(vUv);
    if (cinf < .5 || c0 < .6) { gl_FragColor = linearToOutputTexel(vec4(texture2D(src, vUv).rgb, 1.)); return; }
    vec3 acc = vec3(0.); float wsum = 0.;
    for (int i=0;i<48;i++){ float fi = float(i); float r = sqrt((fi+.5)/48.); float a = fi*2.39996;
      vec2 o = vec2(cos(a), sin(a))*r*c0/res; float cs = coc(vUv+o);
      float w = smoothstep(r*c0-1.5, r*c0+.5, cs + .5);
      acc += texture2D(src, vUv+o).rgb*w; wsum += w; }
    gl_FragColor = linearToOutputTexel(vec4(acc/max(wsum,1e-3), 1.)); }` }));
// final copy with sRGB handled by the renderer output (we render to screen with linear->sRGB in the shader chunk)
dofScene.children[0].material.toneMapped = false;

// ---------- per-frame state ----------
const tmpV = new THREE.Vector3();
function applyLight(L, f) {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  scene.fog.color.set(L.fog); scene.fog.near = L.fogNear; scene.fog.far = L.fogFar;
  skyU.top.value.set(L.skyTop); skyU.hor.value.set(L.skyHor); skyU.sunCol.value.set(L.sunDisc || '#000'); skyU.sunSize.value = L.sunSize || 0;
  inkU.sat.value = L.sat; inkU.gain.value.set(L.gain || '#ffffff'); inkU.lift.value.set(L.lift || '#000000');
}
function placeSun(L, focus) {
  // sun direction from azimuth/elevation in world space
  const az = rx(L.az), el = rx(L.el); tmpV.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
  skyU.sunDir.value.copy(tmpV);
  sun.position.copy(focus).addScaledVector(tmpV, 80); sun.target.position.copy(focus);
  const ext = L.shadowExt || 30, sc = sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix();
}

function worldState(S, f) {
  beamMat.opacity = 0.11 + 0.02 * Math.sin(f * 0.2);
  seaTex.offset.set((f * 0.0004) % 1, (f * 0.0011) % 1);
  rainTex.offset.y = (f * 0.045) % 1; rainTex.offset.x = (f * 0.004) % 1;
  poleTex.offset.y = (f * 0.012) % 1; wetG.visible = !!S.wet;
  const cu = S.curtain ?? 1;
  audG.children.forEach((g) => { g.position.y = (S.laugh || 0) * Math.abs(Math.sin(f * 0.45 + g.userData.ph)) * 0.07; });
  frontCurtain.forEach((g) => { g.visible = cu < 0.999; g.position.x = g.userData.sd * cu * 5.2; });
  gangG.visible = !!S.gang; if (S.gang) { const on = (S.led ?? 0) && f % 30 < 15; gangG.userData.led.visible = gangG.userData.ledHalo.visible = !!on; }
  MRm.glass.color.set(S.gang ? '#1c2440' : '#9fd4ee'); if (deskGlow) deskGlow.visible = !S.blackout;
  dayWin.visible = !!S.dayWin;
  wheelG.rotation.z = f * 0.004; wheelG.children.forEach((o) => { if (o.userData.cab) o.rotation.z = -wheelG.rotation.z; });
  rideLights.forEach((b, i) => { b.visible = (S.rideOn ?? 1) > 0 && ((i + Math.floor(f / 6)) % 3 !== 0 || !(S.rideOn ?? 1)); });
  krlTex.offset.x = (f * 0.006 * (S.krlMove ?? 1)) % 1; krlWinMat.color.set(S.krlSky || '#ffffff');
  starsG.visible = !!S.night; starsG.userData.big.visible = !S.noBig; starsG.userData.big.rotation.y = f * 0.05; starsG.userData.big.scale.setScalar(1 + 0.15 * Math.sin(f * 0.3));
}

function drawActors(list, cam) {
  cards.forEach((c) => { c.mesh.visible = c.blob.visible = false; });
  list.forEach((a, i) => {
    const c = getCard(i);
    c.draw(a.key, a.draw);
    c.mesh.visible = true; c.mesh.position.set(a.x, a.y, a.z);
    const s = a.s || 1; c.mesh.scale.set(s * (a.flip ? -1 : 1), s, s);
    c.mesh.rotation.set(0, Math.atan2(cam.position.x - a.x, cam.position.z - a.z) + (a.yaw || 0), a.roll || 0);
    c.mat.color.set(a.tint || '#ffffff'); c.mat.opacity = a.alpha ?? 1;
    c.mesh.castShadow = a.shadow !== false;
    c.mesh.renderOrder = a.order || 2;
    if (a.blob !== false && a.y < (a.ground ?? DECK) + 0.5) { c.blob.visible = true; c.blob.position.set(a.x, (a.ground ?? DECK) + 0.02, a.z); c.blob.scale.set(0.95 * s, 0.6 * s, 1); }
  });
}

const swapForNd = (on) => {
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (on) {
      o.userData.mat0 = o.material;
      if (o.userData.ndSkip) { o.userData.vis0 = o.visible; o.visible = false; return; }
      if (o === sky || o.userData.sky) { o.userData.vis0 = o.visible; o.visible = false; return; }
      o.material = o.userData.nd || ndMat;
    } else {
      o.material = o.userData.mat0; if (o.userData.vis0 !== undefined) { o.visible = o.userData.vis0; delete o.userData.vis0; }
    }
  });
};

window.renderFrame = (f) => {
  const S = shotAt(f), L = lightFor(S, f), C = camAt(f);
  applyLight(L, f);
  camera.position.set(...C.pos); camera.up.set(0, 1, 0); camera.lookAt(...C.look); camera.rotateZ(rx(C.roll || 0));
  camera.fov = C.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const W_ = worldAt(f); worldState(W_, f);
  placeSun(L, new THREE.Vector3(...(C.shadowAt || C.look)));
  drawActors([...actorsAt(f, T), ...fxAt(f, T)], camera);
  sky.position.copy(camera.position);

  // pass A: colour
  renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
  // pass B: normal + depth
  const fog = scene.fog; scene.fog = null; const sm = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.shadowMap.autoUpdate = false;
  swapForNd(true); renderer.setRenderTarget(rtNd); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera); swapForNd(false);
  scene.fog = fog; renderer.shadowMap.enabled = sm; renderer.shadowMap.autoUpdate = true;
  if (window.DEBUG_ND) { const dm = new THREE.MeshBasicMaterial({ map: rtNd.texture }); const ds = fs(dm); renderer.setRenderTarget(null); renderer.render(ds, fsCam); return true; }
  // ink + grade
  const D = dofAt(f);
  inkU.px.value = 2.5; inkU.flash.value = window.DEBUG_E ? -1 : (C.flash || 0); inkU.vig.value = L.vig ?? 0.22;
  renderer.setRenderTarget(rtInk); renderer.render(inkScene, fsCam);
  // lens
  dofU.focus.value = D.focus; dofU.cinf.value = D.cinf; dofU.near.value = D.near ?? 1;
  renderer.setRenderTarget(null); renderer.render(dofScene, fsCam);
  // screen-space overlay: crisp full-resolution telops drawn after the lens pass
  const oc = document.getElementById('c'), og = oc.getContext('2d'); og.setTransform(1, 0, 0, 1, 0, 0); og.drawImage(renderer.domElement, 0, 0, oc.width, oc.height);
  if (overlayAt) { og.save(); overlayAt(f, og, T); og.restore(); }
  return true;
};
window.TOTAL = TOTAL;
Promise.all([document.fonts.load('700 80px Fredoka'), document.fonts.load('600 40px Fredoka'), ...TEXQ]).then(() => { window.ready = true; });

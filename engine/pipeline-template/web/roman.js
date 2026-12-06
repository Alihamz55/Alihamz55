FACE.sad = { eye: ["lid", "lid"], brow: [-6, 3], mouth: "frown" };
FACE.cry = { eye: ["squeeze", "squeeze"], brow: [-6, 3], mouth: "wave" };
FACE.sob = { eye: ["squeeze", "squeeze"], brow: [-6, 3], mouth: "O" };
FACE.snore = { eye: ["dash", "dash"], brow: [0, -1], mouth: "o" };
FACE.stubborn = { eye: ["lid", "lid"], brow: [4, -3], mouth: "frown" };
FACE.squint = { eye: ["slit", "slit"], brow: [3, -2], mouth: "dash" };
FACE.smug = { eye: ["lid", "lid"], brow: [4, -3], mouth: "smirk" }; // licik/sok pede (seperti senyum licik di gaya Shorts populer)
// lip-sync variants: expr_t1..expr_t3 keep eyes/brows, replace the mouth
for (const k of Object.keys(FACE)) for (const lv of [1, 2, 3]) FACE[k + "_t" + lv] = { ...FACE[k], mouth: "talk" + lv };
for (const k of Object.keys(FACE)) if (!k.includes("_t")) for (const v of "ABCDEFGH") FACE[k + "_v" + v] = { ...FACE[k], mouth: "vis" + v }; // lip sync bentuk mulut

// ---------------- Roman-era cast (our own designs), built on the Pen / blob / face helpers above ----------------
const STEEL = "#aeb6bf", BRASS = "#d9a845", LEATHER = "#7a4a2a";
export const OUTFITS = {
  legion: { tunic: "#b8322f", cape: "#8f2228", skin: SKIN, helmet: true, armor: true, spear: true, shield: true },
  old: { tunic: "#9c4a3c", cape: "#6e3330", skin: "#f3d6bb", helmet: "old", armor: true, spear: true, shield: false, beard: "#f4f1ea", brows: "#f4f1ea" },
  toga: { tunic: "#f1ead8", skin: "#f5c9a0", toga: "#6b3c8f", hair: "#3b2a20", stout: true },
  civA: { tunic: "#4f7fb8", skin: "#f5c9a0", hair: "#5a3b2a" },
  civB: { tunic: "#d9a441", skin: SKIN, hair: "#2b211c", dress: "#c25a7a" },
  civC: { tunic: "#5d8a3a", skin: "#c99067", hair: "#1e1714", stout: true },
  workA: { tunic: "#8a5d3b", skin: "#f5c9a0", cap: "#c2733a", apron: "#d8c9a6" },
  workB: { tunic: "#3f6a6f", skin: "#ecd0b6", cap: "#5b4a8a", moustache: "#4a3020" },
  // ---- "Otw" cast ----
  komik: { tunic: "#f2b632", skin: "#e8b48a", hair: "#2a1d18", arms: "#e8b48a", legs: "#2f3d63", pants: "#2f3d63" },
  handuk: { tunic: "#e8b48a", skin: "#e8b48a", hair: "#2a1d18", arms: "#e8b48a", legs: "#e8b48a", towel: "#7fc7d9", bare: true, wet: true },
  rapi: { tunic: "#d8453b", skin: "#e8b48a", hair: "#2a1d18", arms: "#e8b48a", legs: "#3a3a46", pants: "#3a3a46", sweat: true },
  batik: { tunic: "#8a4b22", skin: "#e8b48a", hair: "#2a1d18", arms: "#8a4b22", legs: "#2b2f3a", pants: "#2b2f3a", batik: "#e2b04a" },
  batikRun: { tunic: "#8a4b22", skin: "#e8b48a", hair: "#2a1d18", arms: "#8a4b22", legs: "#2b2f3a", pants: "#2b2f3a", batik: "#e2b04a", sweat: true },
  pengantin: { tunic: "#f4f1ea", skin: "#e8b48a", hair: "#2a1d18", arms: "#f4f1ea", legs: "#f4f1ea", pants: "#f4f1ea", peci: true, gold: true },
  tante: { tunic: "#b83a7a", skin: "#f0c49c", hair: "#2b211c", arms: "#b83a7a", dress: "#b83a7a", bun: true, glasses: true, kebaya: "#f2c14e" },
  istri: { tunic: "#f3e6c8", skin: "#f0c8a0", hair: "#2b211c", arms: "#f3e6c8", dress: "#f3e6c8", bun: true, crown: true },
  pejuang: { tunic: "#efe9d8", skin: "#d9a07a", hair: "#2a1d18", arms: "#efe9d8", legs: "#6b5a3a", pants: "#6b5a3a", peci: true, ikat: true },
  kartini: { tunic: "#f6f1e6", skin: "#dfa984", hair: "#1c1410", arms: "#f6f1e6", dress: "#7a4f2c", bun: true, kebaya: "#e3d6bd" },
  bayi: { tunic: "#bfe3ff", skin: "#f2c6a0", hair: "#2a1d18", arms: "#bfe3ff", legs: "#bfe3ff" },
  galau: { tunic: "#7d8496", skin: "#e8b48a", hair: "#2a1d18", arms: "#7d8496", legs: "#2b2f3a", pants: "#2b2f3a" },
  santai: { tunic: "#e2574c", skin: "#e8b48a", hair: "#2a1d18", arms: "#e8b48a", legs: "#e8b48a", pants: "#3a5a8a" },
  zainuddin: { tunic: "#efe6d2", skin: "#e8b48a", hair: "#2a1d18", arms: "#efe6d2", legs: "#3a3a46", pants: "#3a3a46", peci: true },
  santaiSweat: { tunic: "#e2574c", skin: "#e8b48a", hair: "#2a1d18", arms: "#e8b48a", legs: "#e8b48a", pants: "#3a5a8a", sweat: true },
  hrd: { tunic: "#3a3f52", skin: "#f0c49c", hair: "#2b211c", arms: "#3a3f52", dress: "#3a3f52", bun: true, glasses: true },
  genit: { tunic: "#ff7ab8", skin: "#f2c6a0", hair: "#3a2418", arms: "#f2c6a0", dress: "#ff7ab8", bun: true },
  bule: { tunic: "#3a8fd5", skin: "#f6d8c4", hair: "#f2c94c", arms: "#f6d8c4", dress: "#3a8fd5", bun: true },
  darman: { tunic: "#6a3418", skin: "#dca27a", hair: "#4e4844", arms: "#6a3418", legs: "#2b2f3a", pants: "#2b2f3a", batik: "#e2b04a", moustache: "#3a2a20" },
  flanel: { tunic: "#b0303a", skin: "#e8b48a", hair: "#1c1410", arms: "#b0303a", legs: "#2b3a5a", pants: "#2b3a5a", plaid: "#5a1420" },
  sarung: { tunic: "#f4f1ea", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#d9a07a", sarung: "#2f6a8a", plaid: "#173e58", peci: true },
  gunungA: { tunic: "#2f6a4a", skin: "#d9a07a", hair: "#3a2418", arms: "#2f6a4a", legs: "#3a3f52", pants: "#3a3f52", jacket: "#f2b632", peci: true },
  gunungU: { tunic: "#d8453b", skin: "#d9a07a", hair: "#3a2418", arms: "#d8453b", legs: "#7a6040", pants: "#7a6040", jacket: "#2b2f3a", bedhead: true },
  ujang: { tunic: "#d8743a", skin: "#c99067", hair: "#1e1714", arms: "#d8743a", legs: "#3a3f52", pants: "#3a3f52", cap: "#2f6a8a", moustache: "#2a1d18", apron: "#2f6a4a", neckTowel: "#f4f1ea" },
  ibuPasar: { tunic: "#b83a7a", skin: "#f0c49c", hair: "#2b211c", arms: "#b83a7a", dress: "#b83a7a", bun: true, glasses: true, kebaya: "#f2c14e", sash: "#8a4b22" },
  asepPemandu: { tunic: "#f4f1ea", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#6a5a3a", pants: "#6a5a3a", vest: "#c8b080", cap: "#8a7a4a" },
  buleTuris: { tunic: "#ff8a3a", skin: "#f2a888", hair: "#e8c870", arms: "#f2a888", legs: "#f2a888", pants: "#c8b080" },
  darmanPantai: { tunic: "#2f7ac8", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#dca27a", pants: "#f4f1ea", moustache: "#3a2a20", floral: "#ffffff" },
  ibuPantai: { tunic: "#f2c14e", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#f2c14e", bun: true, glasses: true, kebaya: "#ffffff", floral: "#e8742c" },
  asepMudik: { tunic: "#3a7ad8", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#3a3f52", pants: "#3a3f52" },
  asepLapis: { tunic: "#d8322f", skin: "#d9a07a", hair: "#3a2418", arms: "#d8322f", legs: "#3a3f52", pants: "#3a3f52", stout: true, layers: ["#3a7ad8", "#f2c14e", "#2f9a5a", "#8b5cf6", "#e8742c", "#f4f1ea", "#d8322f"], cap: "#2f9a5a" },
  darmanPetugas: { tunic: "#bfdcf4", skin: "#dca27a", hair: "#4e4844", arms: "#bfdcf4", legs: "#22304a", pants: "#22304a", moustache: "#3a2a20", tie: "#22304a", cap: "#22304a" },
  ibuKardigan: { tunic: "#e8d8b8", skin: "#f0c49c", hair: "#2b211c", arms: "#e8d8b8", dress: "#8a2a3a", bun: true, glasses: true, kebaya: "#e8d8b8" },
  ibuMasker: { tunic: "#e8742c", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#e8742c", bun: true, glasses: true, kebaya: "#ffffff", floral: "#ffe0a0", faceMask: "#7cc46a" },
  darmanSantai: { tunic: "#f4f1ea", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#dca27a", pants: "#2f5a7a", moustache: "#3a2a20" },
  asepKurir: { tunic: "#2f4a3a", skin: "#d9a07a", hair: "#3a2418", arms: "#2f4a3a", legs: "#3a3f52", pants: "#3a3f52", cap: "#f2c14e", zipJacket: true, sash: "#3a2a20" },
  asepJas: { tunic: "#22304a", skin: "#d9a07a", hair: "#2a1a10", arms: "#22304a", legs: "#22304a", pants: "#22304a", tie: "#d8322f" },
  darmanBatikUngu: { tunic: "#5a2a6a", skin: "#dca27a", hair: "#4e4844", arms: "#5a2a6a", legs: "#2b2f3a", pants: "#2b2f3a", batik: "#e2b04a", moustache: "#3a2a20" },
  ibuKebayaHijau: { tunic: "#2f8a5a", skin: "#f0c49c", hair: "#2b211c", arms: "#2f8a5a", dress: "#2f8a5a", bun: true, glasses: true, kebaya: "#f2c14e" },
  rina: { tunic: "#f2a88a", skin: "#f2c6a0", hair: "#2a1a14", arms: "#f2c6a0", dress: "#f2a88a", bun: true, kebaya: "#ffffff" },
  darmanJeans: { tunic: "#3a5f95", skin: "#dca27a", hair: "#4e4844", arms: "#3a5f95", legs: "#2b2f3a", pants: "#2b2f3a", moustache: "#3a2a20", zipJacket: true, motoHelm: "#f4f1ea" },
  ibuGamis: { tunic: "#2f6a4a", skin: "#f0c49c", hair: "#2b211c", arms: "#2f6a4a", dress: "#2f6a4a", bun: true, glasses: true, kebaya: "#e2c27a", motoHelm: "#ff8ac0" },
  asepMartabak: { tunic: "#d8322f", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#3a3f52", pants: "#3a3f52", apron: "#f4f1ea", headband: "#f4f1ea" },
  darmanKoko: { tunic: "#f4f1ea", skin: "#dca27a", hair: "#4e4844", arms: "#f4f1ea", legs: "#2b2f3a", pants: "#2b2f3a", moustache: "#3a2a20", koko: "#b08a3a", glassesUp: true },
  asepHoodie: { tunic: "#8a8f98", skin: "#d9a07a", hair: "#3a2418", arms: "#8a8f98", legs: "#2b3a5a", pants: "#2b3a5a", hoodie: "#f4f1ea" },
  ibuDasterUngu: { tunic: "#8a4fc0", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#8a4fc0", bun: true, glasses: true, kebaya: "#ffffff", floral: "#f7c6e8" },
  asepParkir: { tunic: "#3a5a8a", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#3a3f52", pants: "#3a3f52", cap: "#22304a", vest: "#ff7a1a", whistle: "#d8322f" },
  darmanMotor: { tunic: "#6a4128", skin: "#dca27a", hair: "#4e4844", arms: "#6a4128", legs: "#2b2f3a", pants: "#2b2f3a", moustache: "#3a2a20", zipJacket: true, motoHelm: "#c0302c" },
  ujangGorengan: { tunic: "#f0ece2", skin: "#c99067", hair: "#1e1714", arms: "#c99067", legs: "#3a3f52", pants: "#3a3f52", moustache: "#2a1d18", apron: "#8a5a2a", neckTowel: "#e8742c" },
  asepKoki: { tunic: "#f4f1ea", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#3a3f52", pants: "#3a3f52", apron: "#e8742c", chefHat: true },
  asepJoget: { tunic: "#5a3424", skin: "#d9a07a", hair: "#2a1a10", arms: "#5a3424", legs: "#6b6a45", pants: "#6b6a45", shades: true },
  darmanJoget: { tunic: "#1f1d24", skin: "#dca27a", hair: "#4e4844", arms: "#1f1d24", legs: "#ecebe4", pants: "#ecebe4", moustache: "#3a2a20", shades: true },
  asepVarsity: { tunic: "#c0302c", skin: "#d9a07a", hair: "#1a120c", arms: "#f4f1ea", legs: "#2b2f3a", pants: "#2b2f3a", zipJacket: true, slick: true },
  ucupGaris: { tunic: "#2f6a8a", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#3a4a6a", pants: "#3a4a6a", stripes: "#bfe3ff", bedhead: true },
  darmanKaosBiru: { tunic: "#3a5a9a", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#3a3a40", pants: "#3a3a40", moustache: "#3a2a20", glasses: true },
  darmanTani: { tunic: "#e8e0c8", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#3a4a3a", pants: "#3a4a3a", hardhat: "#d8b46a", neckTowel: "#f4f1ea", moustache: "#3a2a20" },
  ibuDasterMerah: { tunic: "#c0392b", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#c0392b", floral: "#f4f1ea", bun: true, glasses: true },
  asepHoodieUngu: { tunic: "#6a3fb5", skin: "#d9a07a", hair: "#2a1a10", arms: "#6a3fb5", legs: "#2b2f3a", pants: "#2b2f3a", hoodie: "#5a2f9b" },
  ibuDasterHijau: { tunic: "#2f8a5a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#2f8a5a", floral: "#f2c94c", bun: true, glasses: true },
  darmanPiyamaGaris: { tunic: "#8aa8d8", skin: "#dca27a", hair: "#4e4844", arms: "#8aa8d8", legs: "#8aa8d8", pants: "#8aa8d8", stripes: "#f4f1ea", glasses: true, moustache: "#3a2a20" },
  ibuBareface: { tunic: "#a8d8ea", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#a8d8ea", floral: "#ffffff", glasses: true, bun: true, browsBold: "#1a0f0a" },
  ibuBarefaceNB: { tunic: "#a8d8ea", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#a8d8ea", floral: "#ffffff", glasses: true, bun: true, nobrow: true },
  asepKreator: { tunic: "#1a1d22", skin: "#d9a07a", hair: "#2a1a10", arms: "#1a1d22", legs: "#6a5a48", pants: "#6a5a48", cap: "#ffd84a", stripes: "#ffd84a" },
  darmanKokoHijau: { tunic: "#3a7a5a", skin: "#dca27a", hair: "#4e4844", arms: "#3a7a5a", legs: "#dca27a", koko: true, peci: true, sarung: "#8a5a32", plaid: "#5a3a1a", moustache: "#3a2a20" },
  darmanBareHead: { tunic: "#3a7a5a", skin: "#dca27a", hair: "#e8b48a", arms: "#3a7a5a", legs: "#dca27a", koko: true, sarung: "#8a5a32", plaid: "#5a3a1a", moustache: "#3a2a20" },
  asepGajian: { tunic: "#9ad0f0", skin: "#d9a07a", hair: "#1a120c", arms: "#9ad0f0", legs: "#3a3a40", pants: "#3a3a40", tie: "#2a4a8a", slick: true },
  ibuTagih: { tunic: "#f2c94c", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#f2c94c", floral: "#e0577f", bun: true, glasses: true },
  ucupOranye: { tunic: "#ff8a3c", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#3a4a6a", pants: "#3a4a6a", cap: "#2a4a8a" },
  darmanPoloMerah: { tunic: "#c0392b", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#3a3a40", pants: "#3a3a40", moustache: "#3a2a20", glasses: true },
  tukangParkir: { tunic: "#2a4a8a", skin: "#c99067", hair: "#1a120c", arms: "#2a4a8a", legs: "#2b2f3a", pants: "#2b2f3a", vest: "#ff7a1a", whistle: true, cap: "#1a1d22", moustache: "#1a120c" },
  ibuJoget: { tunic: "#efe6d2", skin: "#f0c49c", hair: "#2b211c", arms: "#efe6d2", legs: "#6f8fb5", pants: "#6f8fb5", bun: true, glasses: true },
  nengJoget: { tunic: "#26232b", skin: "#f2c6a0", hair: "#2a1a14", arms: "#f2c6a0", legs: "#f4f1ea", pants: "#f4f1ea", bun: true, headband: "#ff8ac0" },
  asepHost: { tunic: "#6a3fb5", skin: "#d9a07a", hair: "#2a1a10", arms: "#6a3fb5", legs: "#2a2440", pants: "#2a2440", tie: "#e8344a", peci: true },
  asepGamer: { tunic: "#1a1d22", skin: "#d9a07a", hair: "#2a1a10", arms: "#1a1d22", legs: "#2b3a5a", pants: "#2b3a5a", neon: "#39ff6a", headset: "#2b2f3a" },
  darmanSarung: { tunic: "#f4f1ea", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#dca27a", sarung: "#7a4a2a", plaid: "#4a2a18", peci: true, moustache: "#3a2a20" },
  ibuRoll: { tunic: "#f08a2a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#f08a2a", bun: true, glasses: true, floral: "#fff3e0", rollers: "#ff8ac0" },
  asepKupluk: { tunic: "#8a8f98", skin: "#d9a07a", hair: "#2a1a10", arms: "#8a8f98", legs: "#2b3a5a", pants: "#2b3a5a", sash: "#2f6a8a", beanie: "#d8322f" },
  nengBomber: { tunic: "#ff8ac0", skin: "#f2c6a0", hair: "#2a1a14", arms: "#ff8ac0", legs: "#2b2f3a", pants: "#2b2f3a", bun: true, zipJacket: true, scarf: "#ffffff" },
  darmanPiyama: { tunic: "#eaf2ff", skin: "#dca27a", hair: "#4e4844", arms: "#eaf2ff", legs: "#c8d8f0", pants: "#c8d8f0", stripes: "#3a6fd0", moustache: "#3a2a20", bedhead: true },
  ibuMukena: { tunic: "#ffffff", skin: "#f0c49c", hair: "#2b211c", arms: "#ffffff", dress: "#ffffff", glasses: true, mukena: "#ffffff" },
  asepKlimis: { tunic: "#2a4f8a", skin: "#d9a07a", hair: "#1a120c", arms: "#2a4f8a", legs: "#2b2f3a", pants: "#2b2f3a", batik: "#e2b04a", slick: true },
  ucupRonda: { tunic: "#2f8a4a", skin: "#d9a07a", hair: "#3a2418", arms: "#2f8a4a", legs: "#5a4a3a", pants: "#5a4a3a", plaid: "#1f5a2e", sash: "#7a4a2a", bedhead: true },
  nengDress: { tunic: "#f2c14e", skin: "#f2c6a0", hair: "#2a1a14", arms: "#f2c6a0", dress: "#f2c14e", bun: true, headband: "#ffffff", earbuds: true },
  darmanHansip: { tunic: "#4a6a3a", skin: "#dca27a", hair: "#4e4844", arms: "#4a6a3a", legs: "#3a4a2a", pants: "#3a4a2a", peci: true, moustache: "#3a2a20", zipJacket: true },
  asepKoko: { tunic: "#bfe3b0", skin: "#d9a07a", hair: "#2a1a10", arms: "#bfe3b0", legs: "#d9a07a", sarung: "#7a4a2a", plaid: "#4a2a18", peci: true, koko: true },
  darmanPanitia: { tunic: "#f4f1ea", skin: "#dca27a", hair: "#4e4844", arms: "#f4f1ea", legs: "#2b2f3a", pants: "#2b2f3a", vest: "#f08a2a", peci: true, peciCol: "#f4f1ea", moustache: "#3a2a20" },
  ibuCelemek: { tunic: "#3a6fd0", skin: "#f0c49c", hair: "#2b211c", arms: "#3a6fd0", dress: "#3a6fd0", glasses: true, mukena: "#e8d8b0", bib: "#fff3e0" },
  asepKaosCula: { tunic: "#8a8f98", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#2b4a8a", pants: "#2b4a8a", horn: "#f4f1ea" },
  darmanKoran: { tunic: "#f4f1ea", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#dca27a", sarung: "#2f6a4a", plaid: "#1f4a32", glasses: true, moustache: "#3a2a20" },
  ibuHanduk: { tunic: "#3ab0a8", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#3ab0a8", glasses: true, turban: "#ffffff" },
  juragan: { tunic: "#f4f1ea", skin: "#e8b48a", hair: "#2a1d18", arms: "#f4f1ea", legs: "#2b2f3a", pants: "#2b2f3a", vest: "#f08a2a", hardhat: "#ffd84a", chain: "#f2c94c" },
  asepOpenWorld: { tunic: "#d8453b", skin: "#d9a07a", hair: "#2a1a10", arms: "#d8453b", legs: "#d9a07a", pants: "#e8d8b0", floral: "#fff3e0", glassesUp: true },
  darmanPolo: { tunic: "#f2c14e", skin: "#dca27a", hair: "#4e4844", arms: "#f2c14e", legs: "#5a5048", pants: "#5a5048", moustache: "#3a2a20", koko: true, cap: "#3a6a3a" },
  ibuSapu: { tunic: "#6a3fb5", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#6a3fb5", bun: true, glasses: true, floral: "#f2c94c" },
  asepTerbang: { tunic: "#4a7a3a", skin: "#d9a07a", hair: "#2a1a10", arms: "#4a7a3a", legs: "#2b3a5a", pants: "#2b3a5a", zipJacket: true, scarf: "#5ab0ff" },
  ibuMudik: { tunic: "#c0392b", skin: "#f0c49c", hair: "#2b211c", arms: "#c0392b", dress: "#c0392b", glasses: true, mukena: "#f2c94c", floral: "#ffe0a0" },
  darmanMudik: { tunic: "#2a5a8a", skin: "#dca27a", hair: "#4e4844", arms: "#2a5a8a", legs: "#2b2f3a", pants: "#2b2f3a", batik: "#e2b04a", moustache: "#3a2a20", glassesUp: true },
  pramugari: { tunic: "#1d3a6a", skin: "#f2c6a0", hair: "#2a1a14", arms: "#1d3a6a", dress: "#1d3a6a", bun: true, scarf: "#d8322f" },
  pilot: { tunic: "#f4f1ea", skin: "#e0aa82", hair: "#2a1d18", arms: "#f4f1ea", legs: "#22304a", pants: "#22304a", tie: "#22304a", cap: "#22304a" },
  ibuSinetron: { tunic: "#4a2a6a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#4a2a6a", bun: true, glasses: true, batik: "#d8a84a" },
  asepKaosMi: { tunic: "#f2c14e", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#d9a07a", pants: "#3a5a8a" },
  darmanSarungBiru: { tunic: "#dfe6ee", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#dca27a", sarung: "#2a5a8a", plaid: "#1a3a6a", peci: true, moustache: "#3a2a20" },
  asepWapres: { tunic: "#1a1d22", skin: "#d9a07a", hair: "#2a1a10", arms: "#1a1d22", legs: "#1a1d22", pants: "#1a1d22", tie: "#d8322f", peci: true, sash: "#d8322f" },
  asepPiyama: { tunic: "#9ad0f0", skin: "#d9a07a", hair: "#2a1a10", arms: "#9ad0f0", legs: "#9ad0f0", pants: "#9ad0f0", stripes: "#3a6fd0", bedhead: true },
  ibuPresiden: { tunic: "#1f5a3a", skin: "#f0c49c", hair: "#2b211c", arms: "#1f5a3a", dress: "#1f5a3a", bun: true, glasses: true, kebaya: "#e2c27a", sash: "#f4f1ea" },
  darmanAjudan: { tunic: "#f4f1ea", skin: "#dca27a", hair: "#4e4844", arms: "#f4f1ea", legs: "#2b2f3a", pants: "#2b2f3a", moustache: "#3a2a20", cap: "#2b2f3a", sash: "#e2b04a" },
  asepTim: { tunic: "#2f8a4a", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#2b3a5a", pants: "#2b3a5a", headband: "#d8322f" },
  ibuTim: { tunic: "#2f8a4a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#2f8a4a", bun: true, glasses: true, kebaya: "#f2c94c" },
  darmanTim: { tunic: "#2f8a4a", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#2b2f3a", pants: "#2b2f3a", moustache: "#3a2a20", glasses: true },
  ujangTim: { tunic: "#f08a2a", skin: "#c99067", hair: "#1e1714", arms: "#c99067", legs: "#3a3f52", pants: "#3a3f52", moustache: "#2a1d18", neckTowel: "#ffffff" },
  ucupTim: { tunic: "#f08a2a", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#5a4a3a", pants: "#5a4a3a", bedhead: true },
  hostKuis: { tunic: "#f2c14e", skin: "#e8b48a", hair: "#1a120c", arms: "#f2c14e", legs: "#22304a", pants: "#22304a", tie: "#d8322f", slick: true },
  asepSenja: { tunic: "#7a7f88", skin: "#d9a07a", hair: "#2a1a10", arms: "#7a7f88", legs: "#2b2f3a", pants: "#2b2f3a", plaid: "#4a4f58", beanie: "#7a4a2a" },
  ibuKuning: { tunic: "#f2c94c", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#f2c94c", bun: true, glasses: true, neckTowel: "#ffffff" },
  darmanKaosAbu: { tunic: "#9aa0a8", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#3a4a6a", pants: "#3a4a6a", moustache: "#3a2a20", glasses: true },
  asepTesCPNS: { tunic: "#f8f8f4", skin: "#d9a07a", hair: "#1a120c", arms: "#f8f8f4", legs: "#1a1d22", pants: "#1a1d22", slick: true },
  ibuMint: { tunic: "#9ad8c0", skin: "#f0c49c", hair: "#2b211c", arms: "#9ad8c0", dress: "#9ad8c0", glasses: true, mukena: "#3a8a6a" },
  darmanKrem: { tunic: "#c8b89a", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#2b2f3a", pants: "#2b2f3a", moustache: "#3a2a20", glasses: true },
  asepJersey: { tunic: "#2f8a4a", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#f4f1ea", pants: "#f4f1ea", stripes: "#f4f1ea", scarf: "#8a5a3a", bedhead: true },
  darmanJersey: { tunic: "#c0392b", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#2b2f3a", pants: "#2b2f3a", moustache: "#3a2a20", scarf: "#f2c94c" },
  ibuRolUngu: { tunic: "#c8a0e8", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#c8a0e8", bun: true, glasses: true, rollers: "#ff8ac0" },
  asepParka: { tunic: "#5a6a3a", skin: "#d9a07a", hair: "#2a1a10", arms: "#5a6a3a", legs: "#2b2f3a", pants: "#2b2f3a", zipJacket: true, scarf: "#6a3fb5" },
  ucupHoodie: { tunic: "#f2c94c", skin: "#d9a07a", hair: "#3a2418", arms: "#f2c94c", legs: "#3a4a6a", pants: "#3a4a6a", hoodie: "#e2b03a" },
  asepRocker: { tunic: "#1a1d22", skin: "#d9a07a", hair: "#2a1a10", arms: "#1a1d22", legs: "#2b2f3a", pants: "#2b2f3a", zipJacket: true, headband: "#d8322f", shades: true },
  darmanHujan: { tunic: "#e8e0c8", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#dca27a", sarung: "#3a5a8a", plaid: "#2a3a5a", peci: true, moustache: "#3a2a20" },
  ibuEmber: { tunic: "#3aa86a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#3aa86a", bun: true, glasses: true, kebaya: "#f4f1ea" },
  asepKolor: { tunic: "#f2c14e", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#d9a07a", pants: "#d8322f", cap: "#2a4a8a" },
  darmanKalkulator: { tunic: "#4a7a5a", skin: "#dca27a", hair: "#4e4844", arms: "#4a7a5a", legs: "#2b2f3a", pants: "#2b2f3a", plaid: "#2f5a3e", glasses: true, moustache: "#3a2a20" },
  ibuArisan: { tunic: "#d8a830", skin: "#f0c49c", hair: "#2b211c", arms: "#d8a830", dress: "#d8a830", bun: true, glasses: true, sash: "#7a4a2a" },
  nengOverall: { tunic: "#f4f1ea", skin: "#f2c6a0", hair: "#2a1a14", arms: "#f2c6a0", legs: "#3a6fd0", pants: "#3a6fd0", bib: "#3a6fd0", bun: true, headband: "#ff8ac0" },
  asepTieDye: { tunic: "#9a5ac8", skin: "#d9a07a", hair: "#2a1a10", arms: "#9a5ac8", legs: "#8a8f98", pants: "#8a8f98", floral: "#ff9a3c" },
  ibuBungaCoklat: { tunic: "#8a5a3a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#8a5a3a", floral: "#f2c94c", bun: true, glasses: true },
  darmanGaris: { tunic: "#f4f1ea", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#dca27a", stripes: "#3a6fd0", sarung: "#8a8f98", plaid: "#5a5f68", moustache: "#3a2a20" },
  ucupMerah: { tunic: "#d8322f", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#3a4a6a", pants: "#3a4a6a", bedhead: true },
  asepRompi: { tunic: "#8a5a32", skin: "#d9a07a", hair: "#2a1a10", arms: "#f4f1ea", legs: "#6a5a48", pants: "#6a5a48", koko: true },
  jali: { tunic: "#3a6fd0", skin: "#c99067", hair: "#1a120c", arms: "#3a6fd0", legs: "#2b2f3a", pants: "#2b2f3a", zipJacket: true, bedhead: true, chain: "#c9cfd6" },
  ucupHijau: { tunic: "#2f8a4a", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#3a4a6a", pants: "#3a4a6a", bedhead: true },
  ibuJoget: { tunic: "#ff4fa0", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#ff4fa0", floral: "#ffe14a", bun: true, glasses: true, headband: "#3ad0c0" },
  darmanOblong: { tunic: "#f4f1ea", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#dca27a", sarung: "#2a6a5a", plaid: "#1a4a3a", moustache: "#3a2a20" },
  asepTraining: { tunic: "#8a8f98", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#2a4a8a", pants: "#2a4a8a", stripes: "#f4f1ea", bedhead: true },
  asepKondangan: { tunic: "#f08a2a", skin: "#d9a07a", hair: "#2a1a10", arms: "#f08a2a", legs: "#1a1d22", pants: "#1a1d22", batik: "#8a3a1a", peci: true },
  darmanPenghulu: { tunic: "#1a1d22", skin: "#dca27a", hair: "#4e4844", arms: "#1a1d22", legs: "#1a1d22", pants: "#1a1d22", peci: true, tie: "#f4f1ea", moustache: "#3a2a20", glasses: true },
  ucupPengantin: { tunic: "#f4f1ea", skin: "#d9a07a", hair: "#3a2418", arms: "#f4f1ea", legs: "#f4f1ea", pants: "#f4f1ea", peci: true, peciCol: "#f4f1ea", gold: true, sash: "#e2b04a" },
  asepFlanelHijau: { tunic: "#2f7a4a", skin: "#d9a07a", hair: "#1a120c", arms: "#2f7a4a", legs: "#2b3a5a", pants: "#2b3a5a", plaid: "#16402a", slick: true },
  ibuDasterNavy: { tunic: "#2a3f7a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#2a3f7a", floral: "#ffb0d0", bun: true, glasses: true },
  darmanBatikMerah: { tunic: "#8a2a22", skin: "#dca27a", hair: "#4e4844", arms: "#8a2a22", legs: "#2b2f3a", pants: "#2b2f3a", batik: "#f2c14e", moustache: "#3a2a20" },
  rinaKue: { tunic: "#ffb8c8", skin: "#f2c6a0", hair: "#2a1a14", arms: "#f2c6a0", dress: "#ffb8c8", bun: true, bib: "#fff8ee", headband: "#ff7aa8" },
  asepIntel: { tunic: "#5a6a3a", skin: "#d9a07a", hair: "#1a120c", arms: "#5a6a3a", legs: "#3a3f2a", pants: "#3a3f2a", vest: "#3a4a2a", hardhat: "#4a6a34", leaves: true, earbuds: true },
  ucupRapi: { tunic: "#cfe8ff", skin: "#d9a07a", hair: "#3a2418", arms: "#cfe8ff", legs: "#2b2f3a", pants: "#2b2f3a", tie: "#d8322f", slick: true, earbuds: true },
  rinaLilac: { tunic: "#c8a0f0", skin: "#f2c6a0", hair: "#2a1a14", arms: "#f2c6a0", dress: "#c8a0f0", bun: true, headband: "#ffffff", floral: "#fff3fa" },
  ibuHandukLimau: { tunic: "#9acd4a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#9acd4a", floral: "#ffffff", glasses: true, turban: "#ffd0e0" },
  asepPiyamaNavy: { tunic: "#2a3a6a", skin: "#d9a07a", hair: "#2a1a10", arms: "#2a3a6a", legs: "#2a3a6a", pants: "#2a3a6a", stripes: "#f2c14e", beanie: "#f2c14e" },
  ibuPromo: { tunic: "#ff7a3a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#ff7a3a", floral: "#fff3a0", bun: true, glasses: true, rollers: "#3ad0c0" },
  ucupKurir: { tunic: "#d8322f", skin: "#d9a07a", hair: "#3a2418", arms: "#d8322f", legs: "#2b2f3a", pants: "#2b2f3a", cap: "#1a1d22", zipJacket: true, sash: "#1a1d22" },
  darmanKaosKuning: { tunic: "#f2c14e", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#dca27a", sarung: "#6a2a4a", plaid: "#4a1a32", peci: true, moustache: "#3a2a20", glasses: true },
  asepGeek: { tunic: "#3a6fd0", skin: "#d9a07a", hair: "#1a120c", arms: "#3a6fd0", legs: "#2b2f3a", pants: "#2b2f3a", plaid: "#1f3f8a", glasses: true, earbuds: true },
  ibuDasterBata: { tunic: "#b8472e", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#b8472e", floral: "#ffe0a0", bun: true, glasses: true, headband: "#ffd84a" },
  asepDasiKupu: { tunic: "#f4f1ea", skin: "#d9a07a", hair: "#1a120c", arms: "#f4f1ea", legs: "#1a1d22", pants: "#1a1d22", bowtie: "#d8322f", slick: true },
  ucupRajut: { tunic: "#f4f1ea", skin: "#d9a07a", hair: "#3a2418", arms: "#f4f1ea", legs: "#4a3a2a", pants: "#4a3a2a", vest: "#8a5a32", glasses: true },
  rinaMint: { tunic: "#9ad8c0", skin: "#f2c6a0", hair: "#2a1a14", arms: "#f2c6a0", dress: "#9ad8c0", bun: true, headband: "#ff8ac0", floral: "#ffffff" },
  asepPantai: { tunic: "#2bb5a8", skin: "#d9a07a", hair: "#1a120c", arms: "#d9a07a", legs: "#e8d8b0", pants: "#e8d8b0", floral: "#ffe08a", glassesUp: true },
  ucupGaris: { tunic: "#f4f1ea", skin: "#d9a07a", hair: "#3a2418", arms: "#f4f1ea", legs: "#3a3f52", pants: "#3a3f52", stripes: "#3a6ab5", glasses: true },
  nonaAmbon: { tunic: "#fbf7ee", skin: "#c08a62", hair: "#1a120c", arms: "#fbf7ee", dress: "#2a6ab0", longHair: true, earrings: true, flowerClip: "#ff6a8a" },
  asepRebahan: { tunic: "#9aa0a8", skin: "#d9a07a", hair: "#1a120c", arms: "#d9a07a", legs: "#2a3a5a", pants: "#2a3a5a", bedhead: true },
  darmanSinglet: { tunic: "#f4f1ea", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#dca27a", sarung: "#2a4a8a", plaid: "#1a2a5a", moustache: "#3a2a20", glassesUp: true, neckTowel: "#f2c14e" },
  ibuDapurHijau: { tunic: "#4aa86a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#4aa86a", bun: true, glasses: true, apron: "#f4e8c8" },
  asepBeberes: { tunic: "#f2c84a", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#d9a07a", sarung: "#7a3a8a", plaid: "#4a1a5a", headband: "#3a8fd5", sweat: true },
  darmanPolo: { tunic: "#e8d8b0", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#4a3a2e", pants: "#4a3a2e", moustache: "#3a2a20", glassesUp: true },
  ibuDasterRol: { tunic: "#e86a8a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#e86a8a", floral: "#fff0c0", bun: true, glasses: true, rollers: "#5ac8f0" },
  ibuKebayaTosca: { tunic: "#2ab0a0", skin: "#f0c49c", hair: "#2b211c", arms: "#2ab0a0", dress: "#6a2a2a", kebaya: "#2ab0a0", bun: true, glasses: true, earrings: true, flowerClip: "#f2c14e" },
  asepPiyama: { tunic: "#3a5ab0", skin: "#d9a07a", hair: "#3a2418", arms: "#3a5ab0", legs: "#3a5ab0", pants: "#3a5ab0", floral: "#ffe08a", bedhead: true },
  darmanSarungIjo: { tunic: "#efe4cc", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#dca27a", sarung: "#2f7a4a", plaid: "#1a4a2a", peci: true, moustache: "#3a2a20" },
  ibuHandukKepala: { tunic: "#7a3a9a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#7a3a9a", batik: "#e8c25a", glasses: true, turban: "#f6e6ee" },
  asepKaosTidur: { tunic: "#e8c84a", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#d9a07a", pants: "#c83a3a", bedhead: true },
  ibuDasterSubuh: { tunic: "#8a5a3a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#8a5a3a", floral: "#ff9a3a", bun: true, glasses: true, rollers: "#ff8ac0" },
  asepKokoIslami: { tunic: "#2f6fc0", skin: "#d9a07a", hair: "#2a1a10", arms: "#2f6fc0", legs: "#d9a07a", sarung: "#3a4a5a", plaid: "#22303e", peci: true, peciStyle: "tinggi", peciTall: 1.4, hairStyle: "belahTengah", koko: "#1f4f90", islamic: "#cfe2ff" },
  darmanKokoKrem: { tunic: "#efe3c8", skin: "#dca27a", hair: "#4e4844", arms: "#efe3c8", legs: "#dca27a", sarung: "#6a4a2e", plaid: "#3a2818", peci: true, peciSize: 1.2, koko: "#b08a5a", moustache: "#3a2a20", sash: "#2f6a4a" },
  ibuDasterHijauJumat: { tunic: "#4a9a6a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#4a9a6a", bun: true, glasses: true, floral: "#ffe08a" },
  asepPiyamaHijau: { tunic: "#4f9a5a", skin: "#d9a07a", hair: "#2a1a10", arms: "#4f9a5a", legs: "#3f8a4a", pants: "#3f8a4a", stripes: "#dff2c8", hairStyle: "poniSamping" },
  darmanSingletMerah: { tunic: "#f6f3ec", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#dca27a", sarung: "#9a3a2a", plaid: "#5a1e16", moustache: "#3a2a20", neckTowel: "#ffd84a" },
  ibuDasterMasker: { tunic: "#3a5aa0", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#3a5aa0", floral: "#ffc0d8", bun: true, faceMask: "#b8dc9a" },
  asepKurtaRompi: { tunic: "#f6f3ec", skin: "#d9a07a", hair: "#2a1a10", arms: "#f6f3ec", legs: "#f6f3ec", pants: "#f6f3ec", hairStyle: "belahTengah", koko: "#e2b04a", barberVest: "#e8a62a", scarf: "#d8323a" },
  asepKaosOOTD: { tunic: "#1d1d22", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#d9a07a", sarung: "#3a8a4a", plaid: "#f2c232", hairStyle: "jambul", shadesUp: true, sandalL: "#2b2b30", sandalR: "#2b2b30" },
  asepOOTDJubah: { tunic: "#1d1d22", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#c8b48a", pants: "#c8b48a", hairStyle: "jambul", shadesUp: true, cape: "#3a8a4a", capePlaid: "#f2c232", sandalL: "#2b2b30", sandalR: "#2b2b30" },
  asepOOTDTurban: { tunic: "#1d1d22", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#c8b48a", pants: "#c8b48a", turban: "#3a8a4a", sandalL: "#2b2b30", sandalR: "#2b2b30" },
  asepOOTDRansel: { tunic: "#1d1d22", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#c8b48a", pants: "#c8b48a", hairStyle: "jambul", shadesUp: true, ransel: "#3a8a4a", capePlaid: "#f2c232", sandalL: "#2b2b30", sandalR: "#2b2b30" },
  asepOOTD: { tunic: "#1d1d22", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#c8b48a", pants: "#c8b48a", hairStyle: "jambul", shadesUp: true, sandalL: "#2b2b30", sandalR: "#2b2b30" },
  ibuDasterParis: { tunic: "#7a4aa8", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#7a4aa8", floral: "#ffffff", glasses: true, turban: "#ff9ac0", sandalL: "#d8322f", sandalR: "#2f6ad8" },
  ibuDasterParisPolos: { tunic: "#7a4aa8", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#7a4aa8", floral: "#ffffff", glasses: true, bun: true },
  darmanGordenBunga: { tunic: "#f6f3ec", skin: "#dca27a", hair: "#4e4844", arms: "#f6f3ec", legs: "#dca27a", sarung: "#e8e4c8", sarungFloral: "#e86a8a", koko: "#d8d2c0", peci: true, moustache: "#3a2a20" },
  asepMagang: { tunic: "#a8dcc8", skin: "#d9a07a", hair: "#1a120c", arms: "#a8dcc8", legs: "#22304a", pants: "#22304a", tie: "#f2c232", slick: true, idCard: "#d8322f" },
  bosMilenial: { tunic: "#f8f8f4", skin: "#e0aa82", hair: "#2a1d18", arms: "#5a5f6a", legs: "#3a3a40", pants: "#3a3a40", puffer: "#5a5f6a", glasses: true, hairStyle: "belahTengah", moustache: "#2a1d18", idCard: "#2f6ab8" },
  asepCommuter: { tunic: "#3a6ab8", skin: "#d9a07a", hair: "#1a120c", arms: "#3a6ab8", legs: "#3a3f52", pants: "#3a3f52", zipJacket: true, ransel: "#ff8a2a", earbuds: true, bedhead: true },
  ucupBatikPagi: { tunic: "#2f5a6a", skin: "#d9a07a", hair: "#3a2418", arms: "#2f5a6a", legs: "#1d1d22", pants: "#1d1d22", batik: "#e8d8a8", slick: true },
  asepGymPemula: { tunic: "#ffd23a", skin: "#d9a07a", hair: "#1a120c", arms: "#d9a07a", legs: "#d9a07a", pants: "#2a2c3a", headband: "#3a8fd5", sweat: true, neckTowel: "#f4f1ea" },
  coachOtot: { tunic: "#d8322f", skin: "#b97a50", hair: "#1a120c", arms: "#b97a50", legs: "#22242a", pants: "#22242a", whistle: "#f2c232", hairStyle: "cepak" },
  asepVlogger: { tunic: "#ff7a2a", skin: "#d9a07a", hair: "#1a120c", arms: "#ff7a2a", legs: "#2a3a5a", pants: "#2a3a5a", zipJacket: true, shadesUp: true, hairStyle: "spiky" },
  asepBeliKerupuk: { tunic: "#f2c232", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#d9a07a", stripes: "#e8742c", sarung: "#7a3a8a", plaid: "#f29ac2", hairStyle: "poniSamping", sandalL: "#3aa86a", sandalR: "#e86aa6" },
  tehKasir: { tunic: "#d8322f", skin: "#e8b08a", hair: "#1e1714", arms: "#d8322f", dress: "#2a2c3a", apron: "#2f6ac8", idCard: "#f2c232", bun: true, earrings: true, flowerClip: "#ffd84a" },
  ibuDasterKerupuk: { tunic: "#2aa8a0", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#2aa8a0", floral: "#ffffff", bun: true, glasses: true, rollers: "#ffd84a" },
  asepKiper: { tunic: "#9be22a", skin: "#d9a07a", hair: "#1a120c", arms: "#9be22a", legs: "#d9a07a", pants: "#1d1d22", stripes: "#2a8a3a", hairStyle: "mohawk", headband: "#ff4aa0" },
  kaptenFutsal: { tunic: "#d8322f", skin: "#c99067", hair: "#1a120c", arms: "#c99067", legs: "#c99067", pants: "#f4f1ea", stripes: "#ffffff", hairStyle: "cepak", headband: "#f2c232" },
  asepBasahKuyup: { tunic: "#5ac8d8", skin: "#d9a07a", hair: "#1a120c", arms: "#d9a07a", legs: "#d9a07a", pants: "#e8742c", hairStyle: "keriting", wet: true, sandalL: "#2f6ac8", sandalR: "#2f6ac8" },
  darmanTukangLakban: { tunic: "#e8dcc0", skin: "#dca27a", hair: "#4e4844", arms: "#e8dcc0", legs: "#5a4a3a", pants: "#5a4a3a", vest: "#2f4a8a", hardhat: "#ffd84a", moustache: "#3a2a20", glasses: true },
  asepNgapelDorong: { tunic: "#f49ab8", skin: "#d9a07a", hair: "#1a120c", arms: "#f49ab8", legs: "#3a5a8a", pants: "#3a5a8a", hairStyle: "belahTengah", sweat: true, sandalL: "#2b2b30", sandalR: "#2b2b30" },
  kangOli: { tunic: "#3a4e6e", skin: "#c48a5e", hair: "#1e1714", arms: "#3a4e6e", legs: "#3a4e6e", pants: "#3a4e6e", hairStyle: "cepak", glassesUp: true, moustache: "#1e1714", neckTowel: "#d8322f" },
  asepInterview: { tunic: "#f6f6f2", skin: "#d9a07a", hair: "#1a120c", arms: "#f6f6f2", legs: "#2a2c34", pants: "#2a2c34", tie: "#2f5aa8", slick: true, sandalL: "#1d1d22", sandalR: "#1d1d22" },
  bangOjol: { tunic: "#6a3fa0", skin: "#c08a62", hair: "#1e1714", arms: "#6a3fa0", legs: "#3a3a40", pants: "#3a3a40", zipJacket: true, motoHelm: "#2a2c34", moustache: "#1e1714", neckTowel: "#f2c232" },
  asepAnakKos: { tunic: "#f2c232", skin: "#d9a07a", hair: "#1a120c", arms: "#d9a07a", legs: "#d9a07a", pants: "#3a5a8a", hairStyle: "poniSamping", sandalL: "#3a8fd5", sandalR: "#3a8fd5" },
  bangTogar: { tunic: "#2a2c34", skin: "#b97a50", hair: "#1a120c", arms: "#b97a50", legs: "#b97a50", sarung: "#8a2a2a", plaid: "#4a1010", stout: true, hairStyle: "keriting", moustache: "#1a120c" },
  ucupPindahan: { tunic: "#3a8a5a", skin: "#d9a07a", hair: "#3a2418", arms: "#3a8a5a", legs: "#2f4a6a", pants: "#2f4a6a", plaid: "#1e5a3a", ransel: "#e8742c", bedhead: true },
  ucupKaosOranye: { tunic: "#f2a03a", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#2f4a6a", pants: "#2f4a6a", bedhead: true },
  strikerLawan: { tunic: "#2f6ac8", skin: "#e0aa82", hair: "#2a1d18", arms: "#e0aa82", legs: "#e0aa82", pants: "#22242a", stripes: "#f2c232", hairStyle: "spiky" },
  mangWahana: { tunic: "#3a8a5a", skin: "#b97a50", hair: "#2a1d18", arms: "#b97a50", legs: "#3a3f52", pants: "#3a3f52", cap: "#d8322f", moustache: "#2a1d18", neckTowel: "#f2c232" },
  bocahAntre1: { tunic: "#e86aa6", skin: "#e0aa82", hair: "#2a1d18", arms: "#e0aa82", legs: "#3a5a8a", pants: "#3a5a8a", stripes: "#ffffff", bedhead: true },
  bocahAntre2: { tunic: "#4a9ad8", skin: "#c99067", hair: "#1e1714", arms: "#c99067", legs: "#2a2c3a", pants: "#2a2c3a", bedhead: true },
  bocahAntre3: { tunic: "#f2c232", skin: "#d9a07a", hair: "#2a1d18", arms: "#f2c232", legs: "#d8322f", pants: "#d8322f", stripes: "#d8322f" },
  ibuSelendangBollywood: { tunic: "#f08a2a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#f08a2a", floral: "#ffd84a", bun: true, glasses: true, sash: "#c8203a", flowerClip: "#ffd84a" },
  darmanHandukCucian: { tunic: "#f6f3ec", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#dca27a", sarung: "#3a6a4a", plaid: "#1e4430", moustache: "#3a2a20", turban: "#f4f1ea" },
  asepRaglanCukur: { tunic: "#f2c232", skin: "#d9a07a", hair: "#2a1a10", arms: "#2b2b30", legs: "#d9a07a", pants: "#2b2b30", hairStyle: "jambul", barberCape: "#3a6ab8", capeStripe: "#e8eef8" },
  ujangTukangCukur: { tunic: "#f4f1ea", skin: "#c99067", hair: "#1e1714", arms: "#f4f1ea", legs: "#3a3f52", pants: "#3a3f52", moustache: "#2a1d18", barberVest: "#2b2b34", neckTowel: "#d84a4a" },
  darmanPoloCepak: { tunic: "#8a5a32", skin: "#dca27a", hair: "#4e4844", arms: "#dca27a", legs: "#3a3a40", pants: "#3a3a40", moustache: "#3a2a20", glasses: true, hairStyle: "cepak" },
  ibuDasterBatikMalam: { tunic: "#2a4a8a", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#2a4a8a", batik: "#e2b04a", bun: true, glasses: true, flowerClip: "#ff8ac0" },
  asepRaglanBasah: { tunic: "#f2c232", skin: "#d9a07a", hair: "#2a1a10", arms: "#2b2b30", legs: "#d9a07a", pants: "#2b2b30", hairStyle: "cepak", wet: true },
  asepKaosOblongAbu: { tunic: "#9aa2ac", skin: "#d9a07a", hair: "#2a1a10", arms: "#d9a07a", legs: "#d9a07a", pants: "#3a5aa0", hairStyle: "jambul" },
  ibuDasterArisan: { tunic: "#7a4aa8", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#7a4aa8", floral: "#ffffff", bun: true, glasses: true, flowerClip: "#ffd84a" },
  darmanKemejaPagi: { tunic: "#e8dcc0", skin: "#dca27a", hair: "#4e4844", arms: "#e8dcc0", legs: "#5a4a3a", pants: "#5a4a3a", stripes: "#c8a878", peci: true, moustache: "#3a2a20", glasses: true },
  kunti: { tunic: "#f4f2ee", skin: "#e6e2ea", hair: "#0e0a10", arms: "#f4f2ee", dress: "#f4f2ee", longHair: true },
  tuyul: { tunic: "#c9946a", skin: "#c9946a", hair: "#c9946a", arms: "#c9946a", legs: "#c9946a", pants: "#f4f2ee" },
  rinaPengantin: { tunic: "#fbf7ee", skin: "#f2c6a0", hair: "#2a1a14", arms: "#fbf7ee", dress: "#fbf7ee", bun: true, crown: true, kebaya: "#f2dcae" },
  ibuKondangan: { tunic: "#6a3fb5", skin: "#f0c49c", hair: "#2b211c", arms: "#6a3fb5", dress: "#6a3fb5", bun: true, glasses: true, kebaya: "#d8c0f0" },
  asepMinggu: { tunic: "#f8f8f4", skin: "#d9a07a", hair: "#2a1a10", arms: "#f8f8f4", legs: "#d9a07a", pants: "#2a4a8a", cap: "#d8a830", tie: "#d8322f" },
  darmanKokoMinggu: { tunic: "#e8dcc0", skin: "#dca27a", hair: "#4e4844", arms: "#e8dcc0", legs: "#3a3a40", pants: "#3a3a40", koko: true, peci: true, moustache: "#3a2a20" },
  darmanKokoMasker: { tunic: "#e8dcc0", skin: "#dca27a", hair: "#4e4844", arms: "#e8dcc0", legs: "#3a3a40", pants: "#3a3a40", koko: true, peci: true, moustache: "#3a2a20", masker: "#bfe3ff" },
  kusir: { tunic: "#6a4a2a", skin: "#c99067", hair: "#c8c4bb", arms: "#6a4a2a", legs: "#2b2f3a", pants: "#2b2f3a", stripes: "#3a2a18", peci: true, peciCol: "#5a3a1a", moustache: "#e8e0d0" },
  kusirMasker: { tunic: "#6a4a2a", skin: "#c99067", hair: "#c8c4bb", arms: "#6a4a2a", legs: "#2b2f3a", pants: "#2b2f3a", stripes: "#3a2a18", peci: true, peciCol: "#5a3a1a", moustache: "#e8e0d0", masker: "#bfe3ff" },
  asepNgapel: { tunic: "#1d3a6a", skin: "#d9a07a", hair: "#1a120c", arms: "#1d3a6a", legs: "#2b2f3a", pants: "#2b2f3a", batik: "#e2b04a", slick: true },
  ucupJomblo: { tunic: "#1a1d22", skin: "#d9a07a", hair: "#3a2418", arms: "#d9a07a", legs: "#3a4a6a", pants: "#3a4a6a", sash: "#7a4a2a", bedhead: true },
  ibuDaster: { tunic: "#3a8fd5", skin: "#f0c49c", hair: "#2b211c", arms: "#f0c49c", dress: "#3a8fd5", bun: true, glasses: true, kebaya: "#ffffff" },
  teman: { tunic: "#8fa8d8", skin: "#d9a07a", hair: "#3a2418", arms: "#8fa8d8", legs: "#8fa8d8", stripes: "#5f7bb5", bedhead: true },
};

/** galea: iron bowl, brass brow band, cheek guards, transverse red crest */
const galea = (p, H, cx, hc, light, thick, ow, old, u) => {
  const crest = old ? "#8d4b3f" : "#d2372f", bowl = old ? "#8f8a7e" : STEEL;
  // crest (behind the bowl top)
  const cy0 = hc - H.b * 0.98;
  const cr = ellPts(cx, cy0, 0.66 * 2 * H.a, 0.42 * 2 * H.b, 180, 360, 0, 40);
  cr.push([cx + 0.66 * 2 * H.a * 0.98, cy0 + 4 * u], [cx - 0.66 * 2 * H.a * 0.98, cy0 + 4 * u]);
  const crP = [...ellPts(cx, cy0 + 2 * u, 0.62 * 2 * H.a, 0.36 * 2 * H.b, 180, 360, 0, 40)];
  p.shadedFill(crP, crest, mul(crest, [0.7, 0.62, 0.7]), light, 0.62 * 2 * H.a, 0.3);
  p.clip(crP, () => { for (let i = -9; i <= 9; i++) p.stroke([[cx + i * 7.4 * u, cy0], [cx + i * 9.4 * u, cy0 - 0.62 * H.b * Math.cos(i / 11)]], 1.4 * u, mul(crest, [0.62, 0.55, 0.62])); });
  if (old) p.clip(crP, () => { for (let i = 0; i < 6; i++) p.ell(cx + (i - 3) * 22 * u, cy0 - 18 * u - (i % 2) * 10 * u, 9 * u, 5 * u, "#6f6a5e", 0); });
  p.inkRing(crP, ow * 0.85, thick);
  p.poly(rrect(cx - 10 * u, cy0 - 6 * u, cx + 10 * u, cy0 + 6 * u, 3 * u), BRASS, 2 * u);
  // bowl: upper head cap
  const bandY = hc - H.b * 0.42;
  const bp = ellPts(cx, bandY, H.a * 1.05, H.b * 0.66, 180, 360, 0, 48);
  p.shadedFill(bp, bowl, mul(bowl, [0.62, 0.64, 0.72]), light, H.a, 0.4);
  p.clip(bp, () => {
    p.stroke(ellPts(cx - 20 * u, bandY - 0.3 * H.b, 0.25 * H.a, 0.18 * H.b, 200, 300, 0, 16), 4 * u, "#ffffff55");
    if (old) for (let i = 0; i < 9; i++) p.ell(cx + Math.sin(i * 2.3) * 0.8 * H.a, bandY - (0.08 + 0.5 * ((i * 0.37) % 1)) * H.b, (3 + (i % 3) * 2) * u, (2 + (i % 2)) * u, "#8a4b22", 0);
  });
  p.inkRing(bp, ow * 0.9, thick);
  p.band([[cx - H.a * 1.04, bandY], [cx + H.a * 1.04, bandY]], old ? "#a88a4a" : BRASS, 7 * u, 1.8 * u, "round");
  for (const s of [-1, 1]) p.dot(cx + s * 0.55 * H.a, bandY, 2.2 * u, "#fff3c4");
};
const cheeks = (p, H, cx, hc, light, ow, old, u) => {
  const bowl = old ? "#8f8a7e" : STEEL;
  for (const s of [-1, 1]) {
    const x0 = cx + s * 0.78 * H.a, x1 = cx + s * 1.07 * H.a, y0 = hc - H.b * 0.42, y1 = hc + H.b * 0.48;
    const pts = [[x0, y0], [x1, y0], [x1 - s * 0.04 * H.a, y1 - 0.1 * H.b], [x0 + s * 0.06 * H.a, y1], [x0 - s * 0.05 * H.a, (y0 + y1) / 2]];
    p.shadedFill(pts, bowl, mul(bowl, [0.62, 0.64, 0.72]), light, 0.2 * H.a, 0.3);
    p.poly(pts, null, ow * 0.8);
    p.dot((x0 + x1) / 2, (y0 + y1) / 2 - 0.05 * H.b, 2.2 * u, BRASS);
  }
};
const cobweb = (p, cx, cy, r, u) => {
  const g = p.g; g.save(); g.globalAlpha = 0.8;
  for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.05 + 0.9 * i / 6); p.stroke([[cx, cy], [cx + Math.cos(a) * r, cy + Math.sin(a) * r]], 1.1 * u, "#f2f2f2"); }
  for (let k = 1; k <= 4; k++) { const rr = r * k / 4.3, pts = []; for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.05 + 0.9 * i / 6); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } p.stroke(pts, 1 * u, "#f2f2f2"); }
  g.restore();
};

/** front-facing Roman-era character. opts: expr, blink, look, facing, seed, L/R arm poses, tilt, headTilt, bob, nohelmet, light */
// 2.5D volume: far-side shade + warm rim light, clipped to the shape (opts.vol)
const volume = (p, pts, light, R, k = 1) => { const g = p.g, n = pts.length; let cx = 0, cy = 0; for (const [x, y] of pts) { cx += x / n; cy += y / n; }
  const lx = Math.cos(light), ly = Math.sin(light), [ax, ay] = p.P(cx + lx * R, cy + ly * R), [bx, by] = p.P(cx - lx * R * 1.05, cy - ly * R * 1.05);
  p.clip(pts, () => { const sh = g.createLinearGradient(ax, ay, bx, by); sh.addColorStop(0, "rgba(40,20,60,0)"); sh.addColorStop(0.45, "rgba(40,20,60,0)"); sh.addColorStop(1, `rgba(40,20,60,${0.48 * k})`);
    g.fillStyle = sh; g.fillRect(-2000, -2000, 5000, 5000);
    const hl = g.createRadialGradient(ax, ay, 0, ax, ay, R * 0.9); hl.addColorStop(0, `rgba(255,250,235,${0.22 * k})`); hl.addColorStop(1, "rgba(255,250,235,0)"); g.fillStyle = hl; g.fillRect(-2000, -2000, 5000, 5000);
    const rim = g.createLinearGradient(ax, ay, bx, by); rim.addColorStop(0, "rgba(255,236,200,0)"); rim.addColorStop(0.6, "rgba(255,236,200,0)"); rim.addColorStop(1, `rgba(255,236,200,${0.95 * k})`);
    p.path(pts, true); g.strokeStyle = rim; g.lineWidth = R * 0.22; g.stroke(); }); };
export const romanFront = (p, key, opts = {}) => {
  const O = typeof key === "string" ? OUTFITS[key] : key;
  const { expr = "neutral", blink = 0, look = 0, facing = 0, seed = 3, L = "hang", R = O.spear ? "spear" : "hang", tilt = 0, headTilt = 0,
    bob = 0, nohelmet = false, light = rad(-120), web = false, step = 0, walk = null, vol = 0 } = opts;
  const WD = facing || 1;
  const lid = lidOf(blink), skin = O.skin ?? SKIN;
  const H = headBlob(seed, 118, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const torsoL = O.stout ? 1.12 : 1.08, legsL = 1.38, sole = 975;
  const torsoBot = sole - legsL * HH - bob * HH, chin = torsoBot - torsoL * HH, hc = chin - H.b, hipY = torsoBot - 0.12 * HH;
  const thick = thickAngle(light), ow = 5 * u, cx = 300;
  const legCol = O.legs ?? mix(O.tunic, INK, 0.62), armCol = O.arms ?? mix(O.tunic, INK, 0.5);
  const helmet = !!O.helmet && !nohelmet, old = O.helmet === "old";
  p.rot = null; p.boil = opts.boil ? [opts.boil, opts.boilSeed || 0] : null; p.flatShade = (opts.flat ?? 1) ? true : false;
  // ---- cape behind everything ----
  if (O.cape) {
    const cp = [[cx - 0.48 * W, chin + 0.08 * HH], [cx + 0.48 * W, chin + 0.08 * HH], [cx + 0.62 * W, sole - 0.55 * HH], [cx + 0.2 * W, sole - 0.45 * HH], [cx - 0.2 * W, sole - 0.5 * HH], [cx - 0.62 * W, sole - 0.55 * HH]];
    p.gradFill(cp, O.cape, mul(O.cape, [0.6, 0.6, 0.7]), light);
    if (O.capePlaid) p.clip(cp, () => { for (let i = -6; i <= 6; i++) p.band([[cx + i * 0.16 * W, chin], [cx + i * 0.16 * W + 0.05 * W, sole]], O.capePlaid, 4 * u, 0);
      for (let k = 0; k < 9; k++) p.band([[cx - W, chin + 0.2 * HH + k * 0.22 * HH], [cx + W, chin + 0.2 * HH + k * 0.22 * HH]], O.capePlaid, 4 * u, 0); });
    p.inkRing(cp, ow * 0.8, thick);
  }
  if (O.ransel) { // ransel dari sarung: buntelan di punggung, menyembul di kiri-kanan bahu
    const rb = [[cx - 0.5 * W, chin + 0.02 * HH], [cx + 0.5 * W, chin + 0.02 * HH], [cx + 0.56 * W, chin + 0.95 * HH], [cx - 0.56 * W, chin + 0.95 * HH]];
    p.gradFill(rb, O.ransel, mul(O.ransel, [0.6, 0.6, 0.7]), light);
    if (O.capePlaid) p.clip(rb, () => { for (let i = -4; i <= 4; i++) p.band([[cx + i * 0.14 * W, chin], [cx + i * 0.14 * W, chin + HH]], O.capePlaid, 4 * u, 0);
      for (let k = 0; k < 5; k++) p.band([[cx - W, chin + 0.12 * HH + k * 0.2 * HH], [cx + W, chin + 0.12 * HH + k * 0.2 * HH]], O.capePlaid, 4 * u, 0); });
    p.inkRing(rb, ow * 0.8, thick);
    p.ell(cx, chin - 0.06 * HH, 0.16 * W, 0.08 * HH, O.ransel, ow * 0.7); // simpul di atas
  }
  // ---- legs ----
  const dress = !!O.dress;
  for (const side of [-1, 1]) {
    if (walk !== null) { // real walk cycle: planted stance, lifted swing, 2-bone IK knee bending forward
      const ph = (walk + (side > 0 ? 0.5 : 0)) % 1, S = (opts.stride ?? (opts.vol ? 30 : 14)) * u, Lh = (opts.lift ?? 34) * u;
      let fo, lift; if (ph < 0.5) { const t = ph / 0.5, e = t * t * (3 - 2 * t); fo = -S + 2 * S * e; lift = Math.sin(Math.PI * t) * Lh; } else { fo = S - 2 * S * ((ph - 0.5) / 0.5); lift = 0; }
      const hip = [cx + side * 14 * u, hipY], ft = [cx + side * 17 * u + WD * fo, sole - 4 * u - lift];
      const l = Math.hypot(side * 3 * u + WD * S, sole - 4 * u - hipY) * 0.505, dx = ft[0] - hip[0], dy = ft[1] - hip[1], d = Math.hypot(dx, dy), m = [(hip[0] + ft[0]) / 2, (hip[1] + ft[1]) / 2];
      const h = d < 2 * l ? Math.sqrt(l * l - (d / 2) * (d / 2)) : 0; let nx = -dy / d, ny = dx / d; const kd = opts.vol ? WD : side; if (nx * kd < 0) { nx = -nx; ny = -ny; }
      const kn = [m[0] + nx * h, m[1] + ny * h];
      p.stroke([hip, kn, ft], 5.8 * u, legCol);
      const toe = lift > 0 ? 0.25 : 0, sandal = O.helmet ? LEATHER : ((side < 0 ? O.sandalL : O.sandalR) || "#5a3b2a");
      p.stroke([[ft[0] - WD * 4 * u, ft[1]], [ft[0] + WD * 14 * u, ft[1] + toe * 6 * u]], 7.5 * u + 3, INK);
      p.stroke([[ft[0] - WD * 4 * u, ft[1]], [ft[0] + WD * 14 * u, ft[1] + toe * 6 * u]], 7.5 * u, sandal);
      continue; }
    const up = Math.max(0, Math.sin(Math.PI * 2 * (step + (side > 0 ? 0.5 : 0)))) * 30 * (step ? 1 : 0);
    const hx = cx + side * 16 * u, fx = cx + side * 22 * u, fy = sole - 4 * u - up;
    p.stroke(curve([hx, hipY], [(hx + fx) / 2 + side * 2 * u, (hipY + fy) / 2], [fx, fy]), 5.8 * u, legCol);
    const sandal = O.helmet ? LEATHER : ((side < 0 ? O.sandalL : O.sandalR) || "#5a3b2a");
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]], 7.5 * u + 3, INK);
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]], 7.5 * u, sandal);
    if (O.helmet) for (let k = 1; k <= 3; k++) p.stroke([[fx - 4 * u, fy - k * 0.07 * HH], [fx + 4 * u, fy - k * 0.07 * HH - 2 * u]], 2 * u, LEATHER);
  }
  // ---- upper body ----
  p.rot = tilt ? [rad(tilt), cx, hipY] : null;
  const T = { a: (0.4 * W) / 1.06 * (O.stout ? 1.12 : 1), b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.6, egg: O.stout ? 0.17 : 0.12, asym: 0.04 * facing, rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = cx + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const S = (side) => [tcx + side * 0.85 * T.a, chin + 0.12 * HH];
  const arm = (side, pose) => {
    const s = S(side), X = (k) => tcx + side * (T.a * 1.1 + k * u);
    if (Array.isArray(pose)) return { pts: [s, [X(pose[0]), s[1] + pose[1] * HH], [X(pose[2]), s[1] + pose[3] * HH]], front: !!pose[4], finger: pose[5] === "f" };
    switch (pose) {
      case "spear": return { pts: [s, [X(6), s[1] + 0.42 * HH], [X(10), s[1] + 0.2 * HH]], front: false };
      case "swing": { const ph = ((walk ?? 0) + (side > 0 ? 0.5 : 0)) % 1, sw = Math.cos(2 * Math.PI * ph);
        const fw = sw * (side === WD ? 0.6 : 1); return { pts: [s, [X(10) + WD * fw * 10 * u, s[1] + 0.46 * HH], [X(14) + WD * fw * 24 * u, chin + 1.0 * HH - Math.max(0, fw) * 0.14 * HH]], front: false }; }
      case "point": return { pts: [s, [X(28), s[1] - 0.02 * HH], [X(62), s[1] - 0.1 * HH]], front: false, finger: true };
      case "up": return { pts: [s, [X(14), s[1] - 0.3 * HH], [X(22), s[1] - 0.75 * HH]], front: false };
      case "wave": return { pts: [s, [X(16), s[1] - 0.2 * HH], [X(30 + 10 * Math.sin(opts.wv || 0)), s[1] - 0.62 * HH]], front: false };
      case "hip": return { pts: [s, [X(22), s[1] + 0.3 * HH], [tcx + side * T.a * 0.95, torsoBot - 0.3 * HH]], front: false };
      case "belly": return { pts: [s, [X(8), s[1] + 0.45 * HH], [tcx + side * 0.25 * T.a, torsoBot - 0.35 * HH]], front: true };
      case "temple": return { pts: [s, [X(26), s[1] + 0.05 * HH], [cx + side * (H.a + 16 * u), hc - 0.1 * HH]], front: false, swirl: true };
      case "lift": return { pts: [s, [X(20), s[1] - 0.25 * HH], [X(4), s[1] - 0.82 * HH]], front: false };
      case "shield": return { pts: [s, [X(4), s[1] + 0.4 * HH], [tcx + side * 0.6 * T.a, torsoBot - 0.1 * HH]], front: true };
      case "cross": return { pts: [s, [X(2), s[1] + 0.38 * HH], [tcx - side * 0.45 * T.a, s[1] + 0.32 * HH]], front: true };
      case "reach": { const lf = (opts.lift || 0) * 0.62 * HH; return { pts: [s, [X(42), s[1] - 0.12 * HH - lf * 0.6], [X(82), s[1] - 0.5 * HH - lf]], front: false }; }
      case "cheek": return { pts: [s, [X(16), s[1] + 0.05 * HH], [cx + side * (H.a + 2 * u), hc + 0.25 * H.b]], front: false };
      case "mic": return { pts: [s, [X(8), s[1] + 0.4 * HH], [cx + side * 0.25 * H.a + 6 * u * facing, hc + 1.05 * H.b]], front: true, mic: true };
      case "phone": return { pts: [s, [X(18), s[1] + 0.1 * HH], [cx + side * (H.a + 4 * u), hc + 0.15 * H.b]], front: false, phone: true };
      case "text": return { pts: [s, [X(2), s[1] + 0.4 * HH], [tcx + side * 0.22 * T.a, chin + 0.42 * HH]], front: true, text: true };
      case "pray": return { pts: [s, [X(0), s[1] + 0.38 * HH], [tcx + side * 0.05 * T.a, chin + 0.3 * HH]], front: true };
      case "shrug": return { pts: [s, [X(18), s[1] + 0.3 * HH], [X(40), s[1] + 0.02 * HH]], front: false, palm: true };
      case "sock": return { pts: [s, [X(20), s[1] - 0.25 * HH], [X(10), s[1] - 0.7 * HH]], front: false, sock: true };
      case "salute": return { pts: [s, [X(26), s[1] - 0.05 * HH], [cx + side * (H.a * 0.55), hc - 0.45 * H.b]], front: false, palm: true };
      case "wallet": return { pts: [s, [X(6), s[1] + 0.36 * HH], [tcx + side * 0.15 * T.a, chin + 0.4 * HH]], front: true, wallet: true };
      case "violin": return { pts: [s, [X(26), s[1] + 0.06 * HH], [X(50), s[1] - 0.2 * HH]], front: true, violin: true };
      case "bow": { const b = Math.sin(opts.bw || 0); return { pts: [s, [X(26), s[1] + 0.34 * HH], [X(4 + 30 * b), s[1] + 0.2 * HH - b * 0.04 * HH]], front: true, bow: true }; }
      case "violinDown": return { pts: [s, [X(6), s[1] + 0.42 * HH], [X(6), chin + 0.98 * HH]], front: false, fiddleDown: true };
      case "thumb": return { pts: [s, [X(20), s[1] + 0.12 * HH], [X(44), s[1] - 0.12 * HH]], front: false, thumb: true };
      default: return { pts: [s, [X(4), s[1] + 0.48 * HH], [X(3), chin + 1.04 * HH]], front: false };
    }
  };
  const arms = [arm(-1, L), arm(1, R)];
  const drawArm = (a) => {
    p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, armCol);
    const [hx, hy] = a.pts[2];
    p.dot(hx, hy, 5.5 * u);
    if (a.finger) { const dx = a.pts[2][0] - a.pts[1][0], dy = a.pts[2][1] - a.pts[1][1], l = Math.hypot(dx, dy); p.stroke([[hx, hy], [hx + dx / l * 14 * u, hy + dy / l * 14 * u]], 2.6 * u); }
    if (a.thumb) p.stroke([[hx, hy], [hx + Math.sign(hx - cx) * 6 * u, hy - 12 * u]], 2.6 * u);
    if (a.wallet) { p.poly(rrect(hx - 20 * u, hy - 12 * u, hx + 20 * u, hy + 14 * u, 4 * u), "#6b3f22", 2.2 * u); p.stroke([[hx - 20 * u, hy], [hx + 20 * u, hy]], 1.4 * u, "#3a2414"); }
    if (a.violin) { const B = [cx - 0.42 * H.a, chin + 0.17 * HH], ang = Math.atan2(hy - B[1], hx - B[0]), L = Math.hypot(hx - B[0], hy - B[1]), g = p.g;
      g.save(); g.translate(B[0], B[1]); g.rotate(ang);
      p.band([[24 * u, 0], [L + 6 * u, 0]], "#2a1a12", 8 * u, 1.6 * u);
      p.ell(L + 10 * u, 0, 7 * u, 6 * u, "#5a3018", 1.8 * u);
      p.poly([...ellPts(-20 * u, 0, 24 * u, 26 * u, 0, 360, 0, 28)], "#b0561f", 2.2 * u); p.poly([...ellPts(16 * u, 0, 19 * u, 20 * u, 0, 360, 0, 24)], "#b0561f", 2.2 * u);
      p.poly(rrect(-22 * u, -15 * u, 18 * u, 15 * u, 4 * u), "#b0561f", 0);
      p.ell(-26 * u, -6 * u, 8 * u, 6 * u, "#d98a4a", 0);
      for (const sy of [-1, 1]) p.stroke([[-6 * u, sy * 11 * u], [-12 * u, sy * 7 * u], [-4 * u, sy * 3 * u]], 1.6 * u);
      p.band([[-36 * u, 0], [-24 * u, 0]], "#2a1a12", 6 * u, 0);
      for (let i = -1.5; i <= 1.5; i++) p.stroke([[-36 * u, i * 1.6 * u], [L + 2 * u, i * 1.3 * u]], 0.6 * u, "#f4e6c0");
      g.restore(); p.dot(hx, hy, 5.5 * u, armCol); }
    if (a.bow) { const B = [cx - 0.42 * H.a + 6 * u, chin + 0.17 * HH], dx = B[0] - hx, dy = B[1] - hy, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, e = [hx + ux * 150 * u, hy + uy * 150 * u], s0 = [hx - ux * 14 * u, hy - uy * 14 * u];
      p.stroke([s0, e], 3 * u, "#4a2a16"); p.stroke([[s0[0] + uy * 4 * u, s0[1] - ux * 4 * u], [e[0] + uy * 1.5 * u, e[1] - ux * 1.5 * u]], 1.4 * u, "#f4f1ea"); p.dot(hx, hy, 5.5 * u, armCol); }
    if (a.fiddleDown) { const g = p.g; g.save(); g.translate(hx, hy); g.rotate(-1.35);
      p.band([[16 * u, 0], [70 * u, 0]], "#2a1a12", 7 * u, 1.4 * u); p.ell(-14 * u, 0, 20 * u, 22 * u, "#b0561f", 2 * u); p.ell(16 * u, 0, 16 * u, 17 * u, "#b0561f", 2 * u); p.poly(rrect(-14 * u, -13 * u, 14 * u, 13 * u, 3 * u), "#b0561f", 0); g.restore(); p.dot(hx, hy, 5.5 * u, armCol); }
    if (a.palm) { const sd = Math.sign(hx - cx); p.ell(hx + sd * 4 * u, hy - 4 * u, 7 * u, 5 * u, armCol, 2 * u); }
    if (a.phone) { p.poly(rrect(hx - 7 * u, hy - 20 * u, hx + 7 * u, hy + 14 * u, 3 * u), "#2b2f3a", 2.2 * u); p.poly(rrect(hx - 4.5 * u, hy - 17 * u, hx + 4.5 * u, hy + 10 * u, 2 * u), "#8fd3ff", 0); p.dot(hx, hy, 5 * u, armCol); }
    if (a.sock) { const sk = [[hx - 6 * u, hy - 4 * u], [hx + 6 * u, hy - 4 * u], [hx + 7 * u, hy + 34 * u], [hx + 24 * u, hy + 40 * u], [hx + 24 * u, hy + 52 * u], [hx - 4 * u, hy + 50 * u], [hx - 7 * u, hy + 40 * u]];
      p.poly(sk, "#f4f1ea", 2.2 * u); p.band([[hx - 6 * u, hy + 4 * u], [hx + 6 * u, hy + 4 * u]], "#d8453b", 4 * u, 0); p.band([[hx - 6.5 * u, hy + 12 * u], [hx + 6.5 * u, hy + 12 * u]], "#d8453b", 4 * u, 0); p.dot(hx, hy, 5.5 * u, armCol); }
  };
  // spear behind
  if (O.spear && R === "spear") {
    const [hx, hy] = arms[1].pts[2], s0 = [hx + 2 * u, sole - 2 * u], s1 = [hx - 3 * u, 70];
    p.band([s0, s1], old ? "#6d5236" : "#8a5a34", 4.2 * u, 1.4 * u, "round");
    const tip = [[s1[0] - 7 * u, s1[1] + 6 * u], [s1[0], s1[1] - 34 * u], [s1[0] + 7 * u, s1[1] + 6 * u], [s1[0], s1[1] + 14 * u]];
    p.poly(tip, old ? "#8b7c6a" : "#c9cfd6", 2 * u);
    if (web) cobweb(p, s1[0] - 2 * u, s1[1] + 60 * u, 70 * u, u);
  }
  for (const a of arms) if (!a.front) drawArm(a);
  // torso
  if (dress) {
    const D = { a: 0.5 * W * 0.98, b: 0.5 * ((sole - 0.35 * HH) - (chin - 0.2 * HH)), nTop: 2.0, nBot: 3.0, egg: 0.35, asym: 0, rot: 0, noise: 0.006, seed: seed + 9 };
    const dp = blobPts(cx, sole - 0.35 * HH - D.b, D);
    p.gradFill(dp, O.dress, mul(O.dress, SH_CLOTH), light); if (vol) volume(p, dp, light, D.a * 1.1, vol); p.inkRing(dp, ow, thick);
  }
  // skirt / pteruges below the torso
  if (O.pants) { // shorts / trousers top part
    const sk = [[tcx - 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 0.95 * T.a, torsoBot + 0.34 * HH], [tcx + 0.06 * T.a, torsoBot + 0.34 * HH], [tcx, torsoBot + 0.12 * HH], [tcx - 0.06 * T.a, torsoBot + 0.34 * HH], [tcx - 0.95 * T.a, torsoBot + 0.34 * HH]];
    p.gradFill(sk, O.pants, mul(O.pants, SH_CLOTH), light); p.poly(sk, null, ow * 0.8);
  } else if (O.towel) {
    const sk = [[tcx - 0.98 * T.a, torsoBot - 0.24 * HH], [tcx + 0.98 * T.a, torsoBot - 0.24 * HH], [tcx + 1.1 * T.a, torsoBot + 0.62 * HH], [tcx - 1.1 * T.a, torsoBot + 0.62 * HH]];
    p.gradFill(sk, O.towel, mul(O.towel, SH_CLOTH), light);
    p.clip(sk, () => { for (let i = 0; i < 3; i++) p.band([[tcx - 1.2 * T.a, torsoBot + (0.12 + i * 0.18) * HH], [tcx + 1.2 * T.a, torsoBot + (0.12 + i * 0.18) * HH]], "#ffffff88", 3 * u, 0);
      p.stroke([[tcx + 0.45 * T.a, torsoBot - 0.24 * HH], [tcx + 0.3 * T.a, torsoBot + 0.6 * HH]], 2 * u, mul(O.towel, [0.7, 0.7, 0.8])); });
    p.poly(sk, null, ow * 0.8);
  } else if (O.sarung) {
    const sk = [[tcx - 0.98 * T.a, torsoBot - 0.24 * HH], [tcx + 0.98 * T.a, torsoBot - 0.24 * HH], [tcx + 1.12 * T.a, sole - 0.3 * HH], [tcx - 1.12 * T.a, sole - 0.3 * HH]];
    p.gradFill(sk, O.sarung, mul(O.sarung, SH_CLOTH), light);
    if (O.sarungFloral) { p.clip(sk, () => { for (let r = 0; r < 6; r++) for (let i = -4; i <= 4; i++) { const fx = tcx + (i + (r % 2) * 0.5) * 0.36 * T.a, fy = torsoBot + (r * 0.2 - 0.1) * HH;
        for (let k = 0; k < 5; k++) { const a = k * 1.2566; p.dot(fx + Math.cos(a) * 6 * u, fy + Math.sin(a) * 6 * u, 4.2 * u, O.sarungFloral); } p.dot(fx, fy, 3 * u, "#f2c232");
        p.dot(fx + 10 * u, fy + 9 * u, 3.2 * u, "#5a9a4a"); } });
      p.poly(sk, null, ow * 0.8); const yb = sole - 0.3 * HH; for (let i = -6; i <= 6; i++) p.ell(tcx + i * 0.18 * T.a, yb + 3 * u, 5 * u, 5 * u, "#fbf8f0", 1.4 * u, 0, 180);
    } else {
    p.clip(sk, () => { for (let i = -5; i <= 5; i++) p.band([[tcx + i * 0.32 * T.a, torsoBot - 0.3 * HH], [tcx + i * 0.32 * T.a, sole]], O.plaid, 4 * u, 0);
      for (let k = 0; k < 7; k++) p.band([[tcx - 1.3 * T.a, torsoBot + (k * 0.2) * HH], [tcx + 1.3 * T.a, torsoBot + (k * 0.2) * HH]], O.plaid, 4 * u, 0);
      p.band([[tcx - 1.3 * T.a, torsoBot - 0.12 * HH], [tcx + 1.3 * T.a, torsoBot - 0.12 * HH]], "#e2b04a", 6 * u, 0); });
    p.poly(sk, null, ow * 0.8); }
  } else if (!dress) {
    const sk = [[tcx - 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 1.0 * T.a, torsoBot + 0.3 * HH], [tcx - 1.0 * T.a, torsoBot + 0.3 * HH]];
    p.gradFill(sk, O.tunic, mul(O.tunic, SH_CLOTH), light); p.poly(sk, null, ow * 0.8);
    if (O.armor) for (let i = -3; i <= 3; i++) { const x = tcx + i * 0.27 * T.a, st = [[x - 9 * u, torsoBot - 0.05 * HH], [x + 9 * u, torsoBot - 0.05 * HH], [x + 9 * u, torsoBot + 0.22 * HH], [x - 9 * u, torsoBot + 0.22 * HH]]; p.poly(st, old ? "#5e4632" : LEATHER, 1.6 * u); }
  }
  p.gradFill(tp, O.tunic, mul(O.tunic, O.bare ? SH_SKIN : SH_CLOTH), light);
  p.clip(tp, () => {
    if (O.armor) {
      const top = chin - 0.1 * HH, bot = torsoBot - 0.25 * HH, n = 5;
      for (let i = 0; i < n; i++) {
        const y0 = top + (bot - top) * i / n, y1 = top + (bot - top) * (i + 1) / n;
        const c = old ? (i % 2 ? "#8d8679" : "#9a9384") : (i % 2 ? "#a7b0ba" : "#bcc4cc");
        p.poly([[tcx - 1.5 * T.a, y0], [tcx + 1.5 * T.a, y0 + 3 * u], [tcx + 1.5 * T.a, y1 + 3 * u], [tcx - 1.5 * T.a, y1]], c, 1.8 * u);
      }
      p.band([[tcx - 1.4 * T.a, torsoBot - 0.2 * HH], [tcx + 1.4 * T.a, torsoBot - 0.2 * HH]], LEATHER, 0.08 * HH, 1.5 * u);
      for (let i = -2; i <= 2; i++) p.dot(tcx + i * 0.3 * T.a, torsoBot - 0.2 * HH, 2.4 * u, BRASS);
      if (old) for (let i = 0; i < 5; i++) p.ell(tcx + Math.sin(i * 1.7) * 0.7 * T.a, top + (bot - top) * ((i * 0.31) % 1), 6 * u, 3 * u, "#8a4b22", 0);
    } else if (O.jacket) {
      p.band([[tcx - 1.4 * T.a, chin + 0.1 * HH], [tcx + 1.4 * T.a, chin + 0.1 * HH]], O.jacket, 0.17 * HH, 0);          // contrast shoulder yoke
      p.band([[tcx - 1.4 * T.a, torsoBot - 0.05 * HH], [tcx + 1.4 * T.a, torsoBot - 0.05 * HH]], O.jacket, 0.07 * HH, 1.2 * u); // hem
      p.band([[tcx, chin + 0.02 * HH], [tcx, torsoBot + 0.02 * HH]], "#1e1a18", 3.2 * u, 0);                             // zipper
      for (let i = 0; i < 9; i++) { const y = chin + (0.08 + i * 0.1) * HH; p.band([[tcx - 4 * u, y], [tcx + 4 * u, y]], "#8a8a8a", 1.4 * u, 0); }
      p.dot(tcx + 5 * u, chin + 0.3 * HH, 3.4 * u, "#d8d8d8");                                                          // zipper pull
      for (const sd of [-1, 1]) p.poly([[tcx + sd * 0.04 * T.a, chin - 0.12 * HH], [tcx + sd * 0.5 * T.a, chin - 0.06 * HH], [tcx + sd * 0.42 * T.a, chin + 0.12 * HH], [tcx + sd * 0.04 * T.a, chin + 0.08 * HH]], O.tunic, 1.6 * u); // stand collar
      p.stroke([[tcx + 0.32 * T.a, chin + 0.46 * HH], [tcx + 0.85 * T.a, chin + 0.46 * HH]], 2 * u);                     // chest pocket
      p.stroke([[tcx - 0.85 * T.a, chin + 0.62 * HH], [tcx - 0.35 * T.a, chin + 0.62 * HH]], 2 * u);
    } else if (O.bare) {
      p.stroke(ellPts(tcx - 0.32 * T.a, chin + 0.38 * HH, 0.22 * T.a, 0.08 * HH, 20, 160, 0, 10), 1.6 * u, mul(skin, [0.7, 0.6, 0.6]));
      p.stroke(ellPts(tcx + 0.32 * T.a, chin + 0.38 * HH, 0.22 * T.a, 0.08 * HH, 20, 160, 0, 10), 1.6 * u, mul(skin, [0.7, 0.6, 0.6]));
      p.dot(tcx, torsoBot - 0.42 * HH, 2 * u, mul(skin, [0.6, 0.5, 0.5]));
    } else if (O.islamic) { // motif islami: bintang segi delapan (2 kotak bertumpuk) + bordir di samping kancing, tanpa garis leher V
      const mc = O.islamic, star = (x, y, r) => { for (const rot of [0, Math.PI / 4]) { const q = []; for (let k = 0; k < 4; k++) { const a = rot + Math.PI / 4 + k * Math.PI / 2; q.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } p.stroke([...q, q[0]], 1.3 * u, mc); } p.dot(x, y, 1.6 * u, mc); };
      p.g.save(); p.g.strokeStyle = mc; p.g.globalAlpha = 0.38;
      for (let i = -3; i <= 3; i++) for (let j = 0; j < 5; j++) { const x = tcx + i * 0.5 * T.a + (j % 2) * 0.25 * T.a, y = chin + (0.16 + j * 0.27) * HH; if (Math.abs(x - tcx) < 0.3 * T.a) continue; star(x, y, 8 * u); }
      p.g.restore();
      for (const sd of [-1, 1]) { const x = tcx + sd * 0.17 * T.a; p.band([[x, chin + 0.06 * HH], [x, chin + 0.62 * HH]], mix(O.tunic, "#ffffff", 0.15), 0.09 * T.a, 0);
        for (let j = 0; j < 6; j++) { const y = chin + (0.12 + j * 0.09) * HH; p.poly([[x, y - 3.5 * u], [x + 3.5 * u, y], [x, y + 3.5 * u], [x - 3.5 * u, y]], mc, 0); } }
    } else if (O.batik || O.gold) {
      if (O.batik) for (let i = -4; i <= 4; i++) for (let j = 0; j < 6; j++) { const x = tcx + i * 0.32 * T.a + (j % 2) * 0.16 * T.a, y = chin + (0.05 + j * 0.2) * HH;
        p.ell(x, y, 7 * u, 5 * u, O.batik, 1.4 * u); p.dot(x, y, 1.8 * u, INK); }
      if (O.gold) { p.band([[tcx - 0.5 * T.a, chin + 0.02 * HH], [tcx, chin + 0.3 * HH], [tcx + 0.5 * T.a, chin + 0.02 * HH]], "#e2b04a", 6 * u, 1.4 * u);
        for (let i = 0; i < 4; i++) p.dot(tcx, chin + (0.4 + i * 0.18) * HH, 2.6 * u, "#e2b04a"); }
      p.stroke([[tcx - 0.2 * T.a, chin + 0.02 * HH], [tcx, chin + 0.16 * HH], [tcx + 0.2 * T.a, chin + 0.02 * HH]], 2 * u);
    } else if (O.kebaya) {
      for (let i = -3; i <= 3; i++) p.ell(tcx + i * 0.3 * T.a, chin + (0.3 + (i % 2) * 0.25) * HH, 6 * u, 6 * u, O.kebaya, 1.2 * u);
      p.band([[tcx - 1.4 * T.a, torsoBot - 0.24 * HH], [tcx + 1.4 * T.a, torsoBot - 0.24 * HH]], O.kebaya, 0.05 * HH, 1.2 * u);
    } else if (O.plaid && !O.sarung) {
      for (let i = -6; i <= 6; i++) p.band([[tcx + i * 0.34 * T.a, chin - 0.2 * HH], [tcx + i * 0.34 * T.a, torsoBot + 0.1 * HH]], O.plaid, 4 * u, 0);
      for (let k = 0; k < 7; k++) p.band([[tcx - 1.4 * T.a, chin + (k * 0.2) * HH], [tcx + 1.4 * T.a, chin + (k * 0.2) * HH]], O.plaid, 4 * u, 0);
      p.stroke([[tcx - 0.22 * T.a, chin + 0.02 * HH], [tcx, chin + 0.2 * HH], [tcx + 0.22 * T.a, chin + 0.02 * HH]], 2 * u);
      for (let i = 0; i < 4; i++) p.dot(tcx, chin + (0.25 + i * 0.2) * HH, 2.4 * u, "#f4f1ea");
    } else if (O.stripes) {
      for (let i = -6; i <= 6; i++) p.band([[tcx + i * 0.3 * T.a, chin - 0.2 * HH], [tcx + i * 0.3 * T.a, torsoBot + 0.1 * HH]], O.stripes, 5 * u, 0);
      for (let i = 0; i < 3; i++) p.dot(tcx, chin + (0.2 + i * 0.22) * HH, 2.4 * u, "#f4f1ea");
    } else {
      p.band([[tcx - 1.4 * T.a, torsoBot - 0.24 * HH], [tcx + 1.4 * T.a, torsoBot - 0.24 * HH]], O.apron ? "#5a3b2a" : "#e2c27a", 0.05 * HH, 1.2 * u);
      if (O.toga) p.band([[tcx - 1.0 * T.a, chin - 0.1 * HH], [tcx + 1.1 * T.a, torsoBot - 0.1 * HH]], O.toga, 0.16 * HH, 1.6 * u);
      if (O.apron) p.poly([[tcx - 0.55 * T.a, torsoBot - 0.2 * HH], [tcx + 0.55 * T.a, torsoBot - 0.2 * HH], [tcx + 0.6 * T.a, torsoBot + 0.2 * HH], [tcx - 0.6 * T.a, torsoBot + 0.2 * HH]], O.apron, 1.6 * u);
      p.stroke([[tcx - 0.2 * T.a, chin + 0.02 * HH], [tcx, chin + 0.16 * HH], [tcx + 0.2 * T.a, chin + 0.02 * HH]], 2 * u);
    }
  });
  if (vol) volume(p, tp, light, T.a * 1.1, vol);
  p.inkRing(tp, ow, thick);
  if (O.sash) { // selendang batik: diagonal band shoulder -> hip with dots
    p.band([[tcx - 1.05 * T.a, chin + 0.02 * HH], [tcx + 0.95 * T.a, torsoBot - 0.05 * HH]], O.sash, 0.22 * HH, 1.6 * u);
    for (let i = 0; i < 7; i++) { const k = (i + 0.5) / 7; p.dot(tcx - 1.05 * T.a + k * 2.0 * T.a, chin + 0.02 * HH + k * (torsoBot - 0.07 * HH - chin), 2.6 * u, "#e2b04a"); } }
  if (O.ransel) for (const sd of [-1, 1]) p.band([[tcx + sd * 0.55 * T.a, chin + 0.02 * HH], [tcx + sd * 0.4 * T.a, chin + 0.5 * HH], [tcx + sd * 0.75 * T.a, torsoBot - 0.1 * HH]], O.ransel, 0.07 * HH, 1.4 * u);
  if (O.neckTowel) { // small striped towel over the shoulders, ends hanging on the chest
    p.band([[tcx - 0.75 * T.a, chin + 0.06 * HH], [tcx, chin + 0.16 * HH], [tcx + 0.75 * T.a, chin + 0.06 * HH]], O.neckTowel, 0.11 * HH, 1.4 * u);
    for (const sd of [-1, 1]) { p.band([[tcx + sd * 0.42 * T.a, chin + 0.1 * HH], [tcx + sd * 0.48 * T.a, chin + 0.62 * HH]], O.neckTowel, 0.12 * HH, 1.4 * u);
      p.band([[tcx + sd * 0.39 * T.a, chin + 0.5 * HH], [tcx + sd * 0.54 * T.a, chin + 0.5 * HH]], "#3a6ab8", 0.025 * HH, 0); } }
  if (O.vest) { // safety vest: open front + reflective stripes
    for (const sd of [-1, 1]) { const vp = [[tcx + sd * 0.18 * T.a, chin + 0.04 * HH], [tcx + sd * 0.92 * T.a, chin + 0.1 * HH], [tcx + sd * 1.02 * T.a, torsoBot + 0.02 * HH], [tcx + sd * 0.2 * T.a, torsoBot + 0.06 * HH]];
      p.poly(vp, O.vest, 1.8 * u);
      for (const k of [0.42, 0.7]) { const y = chin + k * (torsoBot - chin); p.band([[tcx + sd * 0.22 * T.a, y], [tcx + sd * 0.98 * T.a, y]], "#e8eef4", 0.055 * HH, 0.8 * u); } } }
  if (O.zipJacket) { // jaket kulit: collar + zipper + pockets
    p.stroke([[tcx, chin + 0.12 * HH], [tcx, torsoBot + 0.04 * HH]], 2.4 * u, "#c9c4bb");
    for (const sd of [-1, 1]) { p.poly([[tcx + sd * 0.05 * T.a, chin + 0.02 * HH], [tcx + sd * 0.62 * T.a, chin - 0.02 * HH], [tcx + sd * 0.42 * T.a, chin + 0.24 * HH]], mul(O.tunic, [0.75, 0.75, 0.75]), 1.6 * u);
      p.stroke([[tcx + sd * 0.35 * T.a, chin + 0.62 * HH], [tcx + sd * 0.75 * T.a, chin + 0.58 * HH]], 1.8 * u, "#2a1a10"); } }
  if (O.whistle) { // peluit on a cord
    p.stroke([[tcx - 0.3 * T.a, chin + 0.02 * HH], [tcx + 0.05 * T.a, chin + 0.42 * HH], [tcx + 0.32 * T.a, chin + 0.02 * HH]], 1.6 * u, O.whistle);
    p.poly(rrect(tcx - 2 * u, chin + 0.4 * HH, tcx + 16 * u, chin + 0.4 * HH + 9 * u, 3 * u), "#d8dde4", 1.6 * u); p.dot(tcx + 3 * u, chin + 0.4 * HH + 4.5 * u, 3 * u, "#5a6070"); }
  if (O.koko) { // baju koko: mandarin collar + placket buttons + embroidery
    p.band([[tcx - 0.42 * T.a, chin + 0.03 * HH], [tcx + 0.42 * T.a, chin + 0.03 * HH]], O.koko, 0.06 * HH, 1.2 * u);
    p.stroke([[tcx, chin + 0.06 * HH], [tcx, chin + 0.55 * HH]], 2 * u, O.koko);
    for (let i = 0; i < 4; i++) p.dot(tcx, chin + (0.14 + i * 0.12) * HH, 2.4 * u, O.koko);
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) p.dot(tcx + sd * 0.16 * T.a, chin + (0.14 + i * 0.14) * HH, 1.6 * u, O.koko); }
  if (O.neon) for (const yy of [0.32, 0.5]) p.band([[tcx - 0.92 * T.a, chin + yy * HH], [tcx + 0.92 * T.a, chin + (yy + 0.06) * HH]], O.neon, 5 * u, 0);
  if (O.bib) { const bp = [[tcx - 0.5 * T.a, chin + 0.2 * HH], [tcx + 0.5 * T.a, chin + 0.2 * HH], [tcx + 0.62 * T.a, torsoBot + 0.05 * HH], [tcx - 0.62 * T.a, torsoBot + 0.05 * HH]]; // celemek bunga
    p.poly(bp, O.bib, 1.8 * u); for (let i = 0; i < 9; i++) { const x = tcx + ((i * 0.41) % 1 - 0.5) * 0.9 * T.a, y = chin + (0.3 + ((i * 0.67) % 1) * 0.6) * (torsoBot - chin);
      for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; p.dot(x + Math.cos(a) * 3 * u, y + Math.sin(a) * 3 * u, 2 * u, "#ff8ac0"); } p.dot(x, y, 1.5 * u, "#ffd84a"); } }
  if (O.horn) { const hx = tcx, hy = chin + 0.38 * HH; // sablon siluet cula badak di kaos
    p.poly([[hx - 22 * u, hy + 14 * u], [hx + 20 * u, hy + 14 * u], [hx + 6 * u, hy - 4 * u], [hx + 14 * u, hy - 26 * u], [hx - 4 * u, hy - 6 * u]], O.horn, 2 * u); }
  if (O.chain) for (let i = 0; i <= 12; i++) { const a = Math.PI * (0.12 + 0.76 * i / 12); p.ell(tcx + Math.cos(a) * 0.55 * T.a, chin + 0.04 * HH + Math.sin(a) * 0.2 * HH, 3.4 * u, 2.6 * u, O.chain, 1.2 * u); }
  if (O.hoodie) { // hood bunched at the neck + drawstrings + kangaroo pocket
    p.band([[tcx - 0.62 * T.a, chin + 0.02 * HH], [tcx, chin + 0.12 * HH], [tcx + 0.62 * T.a, chin + 0.02 * HH]], mul(O.tunic, [0.82, 0.82, 0.82]), 0.12 * HH, 1.6 * u);
    for (const sd of [-1, 1]) { p.stroke([[tcx + sd * 0.12 * T.a, chin + 0.1 * HH], [tcx + sd * 0.14 * T.a, chin + 0.42 * HH]], 1.6 * u, O.hoodie); p.dot(tcx + sd * 0.14 * T.a, chin + 0.44 * HH, 2.4 * u, O.hoodie); }
    p.poly([[tcx - 0.5 * T.a, torsoBot - 0.36 * HH], [tcx + 0.5 * T.a, torsoBot - 0.36 * HH], [tcx + 0.62 * T.a, torsoBot - 0.08 * HH], [tcx - 0.62 * T.a, torsoBot - 0.08 * HH]], mul(O.tunic, [0.88, 0.88, 0.88]), 1.4 * u); }
  if (O.floral) for (let i = 0; i < 14; i++) { const x = tcx + ((i * 0.37) % 1 - 0.5) * 1.7 * T.a, y = chin + (0.15 + ((i * 0.61) % 1) * 0.85) * (torsoBot - chin + 0.3 * HH);
    for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; p.dot(x + Math.cos(a) * 3.2 * u, y + Math.sin(a) * 3.2 * u, 2.2 * u, O.floral); } p.dot(x, y, 1.6 * u, "#ffe14a"); }
  if (O.bowtie) { for (const sd of [-1, 1]) p.poly([[tcx, chin + 0.08 * HH], [tcx + sd * 16 * u, chin + 0.01 * HH], [tcx + sd * 16 * u, chin + 0.15 * HH]], O.bowtie, 1.4 * u); p.ell(tcx, chin + 0.08 * HH, 4.5 * u, 4.5 * u, O.bowtie, 1.4 * u); }
  if (O.puffer) { // rompi puffer: depan terbuka, jahitan horizontal menggembung
    for (const sd of [-1, 1]) { const vp = [[tcx + sd * 0.2 * T.a, chin + 0.02 * HH], [tcx + sd * 0.95 * T.a, chin + 0.08 * HH], [tcx + sd * 1.06 * T.a, torsoBot + 0.03 * HH], [tcx + sd * 0.24 * T.a, torsoBot + 0.06 * HH]];
      p.poly(vp, O.puffer, 1.8 * u);
      for (const k of [0.22, 0.44, 0.66, 0.86]) { const y = chin + k * (torsoBot - chin); p.stroke([[tcx + sd * 0.24 * T.a, y], [tcx + sd * 0.6 * T.a, y + 0.015 * HH], [tcx + sd * 1.0 * T.a, y]], 1.4 * u, mul(O.puffer, [0.72, 0.72, 0.76])); }
      p.stroke([[tcx + sd * 0.22 * T.a, chin + 0.06 * HH], [tcx + sd * 0.25 * T.a, torsoBot + 0.04 * HH]], 1.6 * u, "#c9c4bb"); } }
  if (O.tie) { p.poly([[tcx - 5 * u, chin + 0.05 * HH], [tcx + 5 * u, chin + 0.05 * HH], [tcx + 3 * u, chin + 0.12 * HH], [tcx - 3 * u, chin + 0.12 * HH]], O.tie, 1.4 * u);
    p.poly([[tcx - 3 * u, chin + 0.12 * HH], [tcx + 3 * u, chin + 0.12 * HH], [tcx + 7 * u, chin + 0.62 * HH], [tcx, chin + 0.72 * HH], [tcx - 7 * u, chin + 0.62 * HH]], O.tie, 1.4 * u);
    for (const sd of [-1, 1]) p.stroke([[tcx + sd * 0.1 * T.a, chin + 0.04 * HH], [tcx + sd * 0.42 * T.a, chin + 0.62 * HH]], 2 * u, mul(O.tunic, [0.7, 0.7, 0.75]));
    for (let i = 0; i < 2; i++) p.dot(tcx + 0.25 * T.a, chin + (0.7 + i * 0.16) * HH, 3 * u, "#e2b04a"); }
  if (O.idCard) { // ID card + tali lanyard
    p.stroke([[tcx - 0.32 * T.a, chin + 0.01 * HH], [tcx - 0.02 * T.a, chin + 0.5 * HH], [tcx + 0.02 * T.a, chin + 0.5 * HH], [tcx + 0.32 * T.a, chin + 0.01 * HH]], 2.6 * u, O.idCard);
    const cx0 = tcx - 11 * u, cy0 = chin + 0.5 * HH; p.poly(rrect(cx0, cy0, cx0 + 22 * u, cy0 + 30 * u, 3 * u), "#f8f8f4", 1.6 * u);
    p.poly(rrect(cx0 + 4 * u, cy0 + 4 * u, cx0 + 18 * u, cy0 + 16 * u, 2 * u), O.idCard, 0);
    for (const k of [20, 25]) p.stroke([[cx0 + 4 * u, cy0 + k * u], [cx0 + 18 * u, cy0 + k * u]], 1.6 * u, "#8a8f9a"); }
  if (O.layers) { // 7 lapis jaket: kerah bertumpuk + ujung jaket berlapis di bawah
    O.layers.forEach((c, i) => { const k = O.layers.length - 1 - i;
      p.band([[tcx - (0.5 + k * 0.06) * T.a, chin + (0.02 + k * 0.035) * HH], [tcx, chin + (0.14 + k * 0.035) * HH], [tcx + (0.5 + k * 0.06) * T.a, chin + (0.02 + k * 0.035) * HH]], c, 0.06 * HH, 1.2 * u);
      p.band([[tcx - 1.3 * T.a, torsoBot - (0.02 + k * 0.05) * HH], [tcx + 1.3 * T.a, torsoBot - (0.02 + k * 0.05) * HH]], c, 0.05 * HH, 1 * u); }); }
  if (O.armor) for (const s of [-1, 1]) { // shoulder plates
    const sp = ellPts(tcx + s * 0.72 * T.a, chin + 0.1 * HH, 0.42 * T.a, 0.13 * HH, 180, 360, s * 8, 20);
    p.poly(sp, old ? "#9a9384" : "#c5ccd3", 1.8 * u);
  }
  if (O.moss) {/* reserved */}
  for (const a of arms) if (a.front) drawArm(a);
  if (arms.some((a) => a.text)) { const ax = (arms[0].pts[2][0] + arms[1].pts[2][0]) / 2, ay = (arms[0].pts[2][1] + arms[1].pts[2][1]) / 2;
    p.poly(rrect(ax - 15 * u, ay - 26 * u, ax + 15 * u, ay + 18 * u, 4 * u), "#2b2f3a", 2.2 * u); p.poly(rrect(ax - 11.5 * u, ay - 22 * u, ax + 11.5 * u, ay + 13 * u, 2.5 * u), "#8fd3ff", 0);
    p.poly(rrect(ax - 9 * u, ay - 18 * u, ax + 2 * u, ay - 12 * u, 2 * u), "#ffffff", 0); p.poly(rrect(ax - 2 * u, ay - 8 * u, ax + 9 * u, ay - 2 * u, 2 * u), "#b9f5a0", 0);
    for (const a of arms) p.dot(a.pts[2][0], a.pts[2][1] + 4 * u, 5.5 * u, armCol); }
  // shield in front, held by the left hand
  if (O.shield && L === "shield") {
    const sx = tcx - 0.55 * T.a, sy = torsoBot + 0.05 * HH, sw = 0.36 * W, sh = 0.78 * HH;
    const sp = rrect(sx - sw, sy - sh, sx + sw, sy + sh, 8 * u);
    p.gradFill(sp, "#c0302c", "#7d1d22", light);
    p.clip(sp, () => {
      p.band([[sx - sw, sy], [sx + sw, sy]], BRASS, 6 * u, 1.2 * u);
      p.band([[sx, sy - sh], [sx, sy + sh]], BRASS, 6 * u, 1.2 * u);
      for (const s of [-1, 1]) { p.stroke([[sx + s * 12 * u, sy - 14 * u], [sx + s * 34 * u, sy - 46 * u], [sx + s * 22 * u, sy - 44 * u], [sx + s * 46 * u, sy - 74 * u]], 3.5 * u, BRASS); p.stroke([[sx + s * 12 * u, sy + 14 * u], [sx + s * 34 * u, sy + 46 * u], [sx + s * 22 * u, sy + 44 * u], [sx + s * 46 * u, sy + 74 * u]], 3.5 * u, BRASS); }
      p.stroke(ellPts(sx - sw * 0.5, sy - sh * 0.7, sw * 0.3, sh * 0.1, 200, 320, 0, 10), 3 * u, "#ffffff44");
    });
    p.ell(sx, sy, 13 * u, 13 * u, "#e6c068", 2.2 * u);
    p.inkRing(sp, ow, thick);
  }
  if (O.barberVest) { // rompi tukang cukur: terbuka di depan + sisir di saku dada
    for (const sd of [-1, 1]) { const vp = [[tcx + sd * 0.16 * T.a, chin + 0.04 * HH], [tcx + sd * 0.9 * T.a, chin + 0.1 * HH], [tcx + sd * 1.0 * T.a, torsoBot + 0.04 * HH], [tcx + sd * 0.18 * T.a, torsoBot + 0.08 * HH]];
      p.poly(vp, O.barberVest, 1.8 * u); }
    p.poly(rrect(tcx - 0.62 * T.a, chin + 0.3 * HH, tcx - 0.3 * T.a, chin + 0.42 * HH, 2 * u), mul(O.barberVest, [0.75, 0.75, 0.75]), 1.2 * u);
    for (let k = 0; k < 5; k++) p.stroke([[tcx - 0.58 * T.a + k * 0.07 * T.a, chin + 0.18 * HH], [tcx - 0.58 * T.a + k * 0.07 * T.a, chin + 0.31 * HH]], 1.6 * u, "#e8e2d2");
    for (const y of [0.55, 0.72]) p.dot(tcx + 0.25 * T.a, chin + y * HH, 2.4 * u, "#e2b04a"); }
  if ((opts.barberCape || O.barberCape) && !opts.noCape) { // kain cukur: menutup badan & tangan, kerah putih, potongan rambut menempel
    const bc = opts.barberCape || O.barberCape, top = chin + 0.04 * HH, bot = torsoBot + 0.5 * HH;
    const cp = [[tcx - 0.42 * T.a, top], [tcx + 0.42 * T.a, top], [tcx + 1.42 * T.a, bot - 0.1 * HH], [tcx + 1.1 * T.a, bot + 0.04 * HH], [tcx, bot], [tcx - 1.1 * T.a, bot + 0.04 * HH], [tcx - 1.42 * T.a, bot - 0.1 * HH]];
    p.gradFill(cp, bc, mul(bc, [0.7, 0.7, 0.78]), light);
    p.clip(cp, () => { for (let k = -6; k <= 6; k++) p.band([[tcx + k * 0.24 * T.a, top - 0.1 * HH], [tcx + k * 0.36 * T.a, bot + 0.2 * HH]], O.capeStripe || "#ffffff", 0.05 * HH, 0);
      const n = Math.round((opts.clippings || 0) * 40); for (let i = 0; i < n; i++) { const rx_ = ((i * 37) % 100) / 100, ry_ = ((i * 61) % 100) / 100;
        const x = tcx + (rx_ - 0.5) * 2.2 * T.a, y = top + 0.15 * HH + ry_ * (bot - top - 0.2 * HH), a = i * 1.7;
        p.stroke([[x, y], [x + Math.cos(a) * 5 * u, y + Math.sin(a) * 5 * u]], 1.8 * u, O.hair || "#2a1a10"); } });
    p.inkRing(cp, ow * 0.8, thick);
    p.band([[tcx - 0.5 * T.a, top + 0.02 * HH], [tcx, top + 0.08 * HH], [tcx + 0.5 * T.a, top + 0.02 * HH]], "#f4f1ea", 0.07 * HH, 1.2 * u); }
  // ---- head ----
  const [cpx, cpy] = rotAbout([cx, chin], rad(tilt), [cx, hipY]);
  const Ah = tilt + headTilt;
  p.rot = Ah ? [rad(Ah), cx, chin, cpx - cx, cpy - chin] : null;
  if (helmet) galea(p, H, cx, hc, light, thick, ow, old, u);
  const hp = blobPts(cx, hc, H);
  if (O.hair && !helmet) { const hb = blobPts(cx, hc - 0.03 * HH, { ...H, a: H.a * 1.04, b: H.b * 1.05 }); p.poly(hb, O.hair, 0); }
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  if (vol) volume(p, hp, light, H.a * 1.05, vol * 0.8);
  p.inkRing(hp, ow, thick);
  if (helmet) {
    const bandY = hc - H.b * 0.42, bp = ellPts(cx, bandY, H.a * 1.05, H.b * 0.66, 180, 360, 0, 48);
    p.shadedFill(bp, old ? "#8f8a7e" : STEEL, mul(old ? "#8f8a7e" : STEEL, [0.62, 0.64, 0.72]), light, H.a, 0.4);
    p.clip(bp, () => { p.stroke(ellPts(cx - 20 * u, bandY - 0.3 * H.b, 0.25 * H.a, 0.18 * H.b, 200, 300, 0, 16), 5 * u, "#ffffff66");
      if (old) for (let i = 0; i < 9; i++) p.ell(cx + Math.sin(i * 2.3) * 0.8 * H.a, bandY - (0.08 + 0.5 * ((i * 0.37) % 1)) * H.b, (4 + (i % 3) * 2) * u, (2.5 + (i % 2)) * u, "#8a4b22", 0); });
    p.poly(bp, null, ow * 0.9);
    p.band([[cx - H.a * 1.05, bandY], [cx + H.a * 1.05, bandY]], old ? "#a88a4a" : BRASS, 7 * u, 1.8 * u, "round");
    p.poly(rrect(cx - 4 * u, bandY - 0.55 * H.b, cx + 4 * u, bandY - 3 * u, 2 * u), old ? "#a88a4a" : BRASS, 1.5 * u);
    cheeks(p, H, cx, hc, light, ow, old, u);
  } else if (O.cap) hatOn(p, { hat: "cap", cap: O.cap, jacket: O.tunic }, hp, H, cx, hc, light, seed, facing, false);
  else if (O.hair) hatOn(p, { hat: "hair", hair: O.hair, jacket: O.tunic }, hp, H, cx, hc, light, seed, facing, false);
  else if (O.helmet && nohelmet) { // bald old head with white side tufts
    for (const s of [-1, 1]) p.ell(cx + s * 0.9 * H.a, hc - 0.1 * H.b, 0.22 * H.a, 0.3 * H.b, "#f4f1ea", 3 * u);
  }
  if (O.beard) {
    const bd = blobPts(cx + 6 * u * facing, hc + 0.85 * H.b, { a: 0.62 * H.a, b: 0.75 * H.b, nTop: 2.4, nBot: 1.6, egg: -0.35, asym: 0, rot: 0, noise: 0.02, seed: seed + 4 });
    p.shadedFill(bd, O.beard, mul(O.beard, [0.86, 0.86, 0.92]), light, 0.6 * H.a, 0.3);
    p.clip(bd, () => { for (let i = -3; i <= 3; i++) p.stroke([[cx + i * 9 * u, hc + 0.45 * H.b], [cx + i * 7 * u, hc + 1.35 * H.b]], 1.2 * u, "#c9c4bb"); });
    p.inkRing(bd, ow * 0.8, thick);
  }
  if (O.faceMask) { const mp = blobPts(cx + 3 * u * facing, hc + 0.08 * H.b, { ...H, a: H.a * 0.8, b: H.b * 0.74, seed: seed + 3 }); p.poly(mp, O.faceMask, 0); for (const [dx, dy] of [[-0.35, 0.1], [0.4, 0.25], [0.05, 0.5]]) p.dot(cx + dx * H.a, hc + dy * H.b, 3 * u, "#a8d890"); }
  globalThis.__NOBROW = !!O.nobrow;
  faceFront(p, cx, hc, W, expr, facing, look, lid, helmet, skin, O.beard ? O.beard : O.moustache, !!O.stout);
  globalThis.__NOBROW = false;
  if (O.masker) { const mx = cx + 4 * u * facing; p.stroke([[mx - 0.62 * H.a, hc + 0.28 * H.b], [cx - 0.98 * H.a, hc + 0.05 * H.b]], 2.5 * u, "#e8eef4"); p.stroke([[mx + 0.62 * H.a, hc + 0.28 * H.b], [cx + 0.98 * H.a, hc + 0.05 * H.b]], 2.5 * u, "#e8eef4");
    p.poly(rrect(mx - 0.62 * H.a, hc + 0.2 * H.b, mx + 0.62 * H.a, hc + 0.78 * H.b, 14 * u), O.masker, 2.2 * u);
    for (const dy of [0.38, 0.52, 0.66]) p.stroke([[mx - 0.5 * H.a, hc + dy * H.b], [mx + 0.5 * H.a, hc + dy * H.b]], 1.6 * u, "#8ab8d8"); }
  if (O.ikat) { p.band([[cx - 1.0 * H.a, hc - 0.55 * H.b], [cx + 1.0 * H.a, hc - 0.55 * H.b]], "#d8322f", 7 * u, 1.4 * u); p.band([[cx - 1.0 * H.a, hc - 0.42 * H.b], [cx + 1.0 * H.a, hc - 0.42 * H.b]], "#f4f1ea", 6 * u, 1.4 * u); }
  if (opts.medal) { p.stroke([[cx - 14 * u, chin + 4 * u], [cx, chin + 40 * u], [cx + 14 * u, chin + 4 * u]], 3 * u, "#d8322f"); p.ell(cx, chin + 50 * u, 12 * u, 12 * u, "#b8bec6", 2.4 * u); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; p.dot(cx + Math.cos(a) * 12 * u, chin + 50 * u + Math.sin(a) * 12 * u, 2.2 * u, "#8a9098"); } }
  if (O.longHair) for (const sd of [-1, 1]) { p.ell(cx + sd * 0.97 * H.a, hc + 0.5 * H.b, 0.2 * H.a, 0.78 * H.b, O.hair, ow * 0.7); p.stroke([[cx + sd * 0.93 * H.a, hc + 0.05 * H.b], [cx + sd * 1.0 * H.a, hc + 0.9 * H.b]], 2 * u, "#ffffff30"); }
  if (O.earrings) for (const sd of [-1, 1]) { p.ell(cx + sd * 0.84 * H.a, hc + 0.36 * H.b, 5.5 * u, 5.5 * u, "#fbf7ee", 1.6 * u); p.dot(cx + sd * 0.84 * H.a - 1.5 * u, hc + 0.34 * H.b - 1.5 * u, 1.6 * u, "#ffffff"); }
  if (O.flowerClip) { const fx = cx - 0.62 * H.a, fy = hc - 0.72 * H.b; for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; p.ell(fx + Math.cos(a) * 8 * u, fy + Math.sin(a) * 8 * u, 7 * u, 7 * u, O.flowerClip, 1.2 * u); } p.dot(fx, fy, 4.5 * u, "#ffd84a"); }
  if (O.bun) { p.ell(cx, hc - 1.02 * H.b, 0.42 * H.a, 0.3 * H.b, O.hair, ow * 0.7); if (O.crown) for (let i = -3; i <= 3; i++) p.dot(cx + i * 0.2 * H.a, hc - 0.92 * H.b - Math.cos(i / 3) * 0.12 * H.b, 4.5 * u, "#e2b04a"); }
  if (O.glasses) for (const sd of [-1, 1]) { p.g.save(); p.g.fillStyle = "rgba(220,240,255,.25)"; p.ell(cx + 7 * u * facing + sd * 15 * u, hc - 6 * u, 13 * u, 11 * u, "rgba(220,240,255,.25)", 2.6 * u); p.g.restore();
    if (sd < 0) p.stroke([[cx + 7 * u * facing - 2 * u, hc - 8 * u], [cx + 7 * u * facing + 2 * u, hc - 8 * u]], 2.4 * u); if (opts.glint) p.dot(cx + 7 * u * facing + sd * 15 * u, hc - 6 * u, 9 * u, "#fff6a8"); }
  if (O.shades) { for (const sd of [-1, 1]) p.ell(cx + 7 * u * facing + sd * 15 * u, hc - 6 * u, 14 * u, 10 * u, "#141218", 2.6 * u);
    p.stroke([[cx + 7 * u * facing - 3 * u, hc - 8 * u], [cx + 7 * u * facing + 3 * u, hc - 8 * u]], 2.6 * u); p.dot(cx + 7 * u * facing - 19 * u, hc - 10 * u, 3 * u, "#ffffff"); }
  if (O.chefHat) { const top = hc - 1.05 * H.b; // tall puffy chef hat
    p.poly(rrect(cx - 0.62 * H.a, top - 0.5 * H.b, cx + 0.62 * H.a, top + 0.12 * H.b, 6 * u), "#ffffff", 2.4 * u);
    for (const [dx, dy, r_] of [[-0.42, -0.62, 0.36], [0, -0.78, 0.42], [0.42, -0.62, 0.36]]) p.ell(cx + dx * H.a, top + dy * H.b, r_ * H.a, r_ * 0.8 * H.b, "#ffffff", 2.4 * u);
    p.band([[cx - 0.64 * H.a, top + 0.06 * H.b], [cx + 0.64 * H.a, top + 0.06 * H.b]], "#e6e2d8", 0.08 * H.b, 1.2 * u); }
  if (O.glassesUp) for (const sd of [-1, 1]) { p.ell(cx + sd * 15 * u, hc - 0.62 * H.b, 12 * u, 9 * u, "rgba(220,240,255,.35)", 2.4 * u); if (sd < 0) p.stroke([[cx - 3 * u, hc - 0.64 * H.b], [cx + 3 * u, hc - 0.64 * H.b]], 2.2 * u); }
  if (O.headband) { p.band([[cx - 1.02 * H.a, hc - 0.5 * H.b], [cx + 1.02 * H.a, hc - 0.5 * H.b]], O.headband, 9 * u, 1.6 * u); p.poly([[cx + 1.0 * H.a, hc - 0.5 * H.b], [cx + 1.25 * H.a, hc - 0.3 * H.b], [cx + 1.18 * H.a, hc - 0.55 * H.b]], O.headband, 1.4 * u); }
  if (O.motoHelm) { // half helmet + visor
    const hp2 = ellPts(cx, hc - 0.18 * H.b, H.a * 1.12, H.b * 1.02, 180, 360, 0, 40);
    p.shadedFill(hp2, O.motoHelm, mul(O.motoHelm, [0.62, 0.62, 0.7]), light, H.a, 0.4); p.poly(hp2, null, ow * 0.8);
    p.band([[cx - H.a * 1.1, hc - 0.2 * H.b], [cx + H.a * 1.1, hc - 0.2 * H.b]], "#1a1a22", 7 * u, 1.4 * u, "round");
    p.stroke(ellPts(cx - 18 * u, hc - 0.75 * H.b, 0.3 * H.a, 0.15 * H.b, 200, 300, 0, 12), 5 * u, "#ffffff77");
    for (const sd of [-1, 1]) p.stroke([[cx + sd * H.a * 0.98, hc - 0.15 * H.b], [cx + sd * H.a * 0.7, hc + 0.75 * H.b]], 1.8 * u, "#1a1a22"); }
  if (opts.soot) { const g = p.g; g.save(); g.globalAlpha = 0.55; for (const [dx, dy, r] of [[-0.45, 0.2, 16], [0.4, 0.35, 13], [0.1, -0.3, 11], [-0.15, 0.55, 10], [0.55, -0.1, 9]]) p.ell(cx + dx * H.a, hc + dy * H.b, r * u, r * 0.8 * u, "#2a2622", 0); g.restore(); }
  if (opts.afro) { const col = O.hair || "#2a1a10"; for (let i = 0; i < 11; i++) { const a = Math.PI * (1.05 + 0.9 * i / 10), r = 0.42 * H.a;
      p.ell(cx + Math.cos(a) * 0.95 * H.a, hc - 0.35 * H.b + Math.sin(a) * 1.0 * H.b, r, r, col, ow * 0.6); }
    p.ell(cx, hc - 1.05 * H.b, 0.95 * H.a, 0.55 * H.b, col, 0);
    for (let i = 0; i < 6; i++) p.dot(cx + (i - 2.5) * 0.3 * H.a, hc - 1.2 * H.b + (i % 2) * 0.2 * H.b, 3 * u, "#5a5048"); }
  if (O.headset) { p.stroke(curve([cx - 0.8 * H.a, chin + 0.02 * HH], [cx, chin + 0.16 * HH], [cx + 0.8 * H.a, chin + 0.02 * HH]), 5 * u, O.headset);
    for (const sd of [-1, 1]) p.ell(cx + sd * 0.82 * H.a, chin + 0.01 * HH, 16 * u, 19 * u, O.headset, 2.4 * u); }
  if (O.rollers) for (let i = -2; i <= 2; i++) p.ell(cx + i * 0.32 * H.a, hc - 0.98 * H.b + Math.abs(i) * 0.12 * H.b, 13 * u, 9 * u, O.rollers, 2.2 * u);
  if (O.mukena) { const g = p.g; g.save(); g.lineCap = "round";
    const arc = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * (0.92 - 1.84 * i / 24) + Math.PI / 2; arc.push([cx + Math.cos(a) * 1.08 * H.a, hc - 0.05 * H.b - Math.sin(a) * 1.12 * H.b]); }
    p.stroke(arc, 0.42 * H.a, "#14101a"); p.stroke(arc, 0.34 * H.a, O.mukena); g.restore();
    p.stroke([[cx - 0.95 * H.a, hc + 0.7 * H.b], [cx, hc + 1.05 * H.b], [cx + 0.95 * H.a, hc + 0.7 * H.b]], 0.3 * H.a, O.mukena); }
  if (O.beanie) { const top = hc - 0.62 * H.b; p.ell(cx, top - 0.18 * H.b, 0.98 * H.a, 0.62 * H.b, O.beanie, ow * 0.7);
    p.band([[cx - 1.0 * H.a, top + 0.22 * H.b], [cx + 1.0 * H.a, top + 0.22 * H.b]], mix(O.beanie, INK, 0.25), 0.2 * H.b, ow * 0.6);
    for (let i = -3; i <= 3; i++) p.stroke([[cx + i * 0.26 * H.a, top + 0.14 * H.b], [cx + i * 0.26 * H.a, top + 0.3 * H.b]], 1.6 * u, mix(O.beanie, INK, 0.5));
    p.ell(cx, top - 0.82 * H.b, 0.22 * H.a, 0.2 * H.b, "#f4f1ea", ow * 0.6); }
  if (O.earbuds && !opts.noEar) { for (const sd of [-1, 1]) { p.ell(cx + sd * 1.0 * H.a, hc + 0.12 * H.b, 7 * u, 9 * u, "#ffffff", 2 * u); }
    p.stroke(curve([cx - 1.0 * H.a, hc + 0.25 * H.b], [cx - 0.5 * H.a, chin + 0.12 * HH], [cx, chin + 0.3 * HH]), 1.6 * u, "#f4f1ea"); p.stroke(curve([cx + 1.0 * H.a, hc + 0.25 * H.b], [cx + 0.5 * H.a, chin + 0.12 * HH], [cx, chin + 0.3 * HH]), 1.6 * u, "#f4f1ea"); }
  if (O.slick) { p.band([[cx - 0.85 * H.a, hc - 0.72 * H.b], [cx + 0.2 * H.a, hc - 0.95 * H.b]], "rgba(255,255,255,0.55)", 4 * u, 0); }
  if (O.scarf) { const sc = O.scarf, sd = mix(sc, INK, 0.25); // syal melingkar + ujung menjuntai (bukan kotak lurus)
    p.stroke(curve([cx - 0.62 * H.a, chin + 0.02 * HH], [cx, chin + 0.13 * HH], [cx + 0.62 * H.a, chin + 0.02 * HH]), 0.085 * HH + ow, INK);
    p.stroke(curve([cx - 0.62 * H.a, chin + 0.02 * HH], [cx, chin + 0.13 * HH], [cx + 0.62 * H.a, chin + 0.02 * HH]), 0.085 * HH, sc);
    const tx = cx + 0.3 * H.a; p.poly([[tx - 9 * u, chin + 0.1 * HH], [tx + 9 * u, chin + 0.1 * HH], [tx + 12 * u, chin + 0.42 * HH], [tx - 4 * u, chin + 0.44 * HH]], sc, ow * 0.6);
    for (const yy of [0.36, 0.4]) p.stroke([[tx - 3 * u, chin + yy * HH], [tx + 10 * u, chin + (yy - 0.01) * HH]], 1.6 * u, sd); }
  if (O.shadesUp && !O.turban) { const sy = hc - 0.62 * H.b; // kacamata hitam di atas kepala
    p.stroke([[cx - 34 * u, sy + 2 * u], [cx + 34 * u, sy + 2 * u]], 2.4 * u, "#141218");
    for (const sd of [-1, 1]) p.ell(cx + sd * 16 * u, sy, 14 * u, 8 * u, "#141218", 2.2 * u); p.ell(cx - 20 * u, sy - 2 * u, 4 * u, 2 * u, "#ffffff66", 0); }
  if (O.turban) { const top = hc - 0.85 * H.b; p.ell(cx, top, 1.08 * H.a, 0.62 * H.b, O.turban, ow * 0.7); p.ell(cx + 0.15 * H.a, top - 0.45 * H.b, 0.62 * H.a, 0.42 * H.b, O.turban, ow * 0.7);
    for (const k of [-0.5, 0, 0.5]) p.stroke([[cx + k * H.a - 10 * u, top - 0.1 * H.b], [cx + k * H.a + 10 * u, top + 0.2 * H.b]], 1.6 * u, "#d8dde4"); }
  if (O.hardhat) { const top = hc - 0.75 * H.b; p.ell(cx, top, 0.98 * H.a, 0.62 * H.b, O.hardhat, ow * 0.7); p.band([[cx - 1.18 * H.a, top + 0.42 * H.b], [cx + 1.18 * H.a, top + 0.42 * H.b]], O.hardhat, 0.14 * H.b, ow * 0.6);
    p.band([[cx, top - 0.55 * H.b], [cx, top + 0.3 * H.b]], mix(O.hardhat, INK, 0.2), 6 * u, 0); }
  if (O.leaves) { const top = hc - 0.95 * H.b; // daun kamuflase di atas kepala
    for (const [dx, dy, rot, c] of [[-0.75, 0.15, -0.9, "#3f8a3a"], [-0.35, -0.25, -0.4, "#5aa848"], [0.05, -0.38, 0.05, "#3f8a3a"], [0.45, -0.25, 0.45, "#6ab850"], [0.8, 0.12, 0.9, "#4a9a40"]]) {
      const x = cx + dx * H.a, y = top + dy * H.b; p.g.save(); p.g.translate(x, y); p.g.rotate(rot); p.ell(0, 0, 0.16 * H.a, 0.36 * H.b, c, ow * 0.5); p.g.restore();
      p.stroke([[x, y + 0.3 * H.b], [x + Math.sin(rot) * 0.3 * H.b, y - 0.25 * H.b]], 1.4 * u, "#1f4a1c"); } }
  const hairFn = () => { // gaya rambut tambahan (contoh: jambul, mohawk, belahTengah, spiky, kuncir, keriting, poniSamping, cepak)
    const st = opts.hairStyle || O.hairStyle, col = O.hair || "#2a1a10", hi = mix(col, "#ffffff", 0.4), dk = mix(col, "#000000", 0.35), lw = ow * 0.75, d = facing || 1, A = H.a, B = H.b;
    const P = (pts) => pts.map(([x, y]) => [cx + x * A * d, hc + y * B]);
    const smooth = (pts, k = 3) => { let q = pts; for (let n = 0; n < k; n++) { const r = []; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; r.push([0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]], [0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]]); } q = r; } return q; };
    const blob = (pts, c = col) => { const s = smooth(P(pts)); p.poly(s, c, lw); return s; };
    if (st === "jambul") { // jambul tinggi melengkung ke depan (gaya rockabilly)
      const s = blob([[-0.95, -0.45], [-0.85, -1.05], [-0.35, -1.55], [0.35, -1.75], [1.0, -1.5], [1.05, -1.15], [0.7, -1.2], [0.55, -0.95], [0.2, -0.85], [0.95, -0.5]]);
      p.clip(s, () => { p.stroke(curve(...P([[-0.55, -1.0], [0, -1.6], [0.75, -1.4]])), 0.1 * B, hi); for (const k of [-0.3, 0.1, 0.5]) p.stroke(curve(...P([[k - 0.4, -0.7], [k, -1.4], [k + 0.45, -1.45]])), 1.6 * u, dk); });
    } else if (st === "mohawk") { // mohawk: sirip tebal di tengah kepala
      const sp = [[-0.42, -0.85]], fins = [[-0.5, -1.35], [-0.28, -1.62], [0.0, -1.78], [0.3, -1.62], [0.52, -1.35]], bs = [[-0.3, -1.15], [-0.1, -1.3], [0.18, -1.3], [0.36, -1.15]];
      for (let i = 0; i < fins.length; i++) { sp.push(fins[i]); if (i < bs.length) sp.push(bs[i]); } sp.push([0.42, -0.85]);
      const pts = P(sp); p.poly(pts, col, lw); p.clip(pts, () => { p.stroke(curve(...P([[-0.35, -1.15], [0, -1.55], [0.35, -1.2]])), 0.07 * B, hi); for (const k of [-0.2, 0, 0.2]) p.stroke(P([[k, -0.95], [k * 1.4, -1.5]]), 1.5 * u, dk); });
    } else if (st === "belahTengah") { // rambut belah tengah ala oppa Korea (curtain)
      for (const sd of [-1, 1]) { const s = smooth([[cx, hc - 1.12 * B], [cx + sd * 0.7 * A, hc - 1.05 * B], [cx + sd * 1.05 * A, hc - 0.6 * B], [cx + sd * 1.0 * A, hc - 0.2 * B], [cx + sd * 0.72 * A, hc - 0.42 * B], [cx + sd * 0.35 * A, hc - 0.5 * B], [cx + sd * 0.08 * A, hc - 0.85 * B]]);
        p.poly(s, col, lw); p.clip(s, () => { p.stroke(curve([cx + sd * 0.15 * A, hc - 1.0 * B], [cx + sd * 0.6 * A, hc - 0.95 * B], [cx + sd * 0.85 * A, hc - 0.5 * B]), 0.07 * B, hi); p.stroke(curve([cx + sd * 0.1 * A, hc - 0.9 * B], [cx + sd * 0.45 * A, hc - 0.7 * B], [cx + sd * 0.55 * A, hc - 0.48 * B]), 1.5 * u, dk); }); }
    } else if (st === "spiky") { // duri-duri ala anime
      const sp = [[-1.0, -0.4]]; const tips = [[-1.25, -0.72], [-1.05, -1.3], [-0.55, -1.62], [0.05, -1.78], [0.62, -1.6], [1.1, -1.28], [1.28, -0.72]], bases = [[-0.95, -0.85], [-0.7, -1.2], [-0.25, -1.32], [0.35, -1.32], [0.78, -1.2], [0.98, -0.85]];
      for (let i = 0; i < tips.length; i++) { sp.push(tips[i]); if (i < bases.length) sp.push(bases[i]); } sp.push([1.0, -0.4]);
      const pts = P(sp); p.poly(pts, col, lw); p.clip(pts, () => p.stroke(curve(...P([[-0.6, -0.95], [0, -1.4], [0.6, -1.0]])), 0.08 * B, hi));
    } else if (st === "kuncir") { // man bun / kuncir atas
      p.ell(cx - 0.05 * A * d, hc - 1.28 * B, 0.36 * A, 0.28 * B, col, lw); p.stroke(curve([cx - 0.25 * A, hc - 1.38 * B], [cx - 0.05 * A, hc - 1.5 * B], [cx + 0.2 * A, hc - 1.4 * B]), 0.05 * B, hi);
      p.band([[cx - 0.28 * A, hc - 1.04 * B], [cx + 0.18 * A, hc - 1.04 * B]], "#d8322f", 0.08 * B, 1.4 * u);
      for (const k of [-0.6, -0.2, 0.2, 0.6]) p.stroke(curve([cx + k * A, hc - 0.45 * B], [cx + k * 0.6 * A, hc - 0.85 * B], [cx - 0.05 * A, hc - 1.05 * B]), 1.4 * u, dk);
    } else if (st === "keriting") { // keriting kecil-kecil (kribo mini)
      const cs = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 9 - r * 2; i++) { const t = (i + 0.5) / (9 - r * 2), a = Math.PI * (1.08 + 0.84 * t); cs.push([cx + Math.cos(a) * (0.98 - r * 0.28) * A, hc - 0.2 * B + Math.sin(a) * (1.02 - r * 0.25) * B - r * 0.08 * B]); }
      for (const [x, y] of cs) p.ell(x, y, 0.2 * A, 0.18 * B, col, lw * 0.8);
      for (const [x, y] of cs) p.stroke(curve([x - 0.08 * A, y - 0.02 * B], [x, y - 0.1 * B], [x + 0.08 * A, y - 0.02 * B]), 1.6 * u, hi);
    } else if (st === "poniSamping") { // poni lempar ke samping (emo / anak band)
      const s = blob([[-1.02, -0.5], [-0.95, -1.05], [-0.2, -1.25], [0.6, -1.15], [1.05, -0.85], [1.1, -0.35], [0.85, -0.55], [0.55, -0.3], [0.45, -0.52], [0.05, -0.55], [-0.5, -0.6]]);
      p.clip(s, () => { p.stroke(curve(...P([[-0.7, -0.95], [0.1, -1.1], [0.85, -0.75]])), 0.08 * B, hi); for (const k of [-0.4, 0, 0.4]) p.stroke(curve(...P([[k - 0.3, -1.05], [k + 0.2, -0.85], [k + 0.55, -0.5]])), 1.6 * u, dk); });
    } else if (st === "cepak") { // cepak / potongan tentara: atas rata dan pendek
      const pts = smooth(P([[-1.0, -0.4], [-1.0, -0.9], [-0.82, -1.1], [0.82, -1.1], [1.0, -0.9], [1.0, -0.4], [0.75, -0.55], [-0.75, -0.55]]), 2);
      p.poly(pts, col, lw); p.clip(pts, () => { for (let i = 0; i < 46; i++) p.dot(cx + (((i * 0.618) % 1) * 1.9 - 0.95) * A, hc - (0.6 + ((i * 0.37) % 1) * 0.5) * B, 1.3 * u, mix(col, "#ffffff", 0.22)); p.stroke(P([[-0.75, -1.02], [0.75, -1.02]]), 0.06 * B, hi); });

    }
  };
  if (O.hairStyle || opts.hairStyle) { // gaya rambut tambahan. Pakai peci: rambut tertutup (hanya pinggir) kecuali hairPop = rambut nyembul dari peci
    if (O.peci && !opts.noPeci && !opts.afro && !(O.hairPop || opts.hairPop)) p.clip(ellPts(cx, hc - 0.02 * H.b, 1.08 * H.a, 1.07 * H.b, 0, 360, 0, 48), hairFn); else hairFn();
  }
  const peciTinggi = (opts.peciStyle || O.peciStyle) === "tinggi";
  if (O.peci && peciTinggi && !opts.afro && !O.motoHelm && !opts.noPeci) { // peci tinggi beludru (peciTall = tinggi relatif, 1 = 2x tinggi kepala)
    const T = (opts.peciTall || O.peciTall || 1) * 2.1 * H.b, bot = hc - 0.52 * H.b, top = bot - T, wb = 0.86 * H.a, wt = 0.8 * H.a, r = 0.3 * H.a, col = O.peciCol || "#121016";
    const pts = []; const N = 10;
    pts.push([cx - wb, bot + 0.04 * H.b]);
    for (let j = 0; j <= N; j++) { const t = j / N; pts.push([cx - wb + (wb - wt) * t, bot - (T - r) * t]); }
    for (let j = 0; j <= N; j++) { const a = Math.PI + Math.PI / 2 * j / N; pts.push([cx - wt + r + Math.cos(a) * r, top + r + Math.sin(a) * r]); }
    for (let j = 0; j <= N; j++) { const a = -Math.PI / 2 + Math.PI / 2 * j / N; pts.push([cx + wt - r + Math.cos(a) * r, top + r + Math.sin(a) * r]); }
    for (let j = 0; j <= N; j++) { const t = j / N; pts.push([cx + wt + (wb - wt) * t, top + r + (bot - top - r) * t]); }
    pts.push([cx + wb, bot + 0.04 * H.b]); for (let j = 1; j < 12; j++) { const t = j / 12; pts.push([cx + wb - 2 * wb * t, bot + 0.04 * H.b + Math.sin(Math.PI * t) * 0.07 * H.b]); }
    p.poly(pts, col, 0);
    p.clip(pts, () => { // beludru doff: sisi kanan lebih gelap, kiri sedikit terang, serat halus
      p.poly([[cx + 0.45 * wb, top - 5 * u], [cx + wb + 5 * u, top - 5 * u], [cx + wb + 5 * u, bot + 0.1 * H.b], [cx + 0.5 * wb, bot + 0.1 * H.b]], "rgba(0,0,0,0.35)", 0);
      p.poly([[cx - wb - 5 * u, top - 5 * u], [cx - 0.55 * wb, top - 5 * u], [cx - 0.6 * wb, bot + 0.1 * H.b], [cx - wb - 5 * u, bot + 0.1 * H.b]], "rgba(255,255,255,0.07)", 0);
      for (let j = -3; j <= 3; j++) p.stroke([[cx + j * 0.22 * wt, top + 0.08 * T], [cx + j * 0.24 * wb, bot]], 1 * u, "rgba(255,255,255,0.018)");
      p.stroke(ellPts(cx, top + 0.05 * T, 0.55 * wt, 0.035 * T, 205, 335, 0, 16), 0.03 * H.a, "rgba(255,255,255,0.08)"); });
    p.poly(pts, null, ow * 0.7);
  }
  if (O.peci && !peciTinggi && !opts.afro && !O.motoHelm && !opts.noPeci) { // peciSize: 1 = ukuran lama, 1.3 = besar
    const k = opts.peciSize || O.peciSize || 1, bot = hc - (0.72 - 0.3 * (k - 1)) * H.b, ht = 0.52 * k * H.b, w = 0.66 * (1 + 0.6 * (k - 1)) * H.a, top = bot - ht, col = O.peciCol || "#101018";
    const pp = rrect(cx - w, top, cx + w, bot, (6 + 4 * (k - 1)) * u); p.poly(pp, col, ow * 0.6);
    if (k > 1) p.clip(pp, () => p.stroke([[cx - 0.75 * w, top + 0.22 * ht], [cx + 0.1 * w, top + 0.16 * ht]], 0.08 * ht, "rgba(255,255,255,0.13)"));
    p.band([[cx - 0.97 * w, bot - 0.2 * ht], [cx + 0.97 * w, bot - 0.2 * ht]], "#e2b04a", 3 * u * (1 + 0.5 * (k - 1)), 0); }
  if (O.bedhead) for (let i = 0; i < 7; i++) { const a = rad(-160 + i * 23), x0 = cx + Math.cos(a) * H.a * 0.85, y0 = hc + Math.sin(a) * H.b * 0.88, x1 = cx + Math.cos(a + (i % 2 ? 0.25 : -0.2)) * H.a * 1.28, y1 = hc + Math.sin(a + (i % 2 ? 0.25 : -0.2)) * H.b * 1.3;
    p.poly([[x0 - 9 * u, y0], [x1, y1], [x0 + 9 * u, y0]], O.hair, 2.4 * u); }
  if (O.wet) for (let i = 0; i < 4; i++) p.ell(cx + (i - 1.5) * 26 * u, hc - 0.7 * H.b + (i % 2) * 12 * u, 3.5 * u, 6 * u, "#9fd4ff", 1.6 * u);
  if (O.sweat || opts.sweat) for (const s of [-1, 1]) p.ell(cx + s * 0.95 * H.a, hc - 0.3 * H.b, 4.5 * u, 8 * u, "#9fd4ff", 1.8 * u);
  if (O.brows) for (const s of [-1, 1]) p.ell(cx + 7 * u * facing + s * 14 * u, hc - 20 * u, 11 * u, 5 * u, O.brows, 2 * u);
  if (O.browsBold) for (const s of [-1, 1]) { const bx = cx + 7 * u * facing + s * 15 * u, by = hc - 13.5 * u; p.poly([[bx - s * 15 * u, by + 4 * u], [bx - s * 7 * u, by - 4 * u], [bx + s * 5 * u, by - 7 * u], [bx + s * 17 * u, by + 1 * u], [bx + s * 5 * u, by - 1 * u], [bx - s * 7 * u, by + 2 * u]], O.browsBold, 1.2 * u); } // alis lukis tebal
  if (O.beard) { // re-draw the mouth over the beard for open mouths
    if (expr === "shock" || expr === "snore") p.ell(cx + 8 * u * facing, hc + 22 * u, 6 * u, 7 * u, "#5a1e28", 2 * u);
  }
  p.rot = null;
  { const a = arms.find((x) => x.mic); if (a) { const [hx, hy] = a.pts[2]; p.band([[hx, hy + 8 * u], [hx, hy - 10 * u]], "#2b2f3a", 6 * u, 1.6 * u, "round"); p.ell(hx, hy - 16 * u, 9 * u, 10 * u, "#5d6470", 2.4 * u);
    p.clip(ellPts(hx, hy - 16 * u, 9 * u, 10 * u, 0, 360, 0, 24), () => { for (let i = -2; i <= 2; i++) { p.stroke([[hx + i * 4 * u, hy - 27 * u], [hx + i * 4 * u, hy - 5 * u]], 1 * u, "#2b2f3a"); p.stroke([[hx - 10 * u, hy - 16 * u + i * 4 * u], [hx + 10 * u, hy - 16 * u + i * 4 * u]], 1 * u, "#2b2f3a"); } });
    p.dot(hx, hy + 2 * u, 5.5 * u, armCol); } }
  if (arms.some((a) => a.swirl)) { // cuckoo swirl next to the temple
    const a = arms.find((x) => x.swirl), [hx, hy] = a.pts[2], ph = opts.swirl || 0, pts = [];
    for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 4 + ph, r = (4 + i * 0.7) * u; pts.push([hx + Math.cos(t) * r, hy - 40 * u + Math.sin(t) * r]); }
    p.stroke(pts, 3 * u, "#ffffff"); p.stroke(pts, 1.4 * u, INK);
  }
};

/** loose helmet prop card (lifted off the old soldier) */
export const helmetCard = (p) => {
  const H = headBlob(3, 118, 0), u = 2 * H.a / 100, hc = 560, light = rad(-120), thick = thickAngle(light), ow = 5 * u;
  galea(p, H, 300, hc, light, thick, ow, true, u);
  const bandY = hc - H.b * 0.42, bp = ellPts(300, bandY, H.a * 1.05, H.b * 0.66, 180, 360, 0, 48);
  // dark inside visible from below
  p.ell(300, bandY, H.a * 1.05, 0.12 * H.b, "#2a221e", 0);
  p.shadedFill(bp, "#8f8a7e", mul("#8f8a7e", [0.62, 0.64, 0.72]), light, H.a, 0.4);
  p.clip(bp, () => { for (let i = 0; i < 9; i++) p.ell(300 + Math.sin(i * 2.3) * 0.8 * H.a, bandY - (0.08 + 0.5 * ((i * 0.37) % 1)) * H.b, (4 + (i % 3) * 2) * u, (2.5 + (i % 2)) * u, "#8a4b22", 0); });
  p.poly(bp, null, ow * 0.9);
  p.band([[300 - H.a * 1.05, bandY], [300 + H.a * 1.05, bandY]], "#a88a4a", 7 * u, 1.8 * u, "round");
  cheeks(p, H, 300, hc, light, ow, true, u);
};

/** ZZZ for the sleeping guard */
export const fxZ = (p, t) => {
  const g = p.g; g.save(); g.font = "900 120px Arial Black, Arial"; g.lineJoin = "round";
  for (let i = 0; i < 3; i++) {
    const k = (t + i / 3) % 1, x = 220 + i * 70 + Math.sin(k * 6) * 20, y = 700 - k * 500, s = 0.5 + k * 0.7;
    g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = Math.min(1, (1 - k) * 2.5);
    g.lineWidth = 16; g.strokeStyle = INK; g.strokeText("Z", 0, 0); g.fillStyle = "#ffffff"; g.fillText("Z", 0, 0); g.restore();
  }
  g.restore();
};
/** falling leaf */
export const fxLeaf = (p, col) => { p.poly([[300, 380], [420, 470], [300, 620], [180, 470]], col, 14); p.stroke([[300, 400], [300, 600]], 8); };
/** dust cloud puff (k 0..1 growth) */
export const fxDust = (p, k, col = "#e8dcc4") => {
  const g = p.g; g.save(); g.globalAlpha = Math.max(0, 1 - k * k);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, r = 90 + 150 * k; p.ell(300 + Math.cos(a) * r, 520 + Math.sin(a) * r * 0.6, 120 + 60 * k, 100 + 50 * k, col, 12); }
  p.ell(300, 520, 170 + 110 * k, 140 + 80 * k, col, 0);
  g.restore();
};
export const fxDrip = (p) => p.ell(300, 500, 40, 64, "#9fd4ff", 10);
export const fxWood = (p, seed) => { p.poly([[200, 420], [400, 400], [420, 560], [230, 600]], "#5b3d22", 14); p.stroke([[240, 450], [380, 440]], 6, "#3a2614"); p.ell(330, 520, 26, 18, "#4d7a32", 0); };

export const headCenter = (seed = 3) => { const H = headBlob(seed, 118, 0), HH = 2 * H.b; return 975 - 1.38 * HH - 1.08 * HH - H.b; };

// ---------------- "Otw" props / fx ----------------
/** chat bubble: text, me=true (green, tail right) or friend (white, tail left) */
export const fxBubble = (p, text, me = false, k = 1) => {
  const g = p.g; g.save();
  const fs = text.length > 16 ? 50 : text.length > 9 ? 62 : 78;
  g.font = `900 ${fs}px "DejaVu Sans", Arial, sans-serif`;
  const lines = []; { const words = text.split(" "); let cur = ""; for (const w of words) { const t = cur ? cur + " " + w : w; if (g.measureText(t).width > 470 && cur) { lines.push(cur); cur = w; } else cur = t; } lines.push(cur); }
  const tw = Math.max(...lines.map((l) => g.measureText(l).width)), lh = fs * 1.18, bw = tw + 70, bh = lines.length * lh + 50;
  const cx = 300, cy = 500; g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy);
  const x0 = cx - bw / 2, y0 = cy - bh / 2, x1 = cx + bw / 2, y1 = cy + bh / 2;
  const tail = me ? [[x1 - 70, y1 - 4], [x1 - 10, y1 + 50], [x1 - 30, y1 - 4]] : [[x0 + 30, y1 - 4], [x0 + 10, y1 + 50], [x0 + 70, y1 - 4]];
  const col = me ? "#c9f7b0" : "#ffffff";
  p.poly(tail, col, 9); p.poly(rrect(x0, y0, x1, y1, 34), col, 9); p.poly(tail.map(([x, y]) => [x, y - 9]), col, 0);
  g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle";
  lines.forEach((l, i) => g.fillText(l, cx, y0 + 25 + lh * (i + 0.5)));
  g.restore();
};
/** audience member seen from behind (dark silhouette with a warm rim) */
export const fxCrowd = (p, seed = 1, hue = 0) => {
  const r = (n) => (Math.sin(seed * 12.9898 + n * 78.233) * 43758.5453) % 1, a = Math.abs;
  const body = ["#2a1f3a", "#33233f", "#2b2440", "#3a2638"][seed % 4];
  const sh = [[120, 1000], [130, 760], [190, 690], [410, 690], [470, 760], [480, 1000]];
  p.poly(sh, body, 0);
  const hr = 95 + a(r(1)) * 25; p.ell(300, 590, hr, hr * 1.08, body, 0);
  if (a(r(2)) > 0.5) p.ell(300, 520, hr * 0.9, hr * 0.6, "#1c1428", 0);
  p.stroke(ellPts(300, 590, hr, hr * 1.08, 200, 330, 0, 20), 9, "#ffb35c88");
  p.stroke([[190, 690], [130, 760]], 9, "#ffb35c66");
};
/** big question mark */
export const fxQ = (p) => { const g = p.g; g.save(); g.font = '900 380px "DejaVu Sans", Arial'; g.textAlign = "center"; g.lineJoin = "round"; g.lineWidth = 26; g.strokeStyle = INK; g.strokeText("?", 300, 640); g.fillStyle = "#ffd84a"; g.fillText("?", 300, 640); g.restore(); };
/** flying sock */
export const fxSock = (p, col = "#f4f1ea") => { p.poly([[250, 300], [330, 300], [335, 560], [430, 600], [430, 680], [250, 670]], col, 14); p.band([[250, 340], [330, 340]], "#3a7bd5", 20, 0); };
/** flying shirt */
export const fxShirt = (p, col = "#4fa36b") => { p.poly([[200, 380], [260, 350], [340, 350], [400, 380], [450, 470], [395, 500], [380, 460], [380, 650], [220, 650], [220, 460], [205, 500], [150, 470]], col, 14); };
/** laugh text burst "HAHA" (sound-effect lettering) */
export const fxHaha = (p, t) => { const g = p.g; g.save(); g.font = '900 120px "DejaVu Sans", Arial'; g.textAlign = "center"; g.lineJoin = "round";
  ["HA", "HA", "HA"].forEach((w, i) => { const k = Math.max(0, Math.min(1, t * 3 - i * 0.5)); if (!k) return; g.save(); g.translate(150 + i * 150, 560 - i * 60 - k * 40); g.rotate((i - 1) * 0.15); g.scale(k, k);
    g.lineWidth = 22; g.strokeStyle = INK; g.strokeText(w, 0, 0); g.fillStyle = "#ffd84a"; g.fillText(w, 0, 0); g.restore(); }); g.restore(); };
/** sweat drops / speed lines for running */
export const fxSpeed = (p) => { for (let i = 0; i < 5; i++) p.band([[100, 300 + i * 90], [500 - (i % 2) * 120, 300 + i * 90]], "#ffffff", 14, 6); };

// ---------------- intro / outro graphics ----------------
const bigText = (g, txt, x, y, size, fill, stroke = INK, lw = 26) => { g.font = `900 ${size}px "DejaVu Sans", Arial`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = lw; g.strokeStyle = stroke; g.strokeText(txt, x, y); g.fillStyle = fill; g.fillText(txt, x, y); };
/** show title "MALAM KOMEDI" with a star burst; t = spin phase */
export const fxTitle = (p, t = 0) => {
  const g = p.g; g.save();
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + t; g.fillStyle = i % 2 ? "#ffd84a55" : "#ff5fa244"; g.beginPath(); g.moveTo(300, 500); g.arc(300, 500, 420, a, a + Math.PI / 16); g.closePath(); g.fill(); }
  p.poly(rrect(20, 360, 580, 660, 40), "#241726", 0); p.poly(rrect(34, 374, 566, 646, 32), "#3a2350", 10);
  for (let i = 0; i < 14; i++) { const x = 50 + i * 38.5; p.ell(x, 386, 7, 7, i % 2 ? "#ffd84a" : "#fff3c4", 0); p.ell(x, 634, 7, 7, i % 2 ? "#fff3c4" : "#ffd84a", 0); }
  bigText(g, "MALAM", 300, 455, 118, "#ffd84a", INK, 22);
  bigText(g, "KOMEDI", 300, 565, 112, "#ff5fa2", INK, 22);
  for (const [x, y, r] of [[60, 300, 30], [540, 300, 26], [560, 720, 32], [50, 720, 24]]) { const pts = []; for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * 0.42 : r, b = k * Math.PI / 5 - Math.PI / 2 + t * 0.5; pts.push([x + rr * Math.cos(b), y + rr * Math.sin(b)]); } p.poly(pts, "#ffd84a", 6); }
  g.restore();
};
const thumb = (p, cx, cy, s, col) => { const P = (x, y) => [cx + x * s, cy + y * s];
  p.poly([P(-30, -5), P(-10, -5), P(-10, 40), P(-30, 40)], col, 0);
  p.poly([P(-6, -5), P(8, -40), P(14, -48), P(22, -44), P(20, -12), P(44, -12), P(48, -4), P(42, 40), P(-6, 40)], col, 0); };
export const fxLike = (p, pressed = false) => {
  const bg = pressed ? "#1f5fb8" : "#3a7bd5";
  p.poly(rrect(70, 400, 530, 600, 100), bg, 12); thumb(p, 175, 505, 1.5, "#ffffff");
  bigText(p.g, "LIKE", 365, 503, 92, "#ffffff", INK, 16);
};
export const fxSub = (p, pressed = false) => {
  p.poly(rrect(20, 410, 580, 590, 40), pressed ? "#8a8a8a" : "#e0352b", 12);
  bigText(p.g, pressed ? "SUBSCRIBED" : "SUBSCRIBE", 300, 502, pressed ? 70 : 78, "#ffffff", INK, 14);
};
export const fxBell = (p, swing = 0) => {
  const g = p.g; g.save(); g.translate(300, 380); g.rotate(swing); g.translate(-300, -380);
  p.poly([[300, 380], [372, 420], [390, 560], [430, 610], [170, 610], [210, 560], [228, 420]], "#ffd84a", 12);
  p.ell(300, 380, 22, 22, "#ffd84a", 10); p.ell(300, 636, 34, 26, "#ffd84a", 10);
  p.stroke([[250, 450], [242, 540]], 10, "#fff3c4"); g.restore();
  if (Math.abs(swing) > 0.05) for (const s of [-1, 1]) { p.stroke([[300 + s * 150, 430], [300 + s * 190, 400]], 12); p.stroke([[300 + s * 160, 500], [300 + s * 210, 500]], 12); }
};
export const fxCursor = (p, click = false) => {
  const s = click ? 0.85 : 1, P = (x, y) => [300 + x * s, 420 + y * s];
  p.poly([P(-40, -10), P(-40, -70), P(-20, -70), P(-20, -20), P(0, -30), P(20, -26), P(40, -20), P(52, 10), P(46, 80), P(-20, 80), P(-56, 20)], "#ffffff", 10);
  if (click) for (let i = 0; i < 5; i++) { const a = -Math.PI * (0.15 + i * 0.17); p.stroke([[300 - 30 + Math.cos(a) * 110, 350 + Math.sin(a) * 110], [300 - 30 + Math.cos(a) * 150, 350 + Math.sin(a) * 150]], 12, "#ffd84a"); }
};

// ---------------- "Kondangan" fx ----------------
export const fxRadar = (p, t) => { const g = p.g; g.save();
  p.ell(300, 500, 230, 230, "rgba(40,180,90,.25)", 10); p.ell(300, 500, 150, 150, null, 4); p.ell(300, 500, 70, 70, null, 4);
  g.strokeStyle = "#7dff9a"; g.lineWidth = 6; for (const r of [70, 150, 230]) { g.beginPath(); g.arc(300, 500, r, 0, 7); g.stroke(); }
  const a = t * Math.PI * 2; g.fillStyle = "rgba(125,255,154,.45)"; g.beginPath(); g.moveTo(300, 500); g.arc(300, 500, 230, a - 0.7, a); g.closePath(); g.fill();
  g.strokeStyle = "#d9ffe0"; g.lineWidth = 8; g.beginPath(); g.moveTo(300, 500); g.lineTo(300 + Math.cos(a) * 230, 500 + Math.sin(a) * 230); g.stroke();
  p.dot(300 + Math.cos(2.2) * 120, 500 + Math.sin(2.2) * 120, 16, "#ff5f5f"); g.restore(); };
export const fxCalendar = (p, year) => { p.poly(rrect(130, 280, 470, 720, 30), "#ffffff", 12); p.poly(rrect(130, 280, 470, 400, 30), "#d8453b", 0); p.poly([[130, 380], [470, 380], [470, 400], [130, 400]], "#d8453b", 0);
  for (const x of [200, 400]) p.poly(rrect(x - 12, 250, x + 12, 320, 10), "#5d6470", 6);
  const g = p.g; g.save(); g.font = '900 64px "DejaVu Sans", Arial'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.fillText("KONDANGAN", 300, 345 - 5 + 0, 320);
  g.font = '900 150px "DejaVu Sans", Arial'; g.fillStyle = INK; g.fillText(String(year), 300, 560); g.restore(); p.poly(rrect(130, 280, 470, 720, 30), null, 12); };
export const fxPlate = (p, full = 1) => { p.ell(300, 600, 200, 60, "#ffffff", 10); p.ell(300, 590, 150, 40, "#f1ece2", 0);
  for (let i = 0; i < Math.round(9 * full); i++) p.ell(230 + (i % 4) * 45 + (i > 3 ? 20 : 0), 575 - Math.floor(i / 4) * 32, 34, 24, i % 3 ? "#6b3a1f" : "#8a4b22", 6); };
export const fxConfetti = (p, t, seed = 1) => { for (let i = 0; i < 26; i++) { const x = (Math.sin(i * 12.9 + seed) * 0.5 + 0.5) * 560 + 20, y = ((i * 37 + t * 900) % 900) + 50;
  p.g.save(); p.g.translate(x, y); p.g.rotate(i + t * 8); p.poly([[-14, -7], [14, -7], [14, 7], [-14, 7]], ["#ffd84a", "#ff5fa2", "#7dd3ff", "#8be08b"][i % 4], 3); p.g.restore(); } };
export const fxGlow = (p) => { for (const s of [-1, 1]) { p.ell(300 + s * 70, 500, 60, 40, "rgba(255,40,40,.45)", 0); p.ell(300 + s * 70, 500, 24, 16, "#ff3b3b", 0); } };
export const fxHeart = (p) => { p.poly([[300, 640], [160, 500], [170, 410], [240, 380], [300, 430], [360, 380], [430, 410], [440, 500]], "#ff5f8a", 12); };

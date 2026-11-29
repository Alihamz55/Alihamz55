import { chromium } from 'playwright';
const CH = ["Stop The Wedding","Kondangan","Diundang Mantan 2","Fotografer Nikahan Mantan","Hayati Minta Balikan","Battle Gombal","Gombalin Cewek Genit","Kenalan Cewek di Facebook","Pacaran Sama AI","Malam Minggu Kelabu","Doa Jomblo Malam Minggu"];
const css = `<link rel="stylesheet" href="fonts/fonts.css"><style>body{margin:0;font-family:Fredoka,sans-serif;font-weight:700}</style>`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + process.cwd() + '/blank.html');
const shot = async (html, path, clip, transparent) => { await p.setContent(css + html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path, clip, omitBackground: transparent }); };
await shot(`<div style="width:1080px;height:1920px;background:radial-gradient(circle at 50% 40%,#ff7a59,#c0302c 55%,#5a1020);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center">
 <div style="font-size:64px;background:#14101a;padding:14px 40px;border-radius:40px;color:#ffd84a;margin-bottom:50px">MALAM KOMEDI</div>
 <div style="font-size:150px;line-height:1.05;text-shadow:0 10px 0 #14101a;-webkit-text-stroke:6px #14101a">ASEP DI<br>KONDANGAN</div>
 <div style="font-size:78px;margin-top:40px;color:#ffe9a0;-webkit-text-stroke:3px #14101a">MANTAN, GOMBAL<br>& JOMBLO 😭💍</div>
 <div style="font-size:54px;margin-top:70px;background:#fff;color:#c0302c;padding:12px 36px;border-radius:30px;border:6px solid #14101a">11 CERITA · 10 MENIT</div></div>`, 'intro.png');
for (let i = 0; i < CH.length; i++) await shot(`<div style="width:1080px;height:240px;display:flex;align-items:center;justify-content:center"><div style="display:flex;align-items:center;gap:18px;background:#14101acc;padding:16px 34px 16px 16px;border-radius:60px;border:5px solid #ffd84a">
 <div style="width:86px;height:86px;border-radius:50%;background:#ffd84a;color:#14101a;font-size:58px;display:flex;align-items:center;justify-content:center">${i + 1}</div>
 <div style="font-size:60px;color:#fff">${CH[i].toUpperCase()}</div></div></div>`, `ch${String(i + 1).padStart(2, '0')}.png`, { x: 0, y: 0, width: 1080, height: 240 }, true);
await b.close(); console.log('ok');

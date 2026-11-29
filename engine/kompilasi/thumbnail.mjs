import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage();
const css = `<link rel="stylesheet" href="fonts/fonts.css"><style>body{margin:0;font-family:Fredoka,sans-serif;font-weight:700}.t{-webkit-text-stroke:10px #14101a;paint-order:stroke fill}</style>`;
const go = async (w, h, html, path) => { await p.setViewportSize({ width: w, height: h }); await p.goto('file://' + process.cwd() + '/blank.html'); await p.setContent(css + html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path }); };
// 16:9 YouTube 1280x720
await go(1280, 720, `<div style="position:relative;width:1280px;height:720px;overflow:hidden;background:radial-gradient(circle at 30% 50%,#ffcf6a,#ff7a3c 45%,#c0302c)">
 <div style="position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 28% 55%,#ffffff22 0 10deg,transparent 10deg 20deg)"></div>
 <div style="position:absolute;left:34px;top:96px;width:560px;height:590px;border:12px solid #14101a;border-radius:34px;overflow:hidden;transform:rotate(-3deg);box-shadow:14px 14px 0 #14101a;background:url(asep_c.png) center 30%/cover"></div>
 <div class="t" style="position:absolute;right:40px;top:40px;width:640px;text-align:center;font-size:118px;line-height:0.98;color:#fff;transform:rotate(-3deg)">STOP THE<br><span style="color:#ffe14a">WEDDING!</span></div>
 <div class="t" style="position:absolute;right:300px;top:330px;width:400px;text-align:center;font-size:62px;line-height:1.05;color:#fff;-webkit-text-stroke:7px #14101a">ternyata cuma<br><span style="color:#ffe14a">LAPER</span> 🍛😭</div>
 <div style="position:absolute;right:50px;bottom:200px;width:240px;height:240px;border-radius:24px;border:8px solid #14101a;overflow:hidden;transform:rotate(4deg);background:url(ucup_c.png) center/cover"></div>
 <div style="position:absolute;right:60px;bottom:50px;background:#14101a;color:#ffd84a;font-size:52px;padding:10px 26px;border-radius:40px;transform:rotate(-2deg)">10 MENIT NGAKAK</div>
 <div style="position:absolute;left:24px;top:22px;background:#14101a;color:#fff;font-size:34px;padding:8px 22px;border-radius:30px">MALAM KOMEDI</div></div>`, 'thumbnail-kompilasi-1-16x9.png');
// 9:16 cover (TikTok/Facebook/Shorts) 1080x1920
await go(1080, 1920, `<div style="position:relative;width:1080px;height:1920px;overflow:hidden;background:url(asep.jpg) center/cover">
 <div style="position:absolute;inset:0;background:linear-gradient(#000a,transparent 35%,transparent 60%,#000c)"></div>
 <div class="t" style="position:absolute;top:150px;width:100%;text-align:center;font-size:170px;line-height:0.95;color:#fff">STOP THE<br><span style="color:#ffe14a">WEDDING!</span></div>
 <div class="t" style="position:absolute;bottom:330px;width:100%;text-align:center;font-size:84px;white-space:nowrap;color:#fff">ternyata cuma <span style="color:#ffe14a">LAPER</span> 😭</div>
 <div style="position:absolute;bottom:170px;left:50%;transform:translateX(-50%);background:#ffd84a;color:#14101a;font-size:64px;padding:14px 40px;border-radius:50px;border:8px solid #14101a;white-space:nowrap">KOMPILASI 10 MENIT</div></div>`, 'thumbnail-kompilasi-1-9x16.png');
await b.close(); console.log('ok');

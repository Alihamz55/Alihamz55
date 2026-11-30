// Perekam sederhana untuk adegan papercraft (pengganti capture.py yang butuh Python Playwright).
// Pakai jam tetap harness (window.__papercraft): restart(), lalu step(1/fps) per frame -> PNG -> ffmpeg -> MP4.
//
//   node papercraft/rekam.mjs <folder-proyek> still <detik> [detik ...]     -> <proyek>/frames/still-<detik>.png
//   node papercraft/rekam.mjs <folder-proyek> video <detik> [fps]           -> <proyek>/frames/video.mp4
// Opsi env: UKURAN=1080x1920 (default), PORT=8765
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [dir, mode, ...rest] = process.argv.slice(2);
const [W, H] = (process.env.UKURAN || '1080x1920').split('x').map(Number);
const PORT = Number(process.env.PORT || 8765);
const out = path.join(dir, 'frames');
fs.mkdirSync(out, { recursive: true });

const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: dir, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 800));
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(`[${m.type()}]`, m.text().slice(0, 300)); });
  const t0 = Date.now();
  await page.goto(`http://127.0.0.1:${PORT}/index.html?capture&size=${W}x${H}`);
  await page.waitForFunction(() => window.__papercraft && window.__papercraft.ready, null, { timeout: 300000 }).catch(() => {});
  if (errors.length) { console.log('ERROR halaman:', errors.join('\n')); process.exitCode = 1; }
  console.log(`build ${((Date.now() - t0) / 1000).toFixed(1)} s, pieces ${await page.evaluate(() => window.__papercraft?.pieces?.length ?? '?')}`);
  const canvas = page.locator('canvas');
  const goTo = async (sec, fps = 30) => page.evaluate(([s, f]) => { const p = window.__papercraft; p.restart(); const n = Math.round(s * f); for (let i = 0; i < n; i++) p.step(1 / f); }, [sec, fps]);
  if (mode === 'still') {
    for (const s of rest) { await goTo(Number(s)); const f = path.join(out, `still-${s}.png`); await canvas.screenshot({ path: f, timeout: 600000 }); console.log('->', f); }
  } else if (mode === 'video') {
    const sec = Number(rest[0]), fps = Number(rest[1] || 30), n = Math.round(sec * fps), tmp = path.join(out, 'tmp');
    fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp);
    await page.evaluate(() => window.__papercraft.restart());
    for (let i = 0; i < n; i++) {
      await page.evaluate((f) => window.__papercraft.step(1 / f), fps);
      await canvas.screenshot({ path: path.join(tmp, `f${String(i).padStart(4, '0')}.png`), timeout: 600000 });
      if (i % 30 === 0) console.log(`frame ${i}/${n} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
    }
    const mp4 = path.join(out, 'video.mp4');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(tmp, 'f%04d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', mp4]);
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log('->', mp4);
  }
} finally { await browser.close(); server.kill(); }

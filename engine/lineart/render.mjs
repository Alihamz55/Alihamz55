// node render.mjs <frames|test> [list]  — steps the scene by exactly 1/30 s per frame
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const [mode, list] = process.argv.slice(2);
const FPS = 30, TOTAL = 300;
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const errs = []; pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
await pg.goto('http://127.0.0.1:8765/index.html?debug');
await pg.waitForFunction(() => typeof window.__step === 'function');
await pg.evaluate(() => document.fonts.ready);
const want = mode === 'test' ? list.split(',').map(Number) : Array.from({ length: TOTAL }, (_, i) => i);
const dir = mode === 'test' ? 'test' : 'frames'; mkdirSync(dir, { recursive: true });
let cur = 0;
for (const fr of want) {
  if (fr > cur) { await pg.evaluate((s) => window.__step(s), (fr - cur) / FPS); cur = fr; }
  await pg.screenshot({ path: `${dir}/f${String(fr).padStart(4, '0')}.png` });
}
if (errs.length) console.error(errs.join('\n'));
await b.close();

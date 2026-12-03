// node render.mjs [query] [out.png]  — run from repo root
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright'); import http from 'http'; import fs from 'fs'; import path from 'path';
const root = process.cwd(), types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const srv = http.createServer((q, s) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); s.end(d); }); }).listen(8123);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1600, height: 1600 } });
p.on('console', m => console.log('[page]', m.text())); p.on('pageerror', e => console.log('[err]', e.message));
await p.goto('http://localhost:8123/branding/logo-asep-2d/' + (process.env.PAGE||'logo.html') + '?' + (process.argv[2] || ''));
await p.waitForFunction('window.ready === true', null, { timeout: 120000 });
const data = await p.evaluate(() => document.getElementById('out').toDataURL('image/png'));
fs.writeFileSync(process.argv[3] || 'out.png', Buffer.from(data.split(',')[1], 'base64'));
await b.close(); srv.close();

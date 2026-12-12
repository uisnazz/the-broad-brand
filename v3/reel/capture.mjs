// Render reel.html frame by frame with headless Chrome over CDP.  node capture.mjs <outdir> <fps> [from] [to]
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
const [out, fpsS, fromS, toS] = process.argv.slice(2);
const fps = +fpsS || 25; mkdirSync(out, { recursive: true });
const port = 9400 + Math.floor(Math.random() * 300);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, '--hide-scrollbars', '--disable-gpu', '--window-size=1600,1000', `--user-data-dir=/private/tmp/claude-501/s/014152156502/scratchpad/chrome-${port}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ver; for (let i = 0; i < 50; i++) { try { ver = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); if (ver.length) break; } catch { } await sleep(200); }
const ws = new WebSocket(ver.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pend = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1000, deviceScaleFactor: 1, mobile: false });
await send('Page.enable');
await send('Page.navigate', { url: 'http://localhost:4321/v3/reel/reel.html' });
for (let i = 0; i < 100 && !(await ev('window.__ready===true')); i++) await sleep(200);
const total = await ev('window.__total');
const from = fromS ? +fromS : 0, to = toS ? +toS : total;
const n0 = Math.round(from * fps), n1 = Math.round(to * fps);
for (let n = n0; n < n1; n++) {
  await ev(`window.__render(${n / fps})`);
  const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 93, clip: { x: 0, y: 0, width: 1600, height: 1000, scale: 1 } });
  writeFileSync(`${out}/f${String(n).padStart(5, '0')}.jpg`, Buffer.from(r.result.data, 'base64'));
  if (n % 100 === 0) console.log('frame', n, '/', n1);
}
ws.close(); chrome.kill(); console.log('done', n1 - n0, 'frames');

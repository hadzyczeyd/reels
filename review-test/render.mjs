// node render.mjs stills 1.5,3.2   |   node render.mjs segments 0,4,8   (waits for Geist before drawing)
import { createRequire } from 'node:module'; import fs from 'node:fs'; import { spawn } from 'node:child_process';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const [mode, list] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', e => console.log('[err]', e.message));
await p.goto('file://' + process.cwd() + '/web/index.html');
await p.evaluate(async () => { for (const f of ['700 70px Geist', '600 70px Geist', '500 70px Geist', '700 40px Poppins']) await document.fonts.load(f); });
if (mode === 'stills') {
  fs.mkdirSync('stills', { recursive: true });
  for (const t of list.split(',').map(Number)) { const d = await p.evaluate(f => { renderFrame(f); return grab(.9); }, Math.round(t * 30)); fs.writeFileSync(`stills/s_${t.toFixed(2)}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
} else {
  const spans = await p.evaluate(() => window.SHOT_SPANS), total = await p.evaluate(() => window.TOTAL_FRAMES); fs.mkdirSync('seg', { recursive: true });
  for (const id of list.split(',').map(Number)) {
    if (!spans[id]) continue;
    const f0 = Math.round(spans[id][0] * 30), f1 = id === spans.length - 1 ? total : Math.round(spans[id][1] * 30), out = `seg/shot_${String(id).padStart(2, '0')}.mp4`;
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', '30', out + '.part.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = f0; f < f1; f++) { const d = await p.evaluate(f => { renderFrame(f); return grab(.95); }, f); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); fs.renameSync(out + '.part.mp4', out); console.log('shot', id, f1 - f0);
  }
}
await b.close();

// node shoot.mjs [formats...]  -> out/<name>.png at exact size (deviceScaleFactor 1)
import { createRequire } from 'node:module';
import path from 'node:path';
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const ALL = { post: [1080, 1350], square: [1080, 1080], story: [1080, 1920], car1: [1080, 1350], car2: [1080, 1350], car3: [1080, 1350], car4: [1080, 1350], cover: [1920, 1080] };
const NAMES = { post: 'A-post-1080x1350', square: 'B-kvadrat-1080x1080', story: 'C-story-1080x1920', car1: 'D1-karusel-1080x1350', car2: 'D2-karusel-1080x1350', car3: 'D3-karusel-1080x1350', car4: 'D4-karusel-1080x1350', cover: 'E-cover-1920x1080' };
const list = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(ALL);
mkdirSync('out/slike', { recursive: true });
const b = await chromium.launch();
for (const f of list) {
  const [w, h] = ALL[f];
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await p.goto(pathToFileURL(path.resolve('poster.html')).href + '?f=' + f);
  await p.waitForFunction(() => window.READY);
  await p.evaluate(async () => { await Promise.all([...document.fonts].map(x => x.load().catch(() => {}))); await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); });
  const bad = await p.evaluate(() => [...document.fonts].filter(x => x.status === 'error').map(x => x.family));
  if (bad.length) console.warn('font errors', bad);
  await p.screenshot({ path: `out/slike/${NAMES[f]}.png` });
  console.log('->', NAMES[f]); await p.close();
}
await b.close();

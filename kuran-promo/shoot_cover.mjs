// node shoot_cover.mjs : out/cover-9x16.png and out/thumbnail-16x9.png from cover.html
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
for (const [f, w, h, out] of [['v', 1080, 1920, 'out/cover-9x16.png'], ['h', 1920, 1080, 'out/thumbnail-16x9.png']]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(pathToFileURL(path.resolve('cover.html')).href + '?f=' + f);
  await p.evaluate(async () => { await Promise.all([...document.fonts].map(x => x.load().catch(() => {}))); await document.fonts.ready; });
  await p.screenshot({ path: out }); await p.close();
}
await b.close(); console.log('covers done');

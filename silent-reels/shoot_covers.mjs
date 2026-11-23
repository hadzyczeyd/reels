import { createRequire } from 'node:module'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
for (const [k, name] of [['1', '01-brochure'], ['2', '02-hi-website'], ['3', '03-pov-2300']]) {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(pathToFileURL(path.resolve('cover.html')).href + '?c=' + k);
  await p.evaluate(async () => { await document.fonts.ready; await document.fonts.load('700 100px Geist'); await document.fonts.load("600 30px 'Geist Mono'"); });
  await p.screenshot({ path: `out/cover-${name}.png` }); await p.close();
}
await b.close(); console.log('covers done');

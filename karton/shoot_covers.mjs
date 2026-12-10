// node shoot_covers.mjs : full-size cover JPGs (1080x1920) from the reel pages at a chosen time
import { createRequire } from 'node:module';
import path from 'node:path'; import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const COVERS = [['A-20-kutija', 1.95], ['C-isti-poklon', 1.2], ['D-vas-proizvod', 1.15]];
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
for (const [d, t] of COVERS) {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(pathToFileURL(path.resolve(d, 'page.html')).href + '?render&cover');
  await p.waitForFunction(() => window.VIDEO && typeof window.seek === 'function');
  await p.evaluate(t => window.seek(t), t); await p.evaluate(t => window.seek(t), t);
  await p.screenshot({ path: `out/cover-${d}.jpg`, type: 'jpeg', quality: 92 }); await p.close();
  console.log('cover ->', `out/cover-${d}.jpg`);
}
await b.close();

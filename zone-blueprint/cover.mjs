// node cover.mjs -> ../covers/cover-blueprint.png (1080x1920). Frame 48.0 s of page.html (payoff: exploded, labelled, fixed page),
// with the title on top. Everything important sits between y 330 and 1620 (3:4 grid crop).
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await p.goto(pathToFileURL(path.resolve('page.html')).href + '?render');
await p.waitForFunction(() => window.VIDEO && typeof window.seek === 'function');
await p.evaluate(() => {
  window.seek(48.0);
  const layer = document.querySelector('#stage .layer');
  const hud = [...layer.children].find(e => e.style.zIndex === '100'); hud.style.display = 'none';
  const cam = layer.querySelector('.cam');
  cam.style.transform += ' translate(0px, 0px)';
  layer.style.transformOrigin = '50% 50%'; layer.style.transform = 'translateY(40px) scale(0.82)';
  const h = document.createElement('div');
  h.style.cssText = 'position:absolute;left:0;width:1080px;top:330px;text-align:center;font:600 118px Geist;letter-spacing:-0.05em;line-height:1.0;color:#EDEDEB;z-index:200';
  h.innerHTML = 'Your website,<br><span style="color:#FF4FA3">taken apart.</span>';
  document.getElementById('stage').appendChild(h);
  const m = document.createElement('div');
  m.style.cssText = "position:absolute;left:0;width:1080px;top:584px;text-align:center;font:500 26px 'Geist Mono';letter-spacing:.1em;text-transform:uppercase;color:#7D8186;z-index:200";
  m.textContent = '7 layers · 2 you never see';
  document.getElementById('stage').appendChild(m);
  const z = document.createElement('div');
  z.style.cssText = 'position:absolute;left:0;width:1080px;top:1680px;display:flex;justify-content:center;align-items:center;gap:14px;z-index:200';
  z.innerHTML = '<svg width="44" height="42" viewBox="175 188 649 622"><polygon fill="#FF4FA3" points="192,188 824,188 824,445 700,578 483,578 735,326 432,326"/><polygon fill="#FF4FA3" points="298,421 516,421 264,673 567,673 808,810 175,810 175,553"/></svg><span style="font:600 40px Geist;letter-spacing:-.03em;color:#EDEDEB">z-one<span style="color:#FF4FA3">.</span>dev</span>';
  document.getElementById('stage').appendChild(z);
});
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: '../covers/cover-blueprint.png' });
await b.close(); console.log('cover -> ../covers/cover-blueprint.png');

// Render preview stills at given seconds with one bundle: node stills.mjs prefix 1 2.5 4 ...
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'node:path';

const [prefix, ...secs] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browserExecutable = process.env.REMOTION_BROWSER ?? null;
const puppeteerInstance = await openBrowser('chrome', {browserExecutable});
const composition = await selectComposition({serveUrl, id: 'Explainer', inputProps: {captions: true}, puppeteerInstance});
for (const s of secs) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(Number(s) * 30));
  await renderStill({composition, serveUrl, frame, output: `out/${prefix}_${s}.png`, scale: 0.33, inputProps: {captions: true}, puppeteerInstance});
  console.log('ok', s);
}
await puppeteerInstance.close({silent: true});

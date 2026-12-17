// node v12/dumpcues.mjs v12/<dir>/page.html  -> writes <dir>/cues.py (DUR, CUES) for silent-reels/mix.py
import { createRequire } from 'node:module'; import { writeFileSync } from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const f = process.argv[2]; const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage();
await p.goto(pathToFileURL(path.resolve(f)).href + (process.argv[3] || '')); await p.waitForFunction(() => window.VIDEO && window.CUES);
const { d, c } = await p.evaluate(() => ({ d: window.VIDEO.duration, c: window.CUES.filter(x => x[0] >= 0 && x[0] < window.VIDEO.duration) }));
const py = `DUR = ${d}\nCUES = [\n` + c.sort((a, b) => a[0] - b[0]).map(x => `  (${x[0]}, '${x[1]}', ${x[2]}, ${x[3]}, ${x[4]}, ${x[5] === null ? 'None' : x[5]}),`).join('\n') + '\n]\n';
writeFileSync(path.join(path.dirname(f), 'cues.py'), py); console.log(c.length, 'cues'); await b.close();

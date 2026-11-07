// node topdf.cjs in.html out.pdf  -> A4 PDF via the pre-installed Chromium
const {chromium} = require('/opt/node-tools/node_modules/playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + require('path').resolve(process.argv[2]));
  await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.fonts].map(f => f.load().catch(() => {}))); });
  await p.pdf({path: process.argv[3], format: 'A4', printBackground: true, preferCSSPageSize: true}); await b.close(); })();

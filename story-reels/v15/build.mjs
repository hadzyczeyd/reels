// node v14/build.mjs <dir>  ->  v14/<dir>/page.html  (poster engine + words + scene, one module)
import { readFileSync, writeFileSync, existsSync } from 'node:fs'; import path from 'node:path';
const D = path.resolve('v15', process.argv[2]), L = path.resolve('v15/lib'), rd = (f) => readFileSync(f, 'utf8');
const words = existsSync(D + '/words.js') ? rd(D + '/words.js') : 'const WORDS = [];';
writeFileSync(D + '/page.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
@font-face{font-family:'Inter Tight';font-weight:300;src:url(../fonts/inter-tight-latin-300-normal.woff2) format('woff2')}
@font-face{font-family:'Inter Tight';font-weight:600 900;src:url(../fonts/inter-tight-latin-800-normal.woff2) format('woff2')}
@font-face{font-family:'JB';font-weight:600;src:url(../fonts/jetbrains-mono-latin-600-normal.woff2) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:#1A0F19}
#v{position:absolute;inset:0;overflow:hidden}</style>
<script type="importmap">{"imports":{"three":"../../node_modules/three/build/three.module.js","three/addons/":"../../node_modules/three/examples/jsm/"}}</script></head><body><div id="v"></div>
<script type="module">
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
await document.fonts.load("800 40px 'Inter Tight'"); await document.fonts.load("300 40px 'Inter Tight'"); await document.fonts.load("600 40px JB");
const IMG = '../../v14/img/', IMG15 = '../img/';
${words}
${rd(L + '/poster.js')}
${rd(L + '/phone3d.js')}
${rd(L + '/parts.js')}
${rd(L + '/motion.js')}
${rd(L + '/screens.js')}
${rd(D + '/scene.js')}
window.seek(0);
</script></body></html>`); console.log('->', D + '/page.html');

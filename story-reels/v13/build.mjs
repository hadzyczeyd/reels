// node v13/build.mjs <dir>  ->  v13/<dir>/page.html  (vox kit + z13 + scene.js, one module)
import { readFileSync, writeFileSync, existsSync } from 'node:fs'; import path from 'node:path';
const D = path.resolve('v13', process.argv[2]), L = path.resolve('v13/lib');
const rd = (f) => readFileSync(f, 'utf8');
const words = existsSync(D + '/words.js') ? rd(D + '/words.js') : 'const WORDS = [];';
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<style>
@font-face{font-family:'Archivo Black';src:url(../fonts/archivo-black-400-normal.woff2) format('woff2')}
@font-face{font-family:'Newsreader';font-weight:500;src:url(../fonts/Newsreader-500-normal.woff2) format('woff2')}
@font-face{font-family:'Inter';font-weight:500 700;src:url(../fonts/inter-600-normal.woff2) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#0b0b0c}
#c{position:absolute;left:0;top:0;width:1080px;height:1920px;display:block}
#cap{position:absolute;left:70px;right:70px;top:1395px;text-align:center;font:400 92px/1.04 'Archivo Black';color:#f4f4f2;letter-spacing:-.015em;
  text-shadow:0 0 3px rgba(0,0,0,.9),0 8px 28px rgba(0,0,0,.65),0 0 60px rgba(0,0,0,.4)}
#cap .p{color:#ff3d8b}
</style>
<script type="importmap">{"imports":{"three":"../../node_modules/three/build/three.module.js","three/addons/":"../../node_modules/three/examples/jsm/"}}</script>
</head><body><canvas id="c" width="1080" height="1920"></canvas><div id="cap"></div>
<script type="module">
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
const BG = '#0b0b0c', ENV_HDR = '../tex/venice_sunset_1k.hdr', IMG = 'img/';
${words}
${rd(L + '/kit.js')}
${rd(L + '/z13.js')}
${rd(D + '/scene.js')}
</script></body></html>`;
writeFileSync(D + '/page.html', html); console.log('->', D + '/page.html');

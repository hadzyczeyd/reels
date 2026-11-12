#!/usr/bin/env python3
"""Inline fonts, logo/emblem (unchanged PNGs from aku-reel/public/brand) and lib.js into poster.html and video.html."""
import base64
from pathlib import Path
HERE = Path(__file__).resolve().parent
BRAND = HERE.parent / 'aku-reel/public/brand'
uri = lambda p: 'data:image/png;base64,' + base64.b64encode(p.read_bytes()).decode()
assets = f"const ASSET = {{ logo: '{uri(BRAND / 'logo-gold.png')}', emblem: '{uri(BRAND / 'emblem-gold.png')}' }};"
fonts, lib = (HERE / 'fonts.css').read_text(), (HERE / 'lib.js').read_text()
for name in ['poster', 'video']:
    t = HERE / f'{name}.template.html'
    if not t.exists(): continue
    s = t.read_text().replace('/*FONTS*/', fonts).replace('/*ASSETS*/', assets).replace('/*LIB*/', lib)
    (HERE / f'{name}.html').write_text(s); print(f'{name}.html written')

#!/usr/bin/env python3
"""page.template.html -> page.html: embeds the Geist fonts and the blueprint PDF page (as PNG) for the CTA."""
import base64, subprocess, tempfile
from pathlib import Path
HERE = Path(__file__).resolve().parent
PDF = HERE.parent / 'resources/The one-page website blueprint.pdf'
with tempfile.TemporaryDirectory() as d:
    subprocess.run(['pdftoppm', '-r', '80', '-png', '-singlefile', str(PDF), f'{d}/p'], check=True)
    img = 'data:image/png;base64,' + base64.b64encode(Path(f'{d}/p.png').read_bytes()).decode()
src = (HERE / 'page.template.html').read_text()
src = src.replace('/*FONTS*/', (HERE.parent / 'zone-default/fonts.css').read_text()).replace('/*PDFIMG*/', img)
(HERE / 'page.html').write_text(src); print('page.html written')

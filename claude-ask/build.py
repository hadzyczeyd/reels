#!/usr/bin/env python3
"""page.template.html -> page.html: Geist fonts, word timings (audio/words.json) and the prompts PDF page as PNG."""
import base64, json, subprocess, tempfile
from pathlib import Path
HERE = Path(__file__).resolve().parent
PDF = HERE.parent / 'resources/10 prompts that make Claude ask first.pdf'
with tempfile.TemporaryDirectory() as d:
    subprocess.run(['pdftoppm', '-r', '80', '-png', '-singlefile', str(PDF), f'{d}/p'], check=True)
    img = 'data:image/png;base64,' + base64.b64encode(Path(f'{d}/p.png').read_bytes()).decode()
words = [{'w': w['w'], 's': round(w['start'], 3), 'e': round(w['end'], 3)} for w in json.load(open(HERE / 'audio/words.json'))]
src = (HERE / 'page.template.html').read_text()
src = src.replace('/*FONTS*/', (HERE.parent / 'zone-default/fonts.css').read_text()).replace('/*WORDS*/', 'const WORDS=' + json.dumps(words) + ';').replace('/*PDFIMG*/', img)
(HERE / 'page.html').write_text(src); print('page.html written')

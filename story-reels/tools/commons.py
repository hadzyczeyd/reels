#!/usr/bin/env python3
"""python3 -I commons.py "query" [n] : search Wikimedia Commons files, print title | licence | artist | 1280px thumb url (upload host)."""
import json, re, sys, time, urllib.parse, urllib.request
q, n = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 8
UA = {'User-Agent': 'reels-research/1.0 (story reels; image licence check)'}
def get(params):
    u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({**params, 'format': 'json'})
    for i in range(5):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30))
        except Exception:
            if i == 4: raise
            time.sleep(2 + 2 * i)
r = get({'action': 'query', 'generator': 'search', 'gsrsearch': q + ' filetype:bitmap', 'gsrnamespace': 6, 'gsrlimit': n,
         'prop': 'imageinfo', 'iiprop': 'url|extmetadata|size', 'iiurlwidth': 1280})
strip = lambda s: re.sub(r'<[^>]+>', '', s or '').strip()
for p in sorted(r.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 0)):
    ii = p['imageinfo'][0]; m = ii.get('extmetadata', {})
    lic = strip(m.get('LicenseShortName', {}).get('value')); art = strip(m.get('Artist', {}).get('value'))[:60]
    print(f"{p['title']} | {lic} | {art} | {ii['width']}x{ii['height']} | {(ii.get('thumburl') or '').replace('thumb.wikimedia.org','upload.wikimedia.org').split('?')[0]}")

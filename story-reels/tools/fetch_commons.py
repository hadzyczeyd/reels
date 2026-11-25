#!/usr/bin/env python3
"""python3 -I fetch_commons.py <outdir> "name=File:Title" ... : download Commons files (max 1280 px thumb), append credits to <outdir>/credits.json"""
import json, os, re, sys, time, urllib.parse, urllib.request
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
UA = {'User-Agent': 'reels-research/1.0 (story reels; image licence check)'}
strip = lambda s: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s or '')).strip()
def fetch(u, binary=False):
    for i in range(6):
        try:
            r = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60); return r.read() if binary else json.load(r)
        except Exception as e:
            if i == 5: raise
            time.sleep(15 + 15 * i)
cf = os.path.join(out, 'credits.json'); cred = json.load(open(cf)) if os.path.exists(cf) else {}
for arg in sys.argv[2:]:
    name, title = arg.split('=', 1)
    if name in cred and any(f.startswith(name + '.') for f in os.listdir(out)): continue
    q = fetch('https://en.wikipedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'titles': title, 'prop': 'imageinfo',
        'iiprop': 'url|extmetadata|size', 'iiurlwidth': 1280, 'format': 'json'}))
    p = next(iter(q['query']['pages'].values())); ii = p['imageinfo'][0]; m = ii['extmetadata']
    url = ii['thumburl'].replace('thumb.wikimedia.org', 'upload.wikimedia.org').split('?')[0]
    if ii['width'] <= 1280:  # originals get rate-limited; use a standard thumbnail size below the original width
        w = next((x for x in (960, 500, 330, 250) if ii['width'] > x), None)
        if w:
            o = ii['url'].split('?')[0]; base, name = o.rsplit('/', 1)
            url = base.replace('/wikipedia/commons/', '/wikipedia/commons/thumb/') + f'/{name}/{w}px-{name}'
        else: url = ii['url'].split('?')[0]
    url = url.split('?')[0]; ext = os.path.splitext(url)[1].lower() or '.jpg'
    data = fetch(url, True); open(os.path.join(out, name + ext), 'wb').write(data)
    cred[name] = {'file': title, 'page': ii['descriptionurl'], 'licence': strip(m.get('LicenseShortName', {}).get('value')),
                  'artist': strip(m.get('Artist', {}).get('value'))}
    print(name + ext, '|', cred[name]['licence'], '|', cred[name]['artist'][:50]); json.dump(cred, open(cf, 'w'), indent=1, ensure_ascii=False); time.sleep(8)

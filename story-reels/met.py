#!/usr/bin/env python3
"""python3 -I met.py "query" [n] : list public-domain Met objects with images (Open Access, CC0)."""
import json, sys, urllib.request, urllib.parse, time
q, n = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 12
UA = {'User-Agent': 'reels-research/1.0'}
def get(u):
    for i in range(6):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30))
        except Exception as e:
            if i == 5: raise
            time.sleep(2 + i * 2)
s = get('https://collectionapi.metmuseum.org/public/collection/v1.1/search?' + urllib.parse.urlencode({'q': q, 'isPublicDomain': 'true', 'hasImages': 'true', 'limit': n}))
for oid in s.get('objectIDs', [])[:n]:
    try:
        o = get(f'https://collectionapi.metmuseum.org/public/collection/v1/objects/{oid}')
        print(oid, '|', o.get('title'), '|', o.get('objectDate'), '|', o.get('isPublicDomain'), '|', o.get('primaryImageSmall'))
    except Exception as e: print(oid, 'ERR', e)
    time.sleep(.6)

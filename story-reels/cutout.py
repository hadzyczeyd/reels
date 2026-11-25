#!/usr/bin/env python3
"""python3 cutout.py in.jpg out.png [maxside] : remove the background with rembg (isnet-general-use), crop to content, resize."""
import sys
from PIL import Image
from rembg import remove, new_session
src, dst = sys.argv[1], sys.argv[2]; mx = int(sys.argv[3]) if len(sys.argv) > 3 else 1600
im = Image.open(src).convert('RGB'); im.thumbnail((2000, 2000))
out = remove(im, session=new_session('isnet-general-use'), alpha_matting=True, alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=20)
out = out.crop(out.getbbox()); out.thumbnail((mx, mx)); out.save(dst); print(dst, out.size)

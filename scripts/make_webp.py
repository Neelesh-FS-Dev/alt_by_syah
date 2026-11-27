"""Writes a WebP copy next to each image passed in (alpha is kept). Requires Pillow (pip install pillow)."""
import sys
from pathlib import Path

from PIL import Image

for arg in sys.argv[1:]:
    src = Path(arg)
    dst = src.with_suffix('.webp')
    with Image.open(src) as im:
        im.save(dst, 'WEBP', quality=80, method=6)
    print(f'webp {dst.name}')

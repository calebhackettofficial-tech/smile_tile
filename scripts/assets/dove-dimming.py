"""
The stained glass page's top video: the client's real dove niche with its light turned down and up (Caleb 2026-12-29).

There is no footage of it, so both cuts are made from the client's own photos: only brightness changes. The glass
keeps its photographed colour and fades between lit and nearly off, its light on the tile fades with it, and the room
is held at evening level so the change shows. Nothing is added to, moved in or redrawn on the photo.
Each loop starts and ends fully lit, and each poster is its video's exact first frame.

Wide (1920x1080) comes from brand/oldsite-picks/img_1952.jpeg through the levelling matrix in level-photos.json; phone
(1080x2276) from guides/dove-panel-tall.webp, which is already levelled and graded.

Usage: python3 scripts/assets/dove-dimming.py   (needs ffmpeg, numpy, opencv-python-headless)
"""
import json
import subprocess
from pathlib import Path

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / 'apps/website_marketing/public'
FPS, SECONDS = 30, 9
LOW = 0.02  # light left in the glass at the bottom of the dim


def linear(img):
    return (img.astype(np.float32) / 255) ** 2.2


def encode(img):
    return np.clip(img, 0, 1) ** (1 / 2.2) * 255


def grade(img):
    """The site grade (grade.mjs) without grain, which would flicker and bloat the video. BGR in, BGR out."""
    b, g, r = cv2.split(img.astype(np.float32))
    r, g, b = 1.03 * r - 0.01 * b, g, -0.01 * r + 0.01 * g + 0.96 * b
    out = cv2.merge([b * 0.92 + 14, g * 0.93 + 15, r * 0.92 + 12])
    grey = out @ np.float32([0.072, 0.715, 0.213])
    out = grey[..., None] + (out - grey[..., None]) * 0.88
    return np.clip(out * 1.02, 0, 255)


def wide():
    entry = next(p for p in json.loads((ROOT / 'scripts/assets/level-photos.json').read_text()) if p['out'] == 'guides/dove-niche-wide')
    scale = 1800 / 1920
    move = np.array([[scale, 0, 330], [0, scale, 15], [0, 0, 1.0]])
    photo = cv2.imread(str(ROOT / entry['src']))
    matrix = np.array(entry['toSource']).reshape(3, 3) @ move
    return grade(cv2.warpPerspective(photo, matrix, (1920, 1080), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP))


def phone():
    return cv2.resize(cv2.imread(str(PUBLIC / 'images/guides/dove-panel-tall.webp')), (1080, 2276), interpolation=cv2.INTER_AREA).astype(np.float32)


def glass_mask(img, find):
    """The dove's outline: the largest shape of lit glass, filled, with a soft edge."""
    lit = cv2.morphologyEx(find(img).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
    shapes, _ = cv2.findContours(lit, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    mask = np.zeros(img.shape[:2], np.float32)
    cv2.drawContours(mask, [max(shapes, key=cv2.contourArea)], -1, 1.0, -1)
    return cv2.GaussianBlur(cv2.dilate(mask, np.ones((3, 3))), (0, 0), 1.2)[..., None]


def light(t):
    """Light level over the loop: lit, slow dim, a moment low, slow rise, lit."""
    ease = lambda x: x * x * (3 - 2 * x)
    if t < 1.8:
        return 1.0
    if t < 4.3:
        return 1 - (1 - LOW) * ease((t - 1.8) / 2.5)
    if t < 5.0:
        return LOW
    if t < 7.8:
        return LOW + (1 - LOW) * ease((t - 5.0) / 2.8)
    return 1.0


def render(name, img, mask, room, spill, spread):
    photo = linear(img)
    grey = photo @ np.float32([0.072, 0.715, 0.213])
    # Unlit glass still shows a little of its own colour in the room's light.
    unlit = (photo * 0.5 + grey[..., None] * 0.5) * 0.06
    glow = cv2.GaussianBlur(photo * mask, (0, 0), spread) + 0.5 * cv2.GaussianBlur(photo * mask, (0, 0), spread * 2.5)
    tile = photo * (1 - mask)
    # The photo's blue reflections on the tile belong to the glass, so they fade with it.
    tile_dim = tile.copy()
    for channel in (0, 1):
        usual = np.median((photo[..., channel] / (photo[..., 2] + 1e-3))[mask[..., 0] < 0.01])
        tile_dim[..., channel] = np.minimum(tile[..., channel], tile[..., 2] * usual * 1.1)
    video, poster = PUBLIC / f'videos/{name}.mp4', PUBLIC / f'images/stained-glass/{name}-poster.jpg'
    h, w = img.shape[:2]
    encoder = subprocess.Popen(
        ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{w}x{h}', '-r', str(FPS), '-i', '-',
         '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '21',
         '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', '-an', str(video)],
        stdin=subprocess.PIPE)
    dither = np.random.default_rng(1).uniform(-0.5, 0.5, img.shape).astype(np.float32)  # still, so dark areas do not band
    for i in range(FPS * SECONDS):
        level = light(i / FPS)
        lit = photo * level + unlit * (1 - level)
        frame = lit * mask + (tile * level + tile_dim * (1 - level)) * room + tile * glow * spill * level
        encoder.stdin.write(np.clip(encode(frame) + dither, 0, 255).round().astype(np.uint8).tobytes())
    encoder.stdin.close()
    if encoder.wait():
        raise SystemExit('ffmpeg failed')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(video), '-frames:v', '1', '-q:v', '3', str(poster)], check=True)
    print('wrote', video.name, round(video.stat().st_size / 1e6, 2), 'MB')


if __name__ == '__main__':
    w, p = wide(), phone()
    # On the beige tile the lit glass is the only thing bluer than it is red; on the dark close-up it is the only bright thing.
    render('dove-light-wide', w, glass_mask(w, lambda i: i[..., 0] > i[..., 2] + 25), room=0.34, spill=1.6, spread=70)
    render('dove-light-phone', p, glass_mask(p, lambda i: i.max(axis=2) > 105), room=0.8, spill=1.2, spread=90)

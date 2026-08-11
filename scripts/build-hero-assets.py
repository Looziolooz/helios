#!/usr/bin/env python3
"""
Costruisce le due immagini hero da un'unica sorgente.

Perché derivare la notte dal giorno invece di generarne due:
un toggle giorno/notte deve mostrare **lo stesso posto in due momenti**.
Due foto diverse non morfano, si scambiano — e l'occhio se ne accorge subito.
Partendo dallo stesso scatto, la dissolvenza è credibile.

Input : assets-src/hero-source.jpg   (generata con Canva MCP, 1920x1080)
Output: public/hero/giorno.webp
        public/hero/notte.webp

Rilancia con:  python scripts/build-hero-assets.py
"""
import math
import sys
from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter

sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-src" / "hero-source.jpg"
OUT = ROOT / "public" / "hero"
WIDTH = 2400
QUALITY = 80


def resize(img: Image.Image) -> Image.Image:
    if img.width == WIDTH:
        return img
    h = round(img.height * WIDTH / img.width)
    return img.resize((WIDTH, h), Image.LANCZOS)


def build_day(src: Image.Image) -> Image.Image:
    """Giorno: la sorgente, con un filo di contrasto e saturazione in più."""
    img = ImageEnhance.Contrast(src).enhance(1.06)
    img = ImageEnhance.Color(img).enhance(1.08)
    return img


def build_night(src: Image.Image) -> Image.Image:
    """
    Notte: stessa scena, luce diversa.

    Non basta abbassare la luminosità — verrebbe un grigio piatto. Serve
    replicare come si comporta davvero la percezione notturna:
      1. crollo della luminanza, non lineare (le alte luci resistono di più)
      2. dominante blu-cyan (effetto Purkinje)
      3. saturazione giù: di notte i colori si spengono
      4. cielo stellato, con densità che svanisce verso l'orizzonte
    """
    w, h = src.size

    # 1+2. Curve per canale: il rosso crolla, il blu resiste.
    r, g, b = src.split()
    r = r.point(lambda v: int((v / 255) ** 1.55 * 255 * 0.30))
    g = g.point(lambda v: int((v / 255) ** 1.40 * 255 * 0.40))
    b = b.point(lambda v: int((v / 255) ** 1.18 * 255 * 0.72))
    img = Image.merge("RGB", (r, g, b))

    # 3. Colori spenti, contrasto leggermente alzato per non impastare.
    img = ImageEnhance.Color(img).enhance(0.55)
    img = ImageEnhance.Contrast(img).enhance(1.12)

    # Velo notturno blu, più denso in alto.
    veil = Image.new("RGB", (w, h), (10, 22, 44))
    mask = Image.new("L", (1, h))
    for y in range(h):
        k = y / h
        mask.putpixel((0, y), int(150 * (1 - k) ** 1.4) + 30)
    mask = mask.resize((w, h))
    img = Image.composite(Image.blend(img, veil, 0.55), img, mask)

    # 4. Stelle. Distribuzione deterministica (nessun random): rigenerando
    #    l'immagine si ottiene lo stesso cielo, e il diff resta pulito.
    stars = Image.new("L", (w, h), 0)
    px = stars.load()
    horizon = int(h * 0.52)
    n = 1400
    for i in range(n):
        # Sequenza a bassa discrepanza (additive recurrence, phi)
        x = int(((i * 0.7548776662) % 1.0) * w)
        y = int(((i * 0.5698402909) % 1.0) * horizon)
        # Le stelle si diradano avvicinandosi all'orizzonte
        if (y / horizon) ** 0.6 > ((i * 0.3141592653) % 1.0):
            continue
        bright = 90 + int(((i * 0.2236067977) % 1.0) * 165)
        px[x, y] = bright
        if i % 7 == 0 and 0 < x < w - 1 and 0 < y < h - 1:
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                px[x + dx, y + dy] = max(px[x + dx, y + dy], bright // 3)

    stars = stars.filter(ImageFilter.GaussianBlur(0.4))
    img = Image.composite(Image.new("RGB", (w, h), (226, 236, 248)), img, stars)

    # Bagliore lunare in alto a sinistra: dà una direzione alla luce.
    glow = Image.new("L", (w, h), 0)
    gx, gy = int(w * 0.26), int(h * 0.16)
    radius = int(w * 0.20)
    gpx = glow.load()
    for y in range(max(0, gy - radius), min(h, gy + radius)):
        for x in range(max(0, gx - radius), min(w, gx + radius), 2):
            d = math.hypot(x - gx, y - gy) / radius
            if d < 1:
                v = int((1 - d) ** 2.6 * 70)
                gpx[x, y] = v
                if x + 1 < w:
                    gpx[x + 1, y] = v
    glow = glow.filter(ImageFilter.GaussianBlur(w * 0.02))
    img = Image.composite(Image.new("RGB", (w, h), (150, 180, 220)), img, glow)

    return img


def main() -> None:
    if not SRC.exists():
        sys.exit(f"Sorgente mancante: {SRC}")

    OUT.mkdir(parents=True, exist_ok=True)
    src = resize(Image.open(SRC).convert("RGB"))

    for name, img in (("giorno", build_day(src)), ("notte", build_night(src))):
        path = OUT / f"{name}.webp"
        img.save(path, "WEBP", quality=QUALITY, method=6)
        print(f"{path.name:14} {img.width}x{img.height}  {path.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""
Ottimizza i ritratti del team per il web.

Input : assets-src/team/*.jpg   (generati con Canva MCP)
Output: public/team/<n>.webp    full-bleed 16:9, per lo sfondo della sezione
        public/team/<n>-av.webp quadrato 256px, per la miniatura circolare

⚠️ Questi sono PLACEHOLDER. Vedi ASSETS.md: vanno sostituiti con le foto
   reali del team prima di andare online.

Rilancia con:  python scripts/build-team-assets.py
"""
import sys
from pathlib import Path

from PIL import Image, ImageEnhance

sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-src" / "team"
OUT = ROOT / "public" / "team"

BG_WIDTH = 1800
AV_SIZE = 256
CARD_WIDTH = 620
CARD_RATIO = 0.6  # larghezza / altezza, come il carousel
QUALITY = 78


def square_crop(img: Image.Image, focus_x: float = 0.5) -> Image.Image:
    """
    Ritaglio quadrato centrato sul volto.

    I ritratti generati mettono il soggetto a destra del frame 16:9, quindi
    un crop centrato taglierebbe fondale vuoto. `focus_x` sposta la finestra.
    """
    w, h = img.size
    side = min(w, h)
    cx = int(w * focus_x)
    left = max(0, min(w - side, cx - side // 2))
    # Il volto sta nella parte alta: alziamo il ritaglio invece di centrarlo.
    top = max(0, int(h * 0.04))
    top = min(top, h - side)
    return img.crop((left, top, left + side, top + side))


def main() -> None:
    if not SRC.exists():
        sys.exit(f"Cartella sorgente mancante: {SRC}")

    OUT.mkdir(parents=True, exist_ok=True)
    files = sorted(SRC.glob("*.jpg"))
    if not files:
        sys.exit(f"Nessun .jpg in {SRC}")

    for f in files:
        img = Image.open(f).convert("RGB")
        stem = f.stem

        # --- Sfondo full-bleed ---
        w, h = img.size
        bg = img.resize((BG_WIDTH, round(h * BG_WIDTH / w)), Image.LANCZOS)
        # Un filo di contrasto: il testo bianco ci va sopra.
        bg = ImageEnhance.Contrast(bg).enhance(1.04)
        bg_path = OUT / f"{stem}.webp"
        bg.save(bg_path, "WEBP", quality=QUALITY, method=6)

        # --- Miniatura circolare ---
        av = square_crop(img, focus_x=0.5).resize((AV_SIZE, AV_SIZE), Image.LANCZOS)
        av_path = OUT / f"{stem}-av.webp"
        av.save(av_path, "WEBP", quality=82, method=6)

        # --- Card verticale 0.6:1 per il carousel ---
        # I ritratti sono 16:9: un crop centrato in verticale taglia troppo,
        # quindi partiamo dall'alto dove sta il volto.
        w0, h0 = img.size
        card_w = int(h0 * CARD_RATIO)
        left = max(0, (w0 - card_w) // 2)
        card = img.crop((left, 0, left + card_w, h0))
        card = card.resize(
            (CARD_WIDTH, round(CARD_WIDTH / CARD_RATIO)), Image.LANCZOS
        )
        card_path = OUT / f"{stem}-card.webp"
        card.save(card_path, "WEBP", quality=QUALITY, method=6)

        print(
            f"{stem}: bg {bg_path.stat().st_size / 1024:.0f} KB"
            f"  ·  avatar {av_path.stat().st_size / 1024:.0f} KB"
            f"  ·  card {card.width}x{card.height} {card_path.stat().st_size / 1024:.0f} KB"
        )


if __name__ == "__main__":
    main()

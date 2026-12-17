from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
BG = Path(
    r"C:\Users\Yana Ayava\.cursor\projects\c-Users-Yana-Ayava-Projects-LandingBplay\assets\og-bg-cinema.jpg"
)
LOGO = ROOT / "public/assets/logo-gradient.png"
FONT = Path(r"C:\Users\Yana Ayava\AppData\Local\Temp\Comfortaa.ttf")
OUT_JPG = ROOT / "public/assets/og-card.jpg"
OUT_PNG = ROOT / "public/assets/og-card.png"

W, H = 1200, 630


def load_font(size, weight=700):
    font = ImageFont.truetype(str(FONT), size)
    font.set_variation_by_axes([weight])
    return font


def cover(image, width, height):
    scale = max(width / image.width, height / image.height)
    size = (int(image.width * scale), int(image.height * scale))
    image = image.resize(size, Image.Resampling.LANCZOS)
    left = (image.width - width) // 2
    top = (image.height - height) // 2
    return image.crop((left, top, left + width, top + height))


def main():
    bg = cover(Image.open(BG).convert("RGB"), W, H)
    dark = Image.new("RGB", (W, H), (8, 10, 18))
    card = Image.blend(bg, dark, 0.3).convert("RGBA")

    logo = Image.open(LOGO).convert("RGBA")
    logo = logo.crop(logo.getbbox())
    logo_w = 780
    logo_h = int(logo.height * (logo_w / logo.width))
    logo = logo.resize((logo_w, logo_h), Image.Resampling.LANCZOS)
    logo_x = (W - logo_w) // 2
    logo_y = 168
    card.alpha_composite(logo, (logo_x, logo_y))

    draw = ImageDraw.Draw(card)
    line = "Фильмы  ·  Сериалы  ·  Шоу  ·  Микродрамы"
    font = load_font(26, 700)
    box = draw.textbbox((0, 0), line, font=font)
    tw, th = box[2] - box[0], box[3] - box[1]
    draw.text(((W - tw) / 2, logo_y + logo_h + 28), line, font=font, fill=(199, 192, 230, 230))

    sub = "App Store   ·   Google Play"
    sfont = load_font(20, 500)
    sbox = draw.textbbox((0, 0), sub, font=sfont)
    sw = sbox[2] - sbox[0]
    draw.text(((W - sw) / 2, logo_y + logo_h + 28 + th + 18), sub, font=sfont, fill=(126, 120, 144, 210))

    final = card.convert("RGB")
    final.save(OUT_JPG, "JPEG", quality=92, optimize=True, subsampling=1)
    final.save(ROOT / "public/assets/og-image.jpg", "JPEG", quality=92, optimize=True, subsampling=1)
    print(OUT_JPG, OUT_JPG.stat().st_size, final.size)


if __name__ == "__main__":
    main()

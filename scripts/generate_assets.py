from PIL import Image, ImageDraw

BG = (11, 17, 32, 255)       # #0B1120
ACCENT = (99, 102, 241, 255) # #6366F1
LIGHT = (248, 250, 252, 255) # #F8FAFC


def finder_pattern(draw, x, y, size, color):
    # Carré "finder" façon QR code : anneau + carré central plein
    draw.rectangle([x, y, x + size, y + size], outline=color, width=size // 6)
    inner = size // 3
    draw.rectangle(
        [x + inner, y + inner, x + size - inner, y + size - inner],
        fill=color,
    )


def make_icon(path, dim, bg=BG, transparent=False):
    mode = "RGBA"
    img = Image.new(mode, (dim, dim), (0, 0, 0, 0) if transparent else bg)
    draw = ImageDraw.Draw(img)

    margin = int(dim * 0.16)
    finder_size = int(dim * 0.26)
    color = LIGHT if not transparent else ACCENT

    # Trois coins façon QR code
    finder_pattern(draw, margin, margin, finder_size, color)
    finder_pattern(draw, dim - margin - finder_size, margin, finder_size, color)
    finder_pattern(draw, margin, dim - margin - finder_size, finder_size, color)

    # Petit carré en bas à droite façon "data module"
    dot = int(dim * 0.12)
    draw.rounded_rectangle(
        [dim - margin - finder_size, dim - margin - dot, dim - margin, dim - margin],
        radius=dot // 4,
        fill=ACCENT if not transparent else LIGHT,
    )

    img.save(path)


def make_splash(path, w, h):
    img = Image.new("RGBA", (w, h), BG)
    draw = ImageDraw.Draw(img)
    size = int(min(w, h) * 0.32)
    cx, cy = w // 2, h // 2
    x, y = cx - size // 2, cy - size // 2
    finder_pattern(draw, x, y, size, LIGHT)
    img.save(path)


make_icon("assets/icon.png", 1024, bg=BG, transparent=False)
make_icon("assets/adaptive-icon.png", 1024, transparent=True)
make_icon("assets/favicon.png", 196, bg=BG, transparent=False)
make_splash("assets/splash.png", 1284, 1284)

print("Assets générés avec succès.")

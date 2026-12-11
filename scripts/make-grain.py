from pathlib import Path
import random
from PIL import Image

SIZE = 256
random.seed(17)
image = Image.new("L", (SIZE - 1, SIZE - 1))
pixels = [random.randint(104, 152) for _ in range((SIZE - 1) * (SIZE - 1))]
image.putdata(pixels)

# Duplicate the first row and column at the far edges so the tile wraps cleanly.
tile = Image.new("L", (SIZE, SIZE))
tile.paste(image, (0, 0))
for x in range(SIZE - 1):
    tile.putpixel((x, SIZE - 1), tile.getpixel((x, 0)))
for y in range(SIZE):
    tile.putpixel((SIZE - 1, y), tile.getpixel((0, y)))

output = Path(__file__).resolve().parents[1] / "public" / "grain.webp"
tile.save(output, "WEBP", quality=35, method=6)
print(f"Created {output} ({output.stat().st_size} bytes)")

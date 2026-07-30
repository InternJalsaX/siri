import os
from PIL import Image, ImageFilter

src_path = r"C:\Users\riyaa\.gemini\antigravity\brain\68a1b2ca-516b-496c-b096-68d5543f5995\media__1785054774692.jpg"
dest_dir = r"C:\Users\riyaa\.gemini\antigravity\scratch\jalsx-salon\images"

img = Image.open(src_path).convert("RGBA")
width, height = img.size
print(f"Original image size: {width}x{height}")

# 1. Cover the bottom-right watermark star with the background color sampled near it
# Sample background color near (width * 0.7, height * 0.85)
bg_color = img.getpixel((int(width * 0.7), int(height * 0.85)))
print(f"Sampled background color: {bg_color}")

# Fill the bottom right corner region where the watermark is located
# Watermark is roughly around x: 82% to 93%, y: 82% to 93%
x_min, y_min = int(width * 0.82), int(height * 0.82)
x_max, y_max = width, height

for x in range(x_min, x_max):
    for y in range(y_min, y_max):
        img.putpixel((x, y), bg_color)

# 2. Enhance image sharpness slightly
img_rgb = img.convert("RGB")
img_sharp = img_rgb.filter(ImageFilter.SHARPEN)

# Save processed logo
out_png = os.path.join(dest_dir, "siri_logo.png")
out_jpg = os.path.join(dest_dir, "siri_logo.jpg")

img_sharp.save(out_png, quality=100)
img_sharp.save(out_jpg, quality=100)

print(f"Saved processed watermark-free logo to {out_png}")

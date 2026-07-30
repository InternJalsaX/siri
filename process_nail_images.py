import os
from PIL import Image

user_dir = r"C:\Users\riyaa\.gemini\antigravity\brain\68a1b2ca-516b-496c-b096-68d5543f5995\.user_uploaded"
images_dir = r"C:\Users\riyaa\.gemini\antigravity\scratch\jalsx-salon\images"

img_french_src = os.path.join(user_dir, "media__1785415965144.png")
img_chrome_src = os.path.join(user_dir, "media__1785415967251.png")
img_bridal_src = os.path.join(user_dir, "media__1785415969269.png")

TARGET_WIDTH = 800
TARGET_HEIGHT = 600

def frame_image(src_path, out_path):
    img = Image.open(src_path).convert("RGBA")
    w, h = img.size
    
    # Soft blush pink background canvas
    canvas = Image.new("RGBA", (TARGET_WIDTH, TARGET_HEIGHT), (250, 240, 244, 255))
    
    scale = min(TARGET_WIDTH / w, TARGET_HEIGHT / h)
    new_w = int(w * scale)
    new_h = int(h * scale)
    
    resized = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    offset_x = (TARGET_WIDTH - new_w) // 2
    offset_y = (TARGET_HEIGHT - new_h) // 2
    
    canvas.paste(resized, (offset_x, offset_y), resized)
    out_rgb = canvas.convert("RGB")
    out_rgb.save(out_path, quality=98)
    print(f"Processed {out_path}")

out_french = os.path.join(images_dir, "nails_french.png")
out_chrome = os.path.join(images_dir, "nails_chrome_cateye.png")
out_bridal = os.path.join(images_dir, "nails_bridal.png")
out_main = os.path.join(images_dir, "nails.jpg")

frame_image(img_french_src, out_french)
frame_image(img_chrome_src, out_chrome)
frame_image(img_bridal_src, out_bridal)
frame_image(img_french_src, out_main)

print("All 3 nail art images processed and framed successfully!")

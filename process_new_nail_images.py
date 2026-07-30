import os
from PIL import Image

user_dir = r"C:\Users\riyaa\.gemini\antigravity\brain\68a1b2ca-516b-496c-b096-68d5543f5995\.user_uploaded"
images_dir = r"C:\Users\riyaa\.gemini\antigravity\scratch\jalsx-salon\images"

img_marble_src = os.path.join(user_dir, "media__1785416387848.png")
img_gel_src = os.path.join(user_dir, "media__1785416406664.png")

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
    print(f"Resized & centered {out_path} to {TARGET_WIDTH}x{TARGET_HEIGHT}")

out_marble = os.path.join(images_dir, "nails_marble.png")
out_gel = os.path.join(images_dir, "nails_basic_gel.png")

frame_image(img_marble_src, out_marble)
frame_image(img_gel_src, out_gel)

print("Marble nails and Basic Gel Polish images framed and resized successfully!")

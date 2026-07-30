import os
from PIL import Image, ImageOps

images_dir = r"C:\Users\riyaa\.gemini\antigravity\scratch\jalsx-salon\images"

files = [
    "draping_royal_bridal.png",
    "draping_lehenga_dupatta.png",
    "draping_predraped_saree.png"
]

TARGET_WIDTH = 800
TARGET_HEIGHT = 600 # 4:3 landscape card banner aspect ratio

for fname in files:
    fpath = os.path.join(images_dir, fname)
    if not os.path.exists(fpath):
        continue
    
    img = Image.open(fpath).convert("RGBA")
    w, h = img.size
    print(f"Original {fname}: {w}x{h}")

    # Create target canvas with elegant blush pink / soft white background (#FAF0F4)
    canvas = Image.new("RGBA", (TARGET_WIDTH, TARGET_HEIGHT), (250, 240, 244, 255))
    
    # Calculate scale to fit entire image inside TARGET_WIDTH x TARGET_HEIGHT without cropping
    scale = min(TARGET_WIDTH / w, TARGET_HEIGHT / h)
    new_w = int(w * scale)
    new_h = int(h * scale)
    
    resized_img = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Center the resized image on canvas
    offset_x = (TARGET_WIDTH - new_w) // 2
    offset_y = (TARGET_HEIGHT - new_h) // 2
    
    canvas.paste(resized_img, (offset_x, offset_y), resized_img)
    
    # Convert to RGB and save back
    out_rgb = canvas.convert("RGB")
    out_rgb.save(fpath, quality=98)
    print(f"Resized & centered {fname} to {TARGET_WIDTH}x{TARGET_HEIGHT}")

print("All 3 draping images successfully resized and framed!")

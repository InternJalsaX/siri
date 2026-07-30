import os
import shutil

brain_dir = r"C:\Users\riyaa\.gemini\antigravity\brain\68a1b2ca-516b-496c-b096-68d5543f5995"
images_dir = r"C:\Users\riyaa\.gemini\antigravity\scratch\jalsx-salon\images"

img1_src = os.path.join(brain_dir, "media__1785413198031.png")
img2_src = os.path.join(brain_dir, "media__1785413200039.png")
img3_src = os.path.join(brain_dir, "media__1785413201730.png")

dest1 = os.path.join(images_dir, "draping_royal_bridal.png")
dest2 = os.path.join(images_dir, "draping_lehenga_dupatta.png")
dest3 = os.path.join(images_dir, "draping_predraped_saree.png")

dest_main = os.path.join(images_dir, "draping.jpg")

shutil.copyfile(img1_src, dest1)
shutil.copyfile(img2_src, dest2)
shutil.copyfile(img3_src, dest3)

# Copy 1st image as category main draping thumbnail
shutil.copyfile(img1_src, dest_main)

print("Copied 3 draping images to images directory successfully!")

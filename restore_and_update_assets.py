import os
import shutil

brain_dir = r"C:\Users\riyaa\.gemini\antigravity\brain\68a1b2ca-516b-496c-b096-68d5543f5995"
images_dir = r"C:\Users\riyaa\.gemini\antigravity\scratch\jalsx-salon\images"

# 1. Restore Black & White Salon Studio Photo as Hero Banner
bw_hero_src = os.path.join(brain_dir, "media__1785051009470.png")
hero_dest_jpg = os.path.join(images_dir, "hero_banner.jpg")
hero_dest_png = os.path.join(images_dir, "hero_banner.png")

shutil.copyfile(bw_hero_src, hero_dest_jpg)
shutil.copyfile(bw_hero_src, hero_dest_png)
print("Restored black & white salon studio photo to hero_banner.jpg and hero_banner.png")

# 2. Update Brand Logo to the new Jewel 'S' Emblem
s_logo_src = os.path.join(brain_dir, "media__1785058862866.jpg")
logo_dest_jpg = os.path.join(images_dir, "siri_logo.jpg")
logo_dest_png = os.path.join(images_dir, "siri_logo.png")

shutil.copyfile(s_logo_src, logo_dest_jpg)
shutil.copyfile(s_logo_src, logo_dest_png)
print("Updated brand logo to new jewel 'S' emblem in siri_logo.png and siri_logo.jpg")

import os
import shutil

root_dir = r"C:\Users\riyaa\.gemini\antigravity\scratch\jalsx-salon"
public_dir = os.path.join(root_dir, "public")

# Ensure subfolders exist
os.makedirs(os.path.join(public_dir, "images"), exist_ok=True)
os.makedirs(os.path.join(public_dir, "js"), exist_ok=True)
os.makedirs(os.path.join(public_dir, "css"), exist_ok=True)

# 1. Copy all images
src_images = os.path.join(root_dir, "images")
dst_images = os.path.join(public_dir, "images")
for f in os.listdir(src_images):
    s = os.path.join(src_images, f)
    d = os.path.join(dst_images, f)
    if os.path.isfile(s):
        shutil.copy2(s, d)
        print(f"Copied image: {f}")

# 2. Copy JS files
shutil.copy2(os.path.join(root_dir, "js", "data.js"), os.path.join(public_dir, "js", "data.js"))
shutil.copy2(os.path.join(root_dir, "js", "app.js"), os.path.join(public_dir, "js", "app.js"))
print("Copied JS files to public/js/")

# 3. Copy CSS files
shutil.copy2(os.path.join(root_dir, "css", "styles.css"), os.path.join(public_dir, "css", "styles.css"))
print("Copied CSS files to public/css/")

# 4. Copy index.html
shutil.copy2(os.path.join(root_dir, "index.html"), os.path.join(public_dir, "index.html"))
print("Copied index.html to public/index.html")

print("Sync to public/ completed successfully!")

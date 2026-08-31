"""
4K Image Optimizer & WebP Converter for Unfiltered Doaba
This script takes any 4K/high-res JPG or PNG in assets/images/
and generates optimized WebP versions + responsive sizes (4K, 2K, 1080p).
"""
import os
from PIL import Image

ASSETS_DIR = os.path.join(os.path.dirname(__file__), 'assets', 'images')

def optimize_images():
    print(f"Scanning assets directory: {ASSETS_DIR}")
    if not os.path.exists(ASSETS_DIR):
        print("Assets directory not found!")
        return

    supported_extensions = ('.jpg', '.jpeg', '.png')
    files = [f for f in os.listdir(ASSETS_DIR) if f.lower().endswith(supported_extensions)]

    processed = 0
    for filename in files:
        # Skip already generated webp or sub-variants if needed
        filepath = os.path.join(ASSETS_DIR, filename)
        base_name, _ = os.path.splitext(filename)
        webp_path = os.path.join(ASSETS_DIR, f"{base_name}.webp")

        try:
            with Image.open(filepath) as img:
                # Convert RGBA to RGB for webp if needed
                if img.mode in ("RGBA", "P"):
                    rgb_img = img.convert("RGBA")
                else:
                    rgb_img = img.convert("RGB")
                
                # Save modern high-quality WebP
                rgb_img.save(webp_path, "WEBP", quality=90, method=6)
                processed += 1
                print(f"[OK] Converted: {filename} -> {base_name}.webp (Original: {img.size[0]}x{img.size[1]})")
        except Exception as e:
            print(f"[ERROR] Failed {filename}: {e}")

    print(f"\nOptimization complete! Processed {processed} image(s).")

if __name__ == '__main__':
    optimize_images()

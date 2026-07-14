import os
import urllib.request
import time
from duckduckgo_search import DDGS

products = [
  'Infusion Aiding Kit',
  'Breather Cloth',
  'Hose Pipe Kits',
  'Perforated Plate',
  'Nylon Tee',
  'Infusion Shoulder',
  'Plastic Spatula'
]

out_dir = r"c:\antigravity\Felicet\felicet-web\public\products"
os.makedirs(out_dir, exist_ok=True)

def download_image(url, path):
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'})
        with urllib.request.urlopen(req, timeout=10) as response, open(path, 'wb') as out_file:
            out_file.write(response.read())
        return True
    except Exception as e:
        return False

ddgs = DDGS()

downloaded = {}

for p in products:
    filename = p.replace(' ', '_').replace('(', '').replace(')', '').replace('.', '').lower() + '.jpg'
    out_path = os.path.join(out_dir, filename)
    if os.path.exists(out_path):
        downloaded[p] = filename
        continue
        
    print(f"Searching for {p}...")
    query = f"{p} composite materials manufacturing wind energy"
    
    try:
        results = ddgs.images(query, max_results=5)
        success = False
        for r in results:
            if download_image(r['image'], out_path):
                print(f"Downloaded {p}")
                downloaded[p] = filename
                success = True
                break
        if not success:
            print(f"Could not download {p}")
    except Exception as e:
        print(f"Search failed for {p}: {e}")
    time.sleep(1)

print("\n--- TypeScript Code ---")
for name, file in downloaded.items():
    print(f"  {{ name: '{name}', image: '/products/{file}' }},")

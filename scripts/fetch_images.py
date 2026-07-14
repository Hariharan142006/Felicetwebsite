import os
import urllib.request
import time
from duckduckgo_search import DDGS

products = [
  'Infusion Aiding Kit',
  'Infusion Membrane',
  'Breather Cloth',
  'Hose Pipe Kits',
  'Resin Inlet Port',
  'Omega Shaped Resin Inlet Port',
  'PTFE Teflon Tape',
  'Perforated Plate',
  'Nylon Tee',
  'L Connector',
  'Infusion Shoulder',
  'Plastic Spatula',
  'Nylon Vacuum Valve',
  'Metal Vacuum Valve',
  'ITW Plexus',
  'Big Wedge Handle',
  'Web Locator',
  'Vaccum Valve',
  'Threaded Plug',
  'Tapes',
  'Tail Piece',
  'SWR Gasket',
  'Sealant Tape (Low Temp.)',
  'Sealant Tape (High Temp.)'
]

out_dir = r"c:\antigravity\Felicet\felicet-web\public\products"
os.makedirs(out_dir, exist_ok=True)

def download_image(url, path):
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'})
        with urllib.request.urlopen(req, timeout=10) as response, open(path, 'wb') as out_file:
            out_file.write(response.read())
        return True
    except Exception as e:
        return False

with DDGS() as ddgs:
    for p in products:
        filename = p.replace(' ', '_').replace('(', '').replace(')', '').replace('.', '').lower() + '.jpg'
        out_path = os.path.join(out_dir, filename)
        if os.path.exists(out_path):
            continue
            
        print(f"Searching for {p}...")
        query = f'"{p}" composite materials wind energy'
        
        try:
            results = ddgs.images(query, max_results=3)
            if not results:
                results = ddgs.images(f"{p} manufacturing", max_results=3)
                
            success = False
            for r in results:
                if download_image(r['image'], out_path):
                    print(f"Downloaded {p}")
                    success = True
                    break
            if not success:
                print(f"Could not download {p}")
        except Exception as e:
            print(f"Search failed for {p}: {e}")
        time.sleep(2)

print("\n--- TypeScript Code ---")
print("const products: ProductItem[] = productNames.map(name => {")
print("  const filename = name.replace(/ /g, '_').replace(/\\(/g, '').replace(/\\)/g, '').replace(/\\./g, '').toLowerCase() + '.jpg';")
print("  return { name, image: `/products/${filename}` };")
print("});")

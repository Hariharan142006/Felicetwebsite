import urllib.request
import re
import os

url1 = "https://www.vactechcomposites.com/category/all-products?page=1"
url2 = "https://www.vactechcomposites.com/category/all-products?page=2"

def get_html(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        return urllib.request.urlopen(req, timeout=10).read().decode('utf-8')
    except Exception as e:
        print(f"Failed {url}: {e}")
        return ""

html1 = get_html(url1)
html2 = get_html(url2)
html = html1 + html2

img_tags = re.findall(r'<img[^>]+src="([^">]+)"[^>]*alt="([^">]*)"', html, re.IGNORECASE)

# try the other order of attributes
img_tags2 = re.findall(r'<img[^>]+alt="([^">]*)"[^>]*src="([^">]+)"', html, re.IGNORECASE)
for alt, src in img_tags2:
    img_tags.append((src, alt))

out_dir = r"c:\antigravity\Felicet\felicet-web\public\products"
os.makedirs(out_dir, exist_ok=True)

downloaded = {}

# vactech products usually don't have empty alt text, they usually put product name
for src, alt in img_tags:
    if not src.startswith('http'):
        if src.startswith('/'):
            src = "https://www.vactechcomposites.com" + src
        else:
            continue
            
    alt = alt.strip()
    if not alt or len(alt) < 3 or 'logo' in alt.lower() or 'banner' in alt.lower():
        continue
        
    filename = alt.replace(' ', '_').replace('(', '').replace(')', '').replace('.', '').replace('/', '_').lower() + ".jpg"
    out_path = os.path.join(out_dir, filename)
    
    if alt not in downloaded:
        print(f"Downloading {alt} from {src}")
        try:
            req = urllib.request.Request(src, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=10) as response, open(out_path, 'wb') as f:
                f.write(response.read())
            downloaded[alt] = filename
        except Exception as e:
            print(f"Fail: {e}")

print("\n--- TypeScript Code ---")
print("const products: ProductItem[] = [")
for name, file in downloaded.items():
    print(f"  {{ name: '{name}', image: '/products/{file}' }},")
print("];\n")

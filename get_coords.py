import json
import time
import requests
from urllib.parse import quote
import os

print("正在取得座標資料 (約需 1-2 分鐘)...")

# Check if stations.json exists
if not os.path.exists("stations.json"):
    print("找不到 stations.json，請確認檔案位置。")
    exit(1)

with open("stations.json", "r", encoding="utf-8") as f:
    stations = json.load(f)

headers = {"User-Agent": "OpenClaw-CPC-Map/1.0"}

for i, station in enumerate(stations):
    if "lat" in station and station["lat"]:
        continue
    
    addr = station["Address"]
    # 加上台灣以避免搜尋到國外
    query = f"{addr}, Taiwan"
    url = f"https://nominatim.openstreetmap.org/search?q={quote(query)}&format=json&limit=1"
    
    try:
        resp = requests.get(url, headers=headers)
        if resp.status_code == 200:
            data = resp.json()
            if data:
                station["lat"] = data[0]["lat"]
                station["lon"] = data[0]["lon"]
                print(f"[{i+1}/{len(stations)}] Found: {station['Name']}")
            else:
                print(f"[{i+1}/{len(stations)}] Not found: {addr}")
                # Fallback: try just name
                url_name = f"https://nominatim.openstreetmap.org/search?q={quote(station['Name'])}&format=json&limit=1"
                resp_name = requests.get(url_name, headers=headers)
                if resp_name.status_code == 200 and resp_name.json():
                     d = resp_name.json()[0]
                     station["lat"] = d["lat"]
                     station["lon"] = d["lon"]
                     print(f"  -> Found by name!")
        else:
            print(f"[{i+1}/{len(stations)}] API Error: {resp.status_code}")
            
    except Exception as e:
        print(f"[{i+1}/{len(stations)}] Error: {e}")
    
    # Respect rate limit (1 req/sec)
    time.sleep(1.1)

# Save back to same file
with open("stations.json", "w", encoding="utf-8") as f:
    json.dump(stations, f, ensure_ascii=False, indent=2)

print("完成！座標已更新到 stations.json。")
print("現在你可以執行 git commit 並 push 到 GitHub 了。")

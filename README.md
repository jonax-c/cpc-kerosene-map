# ⛽ 台灣中油煤油供應站地圖

這是一個顯示全台中油煤油供應站（散裝與聽裝）的地圖網頁。

## 📁 檔案結構

- `index.html`: 主網頁
- `style.css`: 樣式表
- `script.js`: 地圖邏輯與互動功能
- `stations.json`: 站點資料（含經緯度座標）

## 🚀 如何發布到 GitHub Pages

1. **建立新的 GitHub Repository**
   - 登入 GitHub
   - 點選右上角 `+` -> `New repository`
   - Repository name: `cpc-kerosene-map`
   - Public: ✅
   - 點選 `Create repository`

2. **上傳程式碼**
   在你的電腦終端機執行：

   ```bash
   cd cpc_kerosene_map
   git init
   git add .
   git commit -m "Initial commit"
   # 將下面網址換成你的 repo 網址
   git remote add origin https://github.com/你的帳號/cpc-kerosene-map.git
   git branch -M main
   git push -u origin main
   ```

3. **啟用 GitHub Pages**
   - 回到 GitHub Repository 頁面
   - 點選 `Settings` (設定)
   - 左側選單點選 `Pages`
   - 在 `Build and deployment` -> `Branch` 選擇 `main`
   - 點選 `Save`

等待幾分鐘後，你就會看到網址了！通常是 `https://你的帳號.github.io/cpc-kerosene-map/`

## 🛠 本機預覽

如果你有安裝 Python，可以直接在資料夾執行：

```bash
python3 -m http.server
```

然後打開瀏覽器輸入 `http://localhost:8000` 即可預覽。

# 🧠 YouTube 檢索練習筆記盒 (Retrieval Practice Box)

基於 **認知科學的檢索練習 (Retrieval Practice)** 與 **間隔重複 (Spaced Repetition)** 理念所設計的 YouTube 自動字幕擷取與「24 小時限時記憶」系統。

---

## 💡 為什麼要「24 小時後自動刪除」？ (The Philosophy)

1. **克服數位囤積 (Digital Hoarding)**：大多數人將文章、筆記加到「稍後閱讀」後，就再也沒有打開過。
2. **創造人為稀缺感 (Artificial Scarcity)**：利用「24 小時後即將銷毀」的倒數計時，強迫大腦在 Ebbinghaus 遺忘曲線最陡峭的前 24 小時內進行**主動回想與精讀**。
3. **主動提取區塊 (Active Recall Prompts)**：生成的 Markdown 首段預留了「提取練習」空白題目，幫助你在閱讀字幕文字前/後進行自我測試。

---

## 🏗️ 為什麼強烈推薦「搭配 Docker」？ (Architecture)

你考慮使用 Docker 是**完全正確且絕佳的選擇**！
- **環境乾淨隔離**：不需在 Mac 宿主機裝 `ffmpeg`、`fastapi`、`yt-dlp` 等複雜相依。
- **背景常駐與穩定排程**：Docker 容器內建 `APScheduler` 每 15 分鐘巡邏一次，精準剔除建立超過 24 小時的 `.md` 檔案。
- **雙向 Volume 筆記同步**：透過掛載 `./notes:/app/notes`，容器負責背景抓字幕和自動刪除，而在 Mac 宿主機上，你可以直接用 **Obsidian / VS Code / Typora** 即時預覽這些 Markdown 檔案。

---

## 🚀 快速啟動與使用指南

### 目錄結構 (`/Users/cboris/Downloads/scrap/yt-retrieval-box`)
- `app.py`: 核心 FastAPI 與自動刪除排程器
- `Dockerfile` & `docker-compose.yml`: 容器化設定檔
- `requirements.txt`: 依賴套件
- `userscript.js`: 供 Tampermonkey 匯入的瀏覽器按鈕腳本

---

### Step 1. 啟動 Docker 背景服務
打開 Terminal 切換至專案目錄並執行：
```bash
cd /Users/cboris/Downloads/scrap/yt-retrieval-box
docker compose up -d
```
服務將會在 `http://localhost:8000` 運行。

---

### Step 2. 擷取影片字幕 (三種超方便觸發方式)

#### 方式 A：瀏覽器加入「轉存筆記」按鈕 (推薦)
1. 在 Chrome / Safari 安裝 Tampermonkey。
2. 新增腳本，將 `userscript.js` 裡的程式碼貼上並儲存。
3. 往後打開任何 YouTube 影片，標題上方會出現一顆 **「🧠 轉存 24h 記憶筆記」** 紫色漸層按鈕，點一下即可自動下載！

#### 方式 B：用瀏覽器書籤列 (Bookmarklet) 一鍵擷取
把以下網址存成瀏覽器書籤（名稱例如「📥 轉存YT記憶」）：
```javascript
javascript:(function(){fetch('http://localhost:8000/fetch',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:location.href})}).then(r=>r.json()).then(d=>alert(d.status==='success'?'✅ 已成功擷取！將於24h後銷毀':'❌ 擷取失敗'));})();
```
看 YouTube 時點一下該書籤即可。

#### 方式 C：直接發送 HTTP 請求
```bash
curl -X GET "http://localhost:8000/fetch?url=https://www.youtube.com/watch?v=dQw4w9WgXcQ"
```

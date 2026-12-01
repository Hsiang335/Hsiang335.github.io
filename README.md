# 陳勝翔（CHEN SHENG HSIANG）｜面試官專屬自我推薦簡報

本專案為純靜態網頁（HTML / CSS / JavaScript），可直接部署至 **GitHub Pages** 作為個人網站使用，完整支援 **PC、平板、手機** 自適應顯示，並內建「自由捲動閱讀」與「投影片簡報模式（支援鍵盤 `←` `→` 與觸控滑動）」，同時支援一鍵列印／另存 PDF。

## 檔案結構

- `index.html`：9 頁完整自我推薦簡報內容（閱讀時間約 5～8 分鐘）
- `styles.css`：現代簡約淺色風樣式、RWD 響應式版面與列印樣式
- `script.js`：投影片模式切換、章節導覽同步、職涯／技能篩選、一鍵複製聯絡方式
- `.nojekyll`：告知 GitHub Pages 直接以靜態網頁發布

## 如何部署到 GitHub Pages

1. 在 GitHub 建立個人網站儲存庫，命名為 `<你的GitHub帳號>.github.io`（或任意專案 repo）。
2. 將本資料夾內的所有檔案上傳（或 `git push`）至該儲存庫的 `main` 分支。
3. 到儲存庫的 **Settings → Pages**，在 **Build and deployment** 選擇 `Deploy from a branch`，分支選擇 `main` / `/ (root)` 並儲存。
4. 等待約 1～2 分鐘，即可透過 `https://<你的GitHub帳號>.github.io/` 瀏覽您的自我推薦簡報。

## 隱私提醒

- 公開發布前，若不希望在公開網頁顯示手機號碼，可開啟 `index.html` 搜尋 `0978-789-920` 移除該區塊，只保留 Email 聯絡方式。

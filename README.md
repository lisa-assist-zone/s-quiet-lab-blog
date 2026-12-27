# S 的精緻務實實驗室 部落格

azure-crystal.com 的部落格原始碼（Hugo + GitHub Pages）。

- 內容：`content/posts/`（Markdown 母稿，發布前經 Shawn 確認）
- 部署：push 到 main 後 GitHub Actions 自動建置部署；每日 12:15（台北時間）自動重建，讓預定日期的文章準時上線。
- 規則：實測用真實照片、情境圖標註示意、健康內容非醫療建議；數字以完整紀錄結算，不用未同步的部分數字。

## 新增文章（擴充方式）
1. 在 `content/posts/` 新增一篇 Markdown（可用 `archetypes/posts.md` 欄位範本），填 title/date/categories/tags/description。
2. 封面圖放 `static/images/cover-<slug>.svg`（粉專發布圖縮圖；因推送管道只支援文字檔、二進位 JPG 推不上去，圖片以 SVG 包裝內嵌 JPEG，站內自有、不外連），front matter `image:` 指向它。
   - 分享預覽圖（og:image）：模板 `layouts/_default/baseof.html` 會自動把 `image:` 的 SVG 經 images.weserv.nl 圖片代理轉成 JPG（`https://images.weserv.nl/?url=azure-crystal.com/images/cover-<slug>.svg&output=jpg&w=1200`），因為 FB 等爬蟲不吃 SVG。新增文章不用另外處理 og 圖，封面 SVG 上站後 og JPG 自動生效；發布後可用 `curl -sI "<og:image URL>"` 驗證回 200 / image/jpeg。
   - 長期自架方案（未實施）：還原的真 JPG 在本機 `~/workspace/blog/og-jpg/`；若 Shawn 之後在 GitHub 網頁手動上傳 JPG、或加 workflow 改用 GitHub Actions 部署（Hugo 可由 base64 文字檔在建置時產生真 JPG，已驗證），再把 og:image 改回站內 JPG 並移除代理。
3. 首頁卡片、分類篩選、搜尋（`/index.json` 索引）與文章頁都會由 Hugo 模板自動產生，不需改版式程式。
4. 結尾提問框：front matter 可填 `question:`；內文已有提問時不要重複填。
5. 部署：本機 `~/workspace/blog/bin/hugo` 建置後，原始碼推 `main`、建置檔（`public/`）推 `gh-pages`。Meta Pixel 在 `layouts/_default/baseof.html`，勿移除。

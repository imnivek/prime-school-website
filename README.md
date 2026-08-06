# Prime School 派姆實驗教育機構 官方網站

全台首座 AI 原生實驗教育機構的官方網站。純靜態網站，無建置流程、無外部框架相依。

## 線上版本

部署於 GitHub Pages。網址見本 repo 的 Settings → Pages，或右側 About 區塊。

## 頁面結構

| 檔案 | 頁面 | 內容 |
|------|------|------|
| `index.html` | 首頁 | Hero、實時數據、2+4 引擎互動、三大學院預覽、PoW 櫥窗、專家觀點 |
| `about.html` | 關於 Prime | 腦神經 3 階段、4 階能力段位、4 大學習法則、6 大畢業生畫像 |
| `hubs.html` | 三大學院與 2+4 | 12 大子領域技能地圖、108 課綱對接矩陣、一日完整時間表 |
| `storylines.html` | 故事線宇宙 | 四維生成引擎、大航海 2.0 旗艦劇本、戰役 HUD、年度四大史詩 |
| `pathways.html` | 雙軌升學 | PoW 三類數位資產、Track A/B/C 三軌升學對接 |
| `campus.html` | 校園與治理 | 四大機能分區、環境監控、立案合規、三方共治、FAQ、預約表單 |
| `thanks.html` | 預約確認頁 | 表單送出後的流程說明 |
| `privacy.html` | 隱私權政策 | 個資蒐集目的、未成年人保護、當事人權利 |
| `terms.html` | 服務條款 | 內容性質、案例揭露、智財權、免責 |
| `404.html` | 找不到頁面 | GitHub Pages 自動套用 |

## 技術

- 純 HTML + CSS + 原生 JavaScript，無建置步驟，開檔即可預覽
- `assets/css/prime.css`：全站 design token 與組件庫（賽博有機主義 Cyber-Organic Realism）
- `assets/js/prime.js`：導覽、分頁切換、數據計數、進場動畫、表單、圖片位處理
- 外部相依僅 Google Fonts（Inter 與 JetBrains Mono），中文以系統字型 fallback
- 無障礙：skip link、可見 focus 指示、分頁鍵盤方向鍵操作、`prefers-reduced-motion`
- SEO：每頁獨立 TDK、Open Graph、`EducationalOrganization` 與 `FAQPage` 結構化資料

## 視覺素材

圖片放在 `assets/img/`，檔名與文生圖指令見該資料夾內的
[圖片清單與文生圖指令.md](assets/img/圖片清單與文生圖指令.md)。
圖檔未放置時，網頁會顯示帶檔名的漸層佔位框，不會出現破圖。

## 尚未完成（正式上線前必做）

- [ ] 預約表單串接後端或表單服務，目前送出不會儲存資料
- [ ] 表單確認信與行政通知信
- [ ] 加上 `og:image` 絕對網址（待 `og-cover.jpg` 產出）
- [ ] 補上教育部實驗教育核准字號與消防安檢資訊
- [ ] 以實測數據取代設計目標值（師生比、CO₂、課綱覆蓋率）
- [ ] 學費與招生簡章頁面
- [ ] 師資與 Coach 具名介紹頁
- [ ] GA4 與 Search Console 接入

## 內容揭露

本網站為 2026 年招生籌備版本。立案字號、消防安檢與師資名單尚在審核中；
學生專案與升學成果為情境示意，非既有實績；所有量化指標為設計目標值。
相關揭露已明載於全站頁尾與服務條款。

---

由綜合網頁設計局製作（案號 WEB-2026-002）。

# 山歌簿｜客語拼音 × 創作靈感

一個以臺灣客語為主題的靜態單頁網站，讓使用者查詢客語短語、比較不同語言的表達方式，並取得歌曲創作靈感。網站以原生 HTML、CSS、JavaScript 製作，不需要安裝套件、登入或 API 金鑰。

## 功能

- 搜尋常用短語或拼音，依四縣腔、海陸腔切換顯示。
- 對照華語、英文、日語與韓語的意思／常見說法。
- 選擇主題、曲風與情緒，產生客語歌詞靈感段落。
- 組合 AI 音樂生成 Prompt，按一下即可複製。
- 支援手機與桌面版瀏覽。

## 如何操作

1. 開啟網站首頁 `index.html`。
2. 在「拼音對照」搜尋中文詞語或客語拼音，並從下拉選單切換腔調。
3. 在「靈感工作室」選擇主題、曲風與情緒，按「幫我找靈感」。也可選擇自訂主題並輸入內容。
4. 按「複製」取得 AI 音樂生成提示詞，再貼到支援音樂生成的工具中。

## 專案檔案

- `index.html`：網站內容與區塊結構。
- `styles.css`：視覺樣式與響應式排版。
- `app.js`：搜尋、腔調篩選、靈感產生與複製功能。
- `需求分析與Gemini提示詞.md`：需求拆解、系統規格、資料格式與 Gemini 分析 Prompt。
- `render.yaml`：Render 靜態網站部署設定。

## 資料與語言說明

客語標音參照教育部《臺灣客語拼音方案》整理為入門及創作用示例。各腔調、語境與變調可能影響實際讀音；正式學習或引用時，請以[教育部臺灣客語辭典](https://hakkadict.moe.edu.tw/)及音檔核對。華語、英文、日語、韓語欄位是意思與常見說法的比較，不是各語言拼音的一對一轉換。歌詞段落為創作靈感草稿，建議請熟悉客語的使用者校訂。

參考：[教育部臺灣客語拼音方案及使用說明](https://language.moe.gov.tw/001/Upload/files/site_content/M0001/language_112/wp-content/uploads/2023/06/%E6%8B%BC%E9%9F%B3%E6%96%B9%E6%A1%88%E5%8F%8A%E4%BD%BF%E7%94%A8%E8%AA%AA%E6%98%8E.pdf)。

## AI 協作紀錄

- 使用 Gemini 規劃題目需求、目標使用者、功能流程、資料欄位與驗收方向；提示詞整理在 `需求分析與Gemini提示詞.md`。
- 使用 OpenAI Codex 依規格撰寫單頁網站、互動程式、樣式、README 與 Render 部署設定。
- 拼音與詞句仍需以教育部辭典及熟悉各腔調者複核；AI 產生內容作為初稿，不宣稱為權威語料。

## GitHub 與 Render 部署

本專案根目錄包含 `render.yaml`，Render Blueprint 可將它辨識為靜態網站設定。建立 GitHub repository 並推送專案後，在 Render 選擇 **New → Blueprint** 並連結該 repository，即可依 Blueprint 建立服務。網站入口為 `index.html`，Publish Directory 為專案根目錄，不需要建置步驟。也可在 Render 選擇 **New → Static Site**，連結 repository，Build Command 留空、Publish Directory 設為 `.`。

部署完成後，請將 GitHub repository 與 Render `onrender.com` 網址補到作業繳交欄位。

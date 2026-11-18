# MFH 黃孟帆個人網站

由舊版 Wix 網站搬遷的靜態網站（純 HTML / CSS / JS，無需建置），部署於 GitHub Pages。

## 頁面

| 檔案 | 頁籤 |
| --- | --- |
| `index.html` | 首頁 |
| `work.html` | 工作經歷 |
| `views.html` | 設計觀點 |
| `contest.html` | 指導競賽 |
| `projects.html` | 計畫案 |
| `toolkit.html` | 創新企劃工具 |
| `online.html` | 線上討論（密碼頁，內容以 AES-GCM 加密後內嵌） |

`embeds/` 放內嵌頁（競賽統計、創新企劃工具、Mina 助教聊天），`images/` 放圖片。

## 注意

- 線上討論頁的密碼只在瀏覽器端驗證，4 位數密碼可被暴力破解，僅能擋一般訪客。
- Mina 聊天視窗連到 `https://dify-chat.onrender.com`；上線網址的 origin
  （例如 `https://afa7777.github.io`）必須加入該後端的 `ALLOWED_ORIGINS`，否則會顯示「發生錯誤」。

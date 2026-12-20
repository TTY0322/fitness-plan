# 健身菜單產生器

[![CI](https://github.com/TTY0322/fitness-plan/actions/workflows/test.yml/badge.svg)](https://github.com/TTY0322/fitness-plan/actions/workflows/test.yml)

輸入身體資料、健身目標和手邊有的器材，自動產生一份**一週訓練課表**與**每日飲食建議**，並可以把菜單存起來、重新命名或刪除。

🔗 **線上 Demo**：https://fitness-plan-6kw8.vercel.app/

> 後端部署在 Render 免費方案，閒置一段時間後會休眠，第一次產生菜單可能要等 30–60 秒。
> 免費方案的資料庫不會永久保存，重新部署後已儲存的菜單會清空。

<!-- 截圖：把圖片放在 docs/ 資料夾後，取消下一行的註解 -->
<!-- ![畫面截圖](docs/screenshot.png) -->

## 功能

- **四步驟填寫**：基本資料 → 健身目標 → 器材選擇 → 產生菜單
- **6 種健身目標**：增肌增重、減脂瘦身、塑形雕塑、提升肌力、提升體能、維持健康
- **依器材挑選動作**：只會排入使用者有的器材能做的動作
- **AI 產生一週課表**：由 Gemini 依身體資料、目標與器材排出分化方式、動作、組數次數與注意事項。動作只能從使用者器材做得到的清單中選（用 JSON Schema 限制），後端也會再檢查天數、重複動作等內容
- **飲食建議**：計算 BMI、基礎代謝、每日總消耗、建議熱量，以及蛋白質、碳水、脂肪的克數
- **飲食數據由程式計算**：BMI、熱量等公式交給程式，不交給 AI，確保每次結果一致
- **我的菜單**：產生的菜單會存進資料庫，可以查看、重新命名、刪除，重開伺服器也不會消失
- **列印 / 存成 PDF**
- 填到一半的表單會暫存在瀏覽器（localStorage），重新整理不會不見

## 使用技術

| 分類 | 技術 |
|---|---|
| 前端 | React、Vite |
| 後端 | Node.js、Express |
| 資料庫 | SQLite（better-sqlite3） |
| AI | Gemini API（@google/genai）、Zod |
| 測試 | Vitest、Supertest |

## 專案結構

```
training/
├── src/                    # 前端（React）
│   ├── App.jsx             # 頁面切換、表單狀態、呼叫 API
│   └── components/         # 各步驟、結果頁、我的菜單
└── server/                 # 後端（Express）
    ├── index.js            # 啟動 server（port 3001）
    ├── app.js              # 所有 API route 與輸入驗證
    ├── db.js               # 連線 SQLite、建立資料表
    ├── lib/aiPlan.js       # 呼叫 AI 產生課表、驗證 AI 回傳的內容
    ├── lib/generatePlan.js # 營養計算（舊版的規則式課表也在這裡）
    ├── data/               # 目標、動作、器材資料
    └── tests/              # 自動化測試
```

## 如何執行

需要 **Node.js 18 以上**。前端和後端要**分別開兩個終端機**執行。

**1. 下載專案**

```bash
git clone https://github.com/TTY0322/fitness-plan.git
cd fitness-plan
```

**2. 啟動後端**（終端機 1）

```bash
cd server
npm install
export GEMINI_API_KEY=你的金鑰   # 到 Google AI Studio 建立
npm run dev
```

金鑰只放在後端的環境變數，不要寫進程式碼或 commit 進 Git。部署時在 Render 的 Environment 設定 `GEMINI_API_KEY`。產生菜單有次數限制：每個 IP 每小時 10 次。

看到 `Server is running on http://localhost:3001` 就成功了。第一次啟動時會自動建立資料庫檔案 `server/plans.db`。

**3. 啟動前端**（終端機 2，在專案根目錄）

```bash
npm install
npm run dev
```

打開終端機顯示的網址（預設是 http://localhost:5173）。

## 測試

```bash
cd server
npm test
```

使用 Vitest + Supertest，共 19 個測試：

- **API 測試**（`tests/api.test.js`）：直接對 Express app 發請求，不用開 server。涵蓋輸入驗證（400）、找不到資料（404）、AI 失敗（502），以及新增 → 查詢 → 改名 → 刪除的完整 CRUD 流程
- **單元測試**（`tests/nutrition.test.js`）：BMI、基礎代謝、建議熱量的計算

測試時：

- 用 `vi.mock` 把 AI 換成固定回傳的假函式，不會真的呼叫 Gemini，所以不需要金鑰、不花錢，結果每次都一樣
- 資料庫改用 SQLite 的記憶體模式（`:memory:`），不會寫進 `plans.db`

## API

Base URL：`http://localhost:3001`

| Method | 網址 | 說明 | 成功 | 失敗 |
|---|---|---|---|---|
| GET | `/api/goals` | 所有健身目標 | 200 | |
| GET | `/api/goals/:id` | 單一健身目標 | 200 | 404 找不到 |
| GET | `/api/equipment` | 器材分類與器材列表 | 200 | |
| GET | `/api/exercises?pattern=` | 動作列表，可用 `pattern` 篩選 | 200 | |
| POST | `/api/plans` | 產生菜單並存進資料庫 | 201 | 400 資料不正確 |
| GET | `/api/plans` | 所有已儲存的菜單 | 200 | |
| GET | `/api/plans/:id` | 單一菜單 | 200 | 404 找不到 |
| PATCH | `/api/plans/:id` | 修改菜單名稱 | 200 | 400 名稱空白、404 找不到 |
| DELETE | `/api/plans/:id` | 刪除菜單 | 204 | 404 找不到 |

錯誤時統一回傳：

```json
{ "error": "錯誤說明" }
```

### POST `/api/plans` 範例

Request body：

```json
{
  "profile": {
    "sex": "male",
    "age": 25,
    "height": 175,
    "weight": 70,
    "days": 3,
    "hours": 1
  },
  "goal": "muscle",
  "equipment": ["dumbbell", "bench"]
}
```

| 欄位 | 規則 |
|---|---|
| `sex` | `male` 或 `female` |
| `age` | 10–100 的整數 |
| `height` | 100–250（公分） |
| `weight` | 30–300（公斤） |
| `days` | 每週訓練 1–7 天，整數 |
| `hours` | 每次 0.5–3 小時 |
| `goal` | 健身目標的 id，見 `GET /api/goals` |
| `equipment` | 器材 id 的陣列，見 `GET /api/equipment` |

## 資料庫設計

只有一張 `plans` 表：

| 欄位 | 型別 | 說明 |
|---|---|---|
| `id` | INTEGER | 主鍵，自動遞增 |
| `name` | TEXT | 使用者取的名稱，可以是空的 |
| `data` | TEXT | 整份菜單，用 `JSON.stringify` 存成字串 |

菜單是巢狀物件（課表、飲食、提醒⋯⋯），而且不需要針對裡面的內容查詢，所以整份存成 JSON 字串；常被單獨修改的 `name` 則獨立成一個欄位。所有 SQL 都用 `?` 參數化查詢，避免 SQL injection。

## 未來可以改進

- 用 Zod 改寫輸入驗證
- 加入會員登入，讓每個人只看到自己的菜單

## 注意

本菜單依一般原則自動產生，僅供參考。若有傷病、慢性疾病或懷孕，請先諮詢醫師或專業教練。

# 健身菜單產生器 — 後端練習計畫書（零基礎版）

## 調整的原則

- **一次只加一個新東西。** 先不用資料庫，資料先放在記憶體裡（就是一個 JS 陣列），等 API 的觀念熟了，再換成資料庫
- **先手寫，再用工具。** 輸入驗證先自己寫 `if` 判斷，理解在做什麼之後，才換成 Zod 這類套件
- **每個階段都要能跑起來、看得到結果**，才進下一關

`lesson1/server.js` 等自己寫完同一階段之後，可以拿來對照，但不要先看。先看的話，會變成在「抄」，不是在「想」。

## 第 0 階段：先搞懂觀念（半天，還不用寫 code）

要能用自己的話回答這些問題（面試真的會問）：

1. 前端和後端各負責什麼？為什麼不能全部放在前端？
前端負責畫面和使用者的互動；後端是跑在 server 上的程式，負責驗證請求、執行商業邏輯，再去讀寫資料庫。不能全部放在前端，原因是前端的程式碼使用者都看得到、也改得了，所以機密資料和重要的規則都要放在後端。另外，存在瀏覽器裡的資料只有那台裝置看得到，多個使用者或多台裝置要共用資料，就一定要有後端。
2. 什麼是 HTTP request / response？裡面有哪些部分？（method、URL、headers、body）
3. `GET`、`POST`、`PATCH`、`DELETE` 各用在什麼時候？
4. 常見的狀態碼：200、201、400、404、500 分別代表什麼？
5. 什麼是 JSON？什麼是 API？

**動手做：** 安裝 Postman（或用 VS Code 的 REST Client 擴充套件），去打一個公開的 API，例如 `https://jsonplaceholder.typicode.com/todos/1`，看看 response 長什麼樣子。

- [ ] 能回答以上 5 題
- [ ] 用 Postman 打過一個公開 API

### 面試回答（先自己試著講，再點開對答案）

<details>
<summary>1. 前端和後端各負責什麼？為什麼不能全部放在前端？</summary>

> 前端負責畫面和使用者的互動；後端是跑在 server 上的程式，負責驗證請求、執行商業邏輯，再去讀寫資料庫。不能全部放在前端，原因是前端的程式碼使用者都看得到、也改得了，所以機密資料和重要的規則都要放在後端。另外，存在瀏覽器裡的資料只有那台裝置看得到，多個使用者或多台裝置要共用資料，就一定要有後端。

- 三層關係：`前端 ⇄ 後端 ⇄ 資料庫`，前端**不會**直接碰資料庫
- 程式碼放在前端：會被**看到**（抄襲），也會被**修改**（繞過規則）
- 打包、壓縮過的程式碼只是難讀，不算是保護

</details>

<details>
<summary>2. 什麼是 HTTP request / response？裡面有哪些部分？</summary>

> HTTP 是瀏覽器和 server 溝通的規則。瀏覽器送出 request，server 回傳 response，一來一回。Request 有四個部分：Method（要做什麼動作）、URL（對哪個資源）、Headers（附加資訊，例如 `content-type`）、Body（要送出的資料，GET 通常沒有）。Response 有三個部分：Status Code（結果如何）、Headers、Body（回傳的資料，通常是 JSON）。

- 口訣：Request = **M**ethod、**U**RL、**H**eaders、**B**ody；Response = **S**tatus、**H**eaders、**B**ody
- 追問：GET 沒有 body，要帶條件就放在網址的查詢參數，例如 `/api/exercises?pattern=squat`
- 追問：HTTPS 是**加密過的** HTTP，傳輸途中被攔截也看不懂

</details>

<details>
<summary>3. GET、POST、PATCH、DELETE 各用在什麼時候？</summary>

> GET 讀取、POST 新增、PATCH 修改部分欄位、PUT 整筆取代、DELETE 刪除，剛好對應 CRUD 四種操作。同一個網址用不同的 method 來區分動作，就是 RESTful API 的設計方式。

| Method | CRUD | 例子 |
|---|---|---|
| `GET` | Read | `GET /api/plans`、`GET /api/plans/1` |
| `POST` | Create | `POST /api/plans` |
| `PATCH` | Update（部分） | `PATCH /api/plans/1`，body 只放 `{ "name": "新名字" }` |
| `PUT` | Update（整筆） | `PUT /api/plans/1`，body 放完整資料 |
| `DELETE` | Delete | `DELETE /api/plans/1` |

</details>

<details>
<summary>4. 常見的狀態碼代表什麼？</summary>

> 2xx 是成功，3xx 是重新導向，4xx 是 client 端的錯誤，像是資料不合法或找不到資源；5xx 是 server 端的錯誤。

| 狀態碼 | 意思 | 什麼時候用 |
|---|---|---|
| 200 OK | 成功 | GET、PATCH 成功 |
| 201 Created | 新增成功 | POST 新增了一筆資料 |
| 204 No Content | 成功但沒有內容 | DELETE 成功 |
| 301 / 302 | 永久 / 暫時導向 | 網站搬家 / 沒登入被帶到登入頁 |
| 304 Not Modified | 資料沒變，用快取 | 重新整理時圖片沒變 |
| 400 Bad Request | 送來的資料不合法 | `days: 9` |
| 401 Unauthorized | 沒有登入 | 沒帶登入憑證 |
| 403 Forbidden | 有登入但沒有權限 | 想刪別人的菜單 |
| 404 Not Found | 找不到 | id 不存在 |
| 500 Internal Server Error | server 壞了 | 程式 crash |

- 4xx 像點了菜單上沒有的菜（**客人**的問題），5xx 像廚房失火（**店家**的問題）
- 找不到資料要回 404，不是 200，前端才知道要顯示「找不到」

</details>

<details>
<summary>5. 什麼是 JSON？什麼是 API？</summary>

> **JSON** 是一種輕量的文字資料格式。因為網路只能傳文字，而且前後端可能用不同的程式語言寫，所以大家用 JSON 當作共通格式來交換資料。
>
> **API** 是程式之間溝通的介面，定義了可以請求哪些功能、怎麼請求、會得到什麼回應。在 Web 開發中，通常指後端提供的一組網址，前端透過 HTTP 請求來存取資料。

- `JSON.stringify()`：物件 → 文字；`JSON.parse()`：文字 → 物件
- JSON 和 JS 物件的差別：key 和字串**只能用雙引號**、不能放函式、不能有結尾逗號
- API 就像餐廳的菜單和服務生：不用知道廚房怎麼煮，照菜單點餐就好

</details>

## 第 1 階段：第一個 server（1 天）

- 在 `training/server/` 執行 `npm init`，再安裝 `express`
- 寫出 `GET /api/hello`，回傳 `{ message: "hi" }`
- 用瀏覽器和 Postman 都打打看
- 學會用 `node --watch` 讓 server 在存檔時自動重啟

**做完的標準：** 能解釋 `app.get(...)`、`req`、`res`、`app.listen(...)` 每一行在做什麼。
**要查的關鍵字：** Express routing、`res.json`

- [x] `GET /api/hello` 可以正常回應
- [x] 用 `npm run dev` 啟動，存檔時自動重啟

### 面試回答（先自己試著講，再點開對答案）

<details>
<summary>1. 解釋這個 Express server 每一行在做什麼</summary>

```js
import express from 'express'               // 把 Express 套件引入這個檔案
const app = express()                       // 建立一個 Express 應用程式，存在 app 裡
app.get('/api/hello', (req, res) => {...})  // 登記一個路由：收到 GET /api/hello 時，執行這個函式
res.json({ message: 'hi' })                 // 用 JSON 格式回傳資料給前端
app.listen(PORT, () => {...})               // 啟動 server，在指定的 port 上等待請求
```

> 路由（route）＝ method ＋ 網址 ＋ 要執行的函式。

- `app.get` 是**後端在寫菜單**：規定「有人用 GET 來這個網址時要做什麼」，不是後端主動去拿東西
- 路由裡的函式**不會馬上執行**，有 request 進來才會跑，而且每個 request 都會跑一次
- `app.listen` 不是產生連結，而是**開門營業**。port 像門牌號碼：前端 Vite 用 5173，後端用 3001
- `listen` 後面的 `console.log` 只在啟動成功時執行一次

</details>

<details>
<summary>2. req 和 res 分別是什麼？</summary>

> `req`（request）是這次請求的所有資訊，包含 method、網址、headers、body；`res`（response）是用來回應的工具，要呼叫它的方法（例如 `res.json()`）才會真的把資料送出去。

</details>

<details>
<summary>3. 把 app.get 改成 app.post，用瀏覽器打開會怎樣？</summary>

> 會得到 404 和 `Cannot GET /api/hello`。因為 `app.post` 只處理 POST 請求，而在瀏覽器網址列輸入網址送出的一定是 GET。要測試 POST 必須用 Postman 這類可以選 method 的工具。

</details>

<details>
<summary>4. res.send 和 res.json 有什麼差別？</summary>

> `res.send('文字')` 回傳的 Content-Type 是 `text/html`，`res.json({...})` 是 `application/json`。前端靠 Content-Type 判斷怎麼解讀資料，所以寫 API 要用 `res.json`。

</details>

<details>
<summary>5. 為什麼改完程式碼要重新啟動 server？</summary>

> 執行 `node index.js` 時，Node 會把程式碼讀進記憶體，之後就一直用那個版本，不會再回頭讀檔案。所以要重啟才會生效。開發時用 `node --watch` 讓它在檔案變動時自動重啟。

</details>

<details>
<summary>6. package.json 和 package-lock.json 分別是什麼？</summary>

> `package.json` 記錄專案的設定和需要的套件，版本用範圍表示（例如 `^5.3.0`）；`package-lock.json` 是 npm 自動產生的，記錄每個套件實際安裝的確切版本，包含間接依賴的套件，讓每台電腦都裝到完全相同的版本。兩個檔案都要提交到 Git，`node_modules` 則不用，因為用 `npm install` 就能裝回來。

- 比喻：`package.json` 是購物清單，`package-lock.json` 是結帳收據
- `package-lock.json` 不要手動改

</details>

### 這一階段踩過的坑

- **`npm install` 前先用 `pwd` 確認資料夾**：套件會裝在目前所在的資料夾，裝錯地方就會變成前端的套件
- **npm script 要寫完整的指令**：`"dev": "node --watch index.js"`，第一個字必須是要執行的程式（`node`），不能只寫 `--watch`，也不能照抄前端的 `vite`
- **改完檔案記得存檔**：VS Code 分頁上有白色圓點 ● 代表還沒存
- **方法呼叫的格式是 `物件.方法(資料)`**：`res.json({ message: 'hi' })`，不是 `res.{ message: 'hi' }`

## 第 2 階段：把前端的資料變成 API（1 天）

- 把 `goals.js`、`equipment.js`、`exercises.js` 複製到 server 裡
- 寫出 `GET /api/goals`、`GET /api/equipment`、`GET /api/exercises`
- 寫出 `GET /api/goals/:id`：找不到時要回 **404**
- 寫出 `GET /api/exercises?pattern=squat`，用查詢參數來篩選

**做完的標準：** 分得清楚 `req.params` 和 `req.query` 的差別，也知道什麼時候該用哪一個。

- [x] 三支列表 API
- [x] `/:id` 找不到時回 404
- [x] 查詢參數篩選

### 面試回答（先自己試著講，再點開對答案）

<details>
<summary>1. req.params 和 req.query 有什麼差別？</summary>

> `req.params` 拿的是網址路徑裡的變數，路由要寫 `/:id` 才拿得到，用來指定**某一個**資源。`req.query` 拿的是網址 `?` 後面的查詢參數，路由不用改，用來做**篩選、排序、分頁**這類可有可無的條件。

```
/api/goals/muscle            → req.params = { id: 'muscle' }
/api/exercises?pattern=squat → req.query  = { pattern: 'squat' }
```

- 沒帶查詢參數時，`req.query.pattern` 是 `undefined`；帶了 `?pattern=` 但沒給值時是 `''`

</details>

<details>
<summary>2. 拿某一個動作的詳細資料，網址要設計成 /api/exercises/bb-squat 還是 /api/exercises?id=bb-squat？</summary>

> 用 `/api/exercises/bb-squat`。要拿的是某一個特定的資源，id 是必要的，所以放在路徑裡用 `req.params`。`?id=` 適合可有可無的條件；而且這樣也跟 `/api/goals/:id` 一致，符合 RESTful 的慣例。

</details>

<details>
<summary>3. 為什麼 /api/goals/abc 回 404，但 /api/exercises?pattern=abc 回 200 + 空陣列？</summary>

> `/api/goals/abc` 要找的是某一個資源，它不存在，所以回 404。`/api/exercises?pattern=abc` 要找的是列表，列表本身存在，只是篩選結果是空的，所以回 200 和空陣列。前端拿到陣列直接顯示就好，比較好處理。

- 比喻：搜尋「紫色冰箱」沒結果，網站會說「找不到符合的商品」，不會說「這個頁面不存在」

</details>

<details>
<summary>4. res.status(404) 後面為什麼一定要接 .json(...)？</summary>

> `res.status()` 只是設定狀態碼，不會把 response 送出去，要接 `.json()` 或 `.send()` 才會真的送出。沒接的話，前端會一直等待直到逾時。

- 比喻：`status` 是在信封上蓋章，`json` 才是把信寄出去
- `res.status(404).json(...)` 這種接在後面寫的方式叫做**鏈式呼叫（method chaining）**

</details>

<details>
<summary>5. 為什麼找不到的時候要寫 return？</summary>

> 送出 response 之後，函式不會自動停止，會繼續往下執行。沒寫 `return` 就會執行到下面的 `res.json(goal)`，對同一個 request 回應第二次，終端機會出現 `Cannot set headers after they are sent to the client`。如果後面做的是刪除資料或扣款，還會在不該執行的時候執行。

```js
if (出問題) {
  return res.status(4xx).json({ error: '...' })   // 提早結束
}
res.json(正常的結果)
```

- 這種「先處理錯誤，提早 return」的寫法叫做 **early return**（guard clause）

</details>

### 這一階段踩過的坑

- **`../` 和 `./` 搞混**：`../` 是上一層、`./` 是同一層。`../server/data/goals.js` 雖然能動，但是繞了遠路，資料夾改名就會壞掉
- **看錯誤訊息先看第一行**：`Cannot find module '...'` 會直接告訴你 Node 去哪裡找檔案，跟實際位置比對就知道錯在哪
- **`res.json()` 括號裡放什麼，前端就拿到什麼**：`res.json({ message: GOALS })` 會多包一層，要直接回傳陣列就寫 `res.json(GOALS)`
- **`&&` 不是「兩個都要」**：`A && B` 在 A 為真時只會回傳 B。要同時回傳兩份資料，要包成一個物件 `{ categories: ..., equipment: ... }`
- **新增路由時不小心覆蓋了舊的**：`/api/goals` 和 `/api/goals/:id` 是兩支不同的 API，都要保留
- **`res.status(404)` 沒接 `.json()`**：前端一直轉圈圈
- **刪掉了 `return`**：前端看起來正常，但終端機一直噴 `Cannot set headers after they are sent`
- **沒帶查詢參數是 `undefined`，不是 `''`**：要兩種情況都處理
- **修好一個 bug，又弄壞另一個地方（regression）**：改完程式要把所有情況都重新測一次
- **複製貼上後沒改錯誤訊息**：「找不到這個目標」被複製到動作的 API

## 第 3 階段：用 POST 產生菜單（1–2 天）

- 把 `src/lib/generatePlan.js` 搬到 server 裡（它沒有用到 React，可以直接用）
- 寫出 `POST /api/plans`：讀取 `req.body`，呼叫 `generatePlan` 之後回傳結果
- **自己用 `if` 寫驗證**：`days` 只能是 1–7、`age` 必須是數字、`goal` 必須存在……不合法就回 **400**，並附上錯誤訊息

**做完的標準：** 故意送錯誤的資料，server 不能掛掉，而且要回清楚的錯誤訊息。
**要查的關鍵字：** `express.json()` middleware（沒加的話 `req.body` 會是 `undefined`，這是新手最常卡的地方）

- [x] `POST /api/plans` 回傳菜單
- [x] 錯誤輸入回 400，錯誤格式統一
- [ ] （選做）body 不是合法 JSON 時，用錯誤處理 middleware 回傳乾淨的錯誤，不要洩漏路徑

### 面試回答（先自己試著講，再點開對答案）

<details>
<summary>1. 為什麼後端一定要驗證輸入？前端不是已經檢查過了嗎？</summary>

> 因為前端送來的東西不能信任。前端的檢查只是為了使用者體驗，任何人都可以用 Postman 或 DevTools 繞過前端，直接送任意資料給後端。沒有驗證會有三個問題：第一，程式可能 crash 並回傳 500，狀態碼錯誤；第二，錯誤訊息可能洩漏 server 的內部資訊，例如檔案路徑；第三，也是最危險的，錯誤的資料可能被當成正常的資料處理，甚至存進資料庫，而且很難被發現。

- 這次的「壞人測試」：`{}` 和 `days: 9` 回 500 並洩漏路徑；`age: "abc"` 回 200，但熱量全部變成 `null`
- 安靜地壞掉（回 200 但資料是錯的）比大聲地壞掉（500）更危險

</details>

<details>
<summary>2. app.use(express.json()) 在做什麼？沒有它會怎樣？</summary>

> `express.json()` 是一個 middleware，在 request 到達路由之前，先把 body 的 JSON 文字解析成 JavaScript 物件，放進 `req.body`。沒有它的話，Express 不會處理 body，`req.body` 會是 `undefined`。

- Middleware：request 到達路由之前先經過的處理程序，用 `app.use()` 啟用，要寫在路由**前面**
- `express.json()` 背後做的是 `JSON.parse`（文字 → 物件）；`res.json()` 背後做的是 `JSON.stringify`（物件 → 文字）

</details>

<details>
<summary>3. 驗證失敗應該回 400 還是 500？</summary>

> 回 400。400 代表 client 送來的資料有問題，前端看到就知道要修正輸入；500 代表 server 自己出錯。如果驗證失敗回 500，前端會以為是後端壞了，而且通常 500 就代表程式 crash 了，還可能洩漏內部資訊。

</details>

<details>
<summary>4. "abc" > 7 和 "abc" < 1 都是 false，這對寫驗證有什麼影響？</summary>

> 拿非數字（字串、`undefined`）跟數字比大小，結果一律是 `false`。所以如果只寫「大於最大值或小於最小值就擋掉」，這些值兩個條件都是 `false`，就會通過檢查。所以要先檢查型別（`Number.isInteger`、`Number.isFinite`），再比範圍。更好的想法是「只允許合法的值，其他全部擋掉」（白名單），而不是「列出不合法的情況」（黑名單），因為不合法的情況永遠列不完。

</details>

<details>
<summary>5. 什麼是 DRY？</summary>

> DRY 是 Don't Repeat Yourself。當好幾段程式碼只有少數幾個值不一樣時，就把相同的邏輯抽成一個函式，不一樣的部分當作參數傳進去。這樣邏輯只存在一個地方，要修改或修 bug 時只要改一次，程式碼也比較好讀、比較不容易寫錯。

```js
function isNumberInRange(value, min, max) {
  return Number.isFinite(value) && value >= min && value <= max
}

if (!isNumberInRange(profile.height, 100, 250)) { ... }
```

- 不改變功能、只把程式碼整理得更好，叫做**重構（refactor）**，重構完一定要測試，確認結果完全一樣

</details>

### 這一階段踩過的坑

- **相對路徑是從「寫 import 的那個檔案」出發**：`lib/generatePlan.js` 要用 `../data/`，`index.js` 才用 `./data/`
- **`req.body` 是 `undefined`**：忘了 `app.use(express.json())`
- **看錯誤訊息先找自己的檔名**：`at file:///.../index.js:37:10` 就是出錯的那一行，下面的 `node_modules` 可以跳過
- **逗號不能當「而且」用**：`if (a, b, c === undefined)` 只會檢查最後一個；要寫 `if (!a || !b || !c)`
- **只檢查範圍會漏掉非數字**：`"abc"`、`undefined`、`3.5` 都通過了 `days > 7 || days < 1`
- **只檢查「有沒有填」不夠**：`goal: "abc"` 有填，但不是真的目標，要去 `GOALS` 裡找
- **從別的路由複製程式碼，變數名稱沒改**：`/api/plans` 裡沒有 `id`
- **多一個 `}` 會讓整個 server 掛掉（SyntaxError）**：用錯誤訊息的行號找，或把游標放在 `{` 旁邊看 VS Code 框起來的配對
- **`male` 沒加引號**：變成變數名稱，`ReferenceError: male is not defined`，所有 request 都 500
- **「既不是 A 也不是 B」要用 `&&`**：`sex !== 'male' && sex !== 'female'`；用 `||` 會永遠成立，把所有人都擋掉
- **`is...()` 前面忘了加 `!`**：該通過的被擋掉、該擋掉的卻通過
- **`.every()` 要接在陣列後面**：`Array.isArray(x).every()` 會出錯，因為 `Array.isArray` 回傳的是布林值
- **`every` 的括號裡要放函式**：`equipment.every(id => EQUIPMENT.some(obj => obj.id === id))`，`id =>` 是用來接住每個元素的
- **改完沒存檔**：打開 VS Code 的自動存檔（File → Auto Save）

## 第 4 階段：串接前端（1 天）

- 前端改成用 `fetch` 呼叫 API，不再直接 import `generatePlan`
- 一定會碰到 **CORS 錯誤**，這是故意留下來的關卡：先查清楚它為什麼會出現，再去解決
- 處理 loading 狀態和錯誤狀態（API 掛掉時畫面要顯示什麼？）

**做完的標準：** 前後端一起跑，整個流程都正常。

- [x] 前端透過 API 拿到菜單
- [x] 理解並解決 CORS
- [x] 有 loading 與錯誤畫面

### 面試回答（先自己試著講，再點開對答案）

<details>
<summary>1. 前端怎麼呼叫後端 API？fetch 的每個部分是什麼？</summary>

> 用瀏覽器內建的 `fetch`。第一個參數是 URL，第二個參數是設定：`method` 是 HTTP 方法，`headers` 裡的 `Content-Type: application/json` 告訴後端 body 是 JSON，`body` 要先用 `JSON.stringify` 把物件轉成文字。回來的 response 要再用 `await res.json()` 轉回物件。因為送出去和等回應都要時間，所以要用 `async`/`await`。

```js
const res = await fetch('http://localhost:3001/api/plans', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})
const data = await res.json()
```

- `fetch` 就是「用程式碼操作的 Postman」：URL、Method、Headers、Body 四個部分一一對應

</details>

<details>
<summary>2. 什麼是 CORS？為什麼會發生？怎麼解決？</summary>

> 瀏覽器有「同源政策」：網頁只能向同一個來源拿資料，來源是「協定 + 網域 + port」三個都一樣。我的前端在 `localhost:5173`、後端在 `localhost:3001`，port 不同所以不同源，瀏覽器會把請求擋下來。解決方法是讓**後端**在回應裡加上 `Access-Control-Allow-Origin` header，告訴瀏覽器允許這個來源。在 Express 裡可以用 `cors` 套件，`app.use(cors())`。

- **是瀏覽器擋的，不是後端擋的**，所以用 Postman 打同一個 API 不會有 CORS 錯誤
- 這個規則是為了安全：避免壞人的網站偷偷用你的登入狀態，向別的網站拿你的資料
- `cors()` 預設是 `*`（允許所有來源），正式上線應該只允許自己的前端：`cors({ origin: 'https://我的網址' })`

</details>

<details>
<summary>3. fetch 遇到 400 或 500 會拋出錯誤嗎？要怎麼處理錯誤？</summary>

> 不會。只要有收到後端的回應，就算是 400、500，`fetch` 都算成功，所以要自己檢查 `res.ok`（status 是 2xx 才是 `true`）。只有**連不到後端**（server 關掉、網路斷了）時，`fetch` 才會拋出錯誤，這要用 `try...catch` 接住。所以錯誤要分兩種處理。

| 情況 | fetch 的反應 | 怎麼處理 |
|---|---|---|
| 後端有回應但說錯了（400、500） | 正常拿到 `res` | 檢查 `res.ok` |
| 連不到後端 | 拋出 `Failed to fetch` | `try...catch` |

</details>

<details>
<summary>4. 你怎麼處理 loading？為什麼 setLoading(false) 放在 finally？</summary>

> 用一個 `loading` state 當開關。送出 request 前設成 `true`，按鈕變成 `disabled` 並顯示「產生中...」，避免使用者重複送出。結束時設回 `false`。`fetchPlan` 有三種結束方式：成功、回 400 時 `return`、連不到後端跳到 `catch`。`finally` 不管哪一種都一定會執行，所以放在這裡不會漏掉，按鈕也不會永遠卡在「產生中」。

</details>

<details>
<summary>5. 前端已經有驗證了，為什麼後端還要驗證？反過來呢？</summary>

> 兩個目的不一樣。前端驗證是為了**使用者體驗**，馬上告訴使用者哪裡填錯，不用等後端；後端驗證是為了**安全**，因為前端驗證可以被繞過，例如用 Postman 直接打 API。所以兩個都要有。

- 實際例子：前端把年齡當**字串** `"25"` 送出，後端的 `Number.isInteger` 擋下來回 400，證明後端驗證有在發揮作用
- 修正方式是**前端**送出前用 `Number()` 轉成數字，遵守 API 的格式約定；後端繼續嚴格驗證

</details>

### 這一階段踩過的坑

- **`<input>` 的 `e.target.value` 永遠是字串**，就算 `type="number"` 也一樣；送給後端前要轉成數字
- **不要在 `onChange` 就轉數字**：`Number('')` 是 `0`，會讓「有沒有填」的判斷壞掉；要在送出的那一刻才轉
- **用 `EMPTY_FORM` 的值去組 body**：送出去的永遠是空白資料；使用者填的資料在 `form` 裡
- **字串欄位不要包 `Number`**：`Number('male')` 是 `NaN`
- **`onNext={() => fetchPlan}` 沒有執行函式**：要加 `()` 才會真的呼叫
- **後端回 400 時，前端直接把 `{ error }` 當成菜單存起來**：畫面爆掉（`Cannot read properties of undefined`），所以要檢查 `res.ok`
- **`const` 只活在它所在的 `{ }` 裡**：`try` 裡宣告的 `res`、`data`，在外面拿不到；用到它們的程式碼要一起放進 `try`
- **縮排怪怪的，通常就是 `{ }` 少了或多了**：用 Shift + Option + F 自動排版就看得出來
- **props 要分清楚是「動作」還是「狀態」**：`onNext` 傳函式，`loading` 直接傳值 `loading={loading}`
- **用了 `await`，外面的函式就一定要是 `async`**
- **前端驗證會擋住請求**：在畫面上輸入 999 根本到不了後端，要測後端驗證得改程式碼或用 Postman
- **改完沒存檔**（又來了）

## 第 5 階段：CRUD，先用陣列存（1–2 天）

- 產生菜單時，同時存進一個 `plans` 陣列，並給它一個 `id`
- `GET /api/plans`（列表）、`GET /api/plans/:id`、`PATCH /api/plans/:id`（改名稱）、`DELETE /api/plans/:id`
- 前端加一個「我的菜單」頁面

**想一想：** 把 server 重開，資料就不見了。為什麼？下一階段就是要解決這個問題。

- [x] 四支 CRUD API，狀態碼正確（201、204、404）
- [x] 「我的菜單」頁面

### 面試回答（先自己試著講，再點開對答案）

<details>
<summary>1. 什麼是 CRUD？分別對應哪個 HTTP method？</summary>

> CRUD 是對資料最基本的四種操作：新增（Create）、讀取（Read）、更新（Update）、刪除（Delete），分別對應 HTTP 的 POST、GET、PATCH（或 PUT）、DELETE。在 REST 的設計裡，同一個網址代表同一種資源，例如 `/api/plans` 代表菜單，再用不同的 method 表示要對它做什麼。

| Method | 網址 | 做什麼 | 成功時 |
|---|---|---|---|
| POST | `/api/plans` | 新增菜單 | 201 |
| GET | `/api/plans` | 列出所有菜單 | 200 |
| GET | `/api/plans/:id` | 拿一份菜單 | 200（找不到 404） |
| PATCH | `/api/plans/:id` | 改名字 | 200（找不到 404、名字錯 400） |
| DELETE | `/api/plans/:id` | 刪除菜單 | 204（找不到 404） |

- PATCH 只改部分欄位；PUT 是整份換掉。我只改 `name`，所以用 PATCH

</details>

<details>
<summary>2. 新增成功回 201、刪除成功回 204，為什麼不全部都回 200 就好？</summary>

> 狀態碼能讓前端不用看內容就知道發生了什麼事。201 Created 代表「有新的資料被建立了」，通常會把新建立的那一筆回傳；204 No Content 代表「成功了，但沒有內容要給你」，刪除之後資料已經不存在，沒什麼好回傳。用正確的狀態碼，API 才符合大家熟悉的慣例，別人一看就懂。

- 204 沒有 body，後端用 `res.status(204).end()`；前端**不能**對它 `await res.json()`，會出錯
- PATCH 是修改既有的資料，沒有新增東西，所以回 200，不是 201

</details>

<details>
<summary>3. 刪除時，為什麼用 findIndex + splice，而不是 splice(id, 1)？</summary>

> 因為 `splice` 要的是陣列的「位置」（index），而 id 和位置不是同一件事。例如陣列是 `[id1, id2, id3]`，id 2 的位置其實是 1。用 `splice(2, 1)` 會刪到位置 2，也就是 id 3。刪過幾筆之後，id 和位置會差得更多。所以要先用 `findIndex` 找出這個 id 在第幾個位置，再用那個位置去 `splice`。

- 這種 bug 很危險：**不會報錯**，還會回 204「成功」，但刪的是別人的資料
- `findIndex` 找不到時回傳 `-1`，不是 `undefined`
- 變數名稱很重要：取名 `findID` 容易誤會它是 id，取名 `index` 就清楚多了

</details>

<details>
<summary>4. 把 server 重開，菜單全部不見了，為什麼？要怎麼解決？</summary>

> 因為 `plans` 陣列是存在記憶體（RAM）裡的。server 重開時，程式從頭執行，`const plans = []` 又變回空陣列，`nextId` 也變回 1。記憶體裡的東西只要程式一結束就會被清空。解決方法是把資料存進資料庫，資料庫會把資料寫到硬碟上，server 重開也還在。

| | localStorage（前端） | 陣列（後端記憶體） | 資料庫 |
|---|---|---|---|
| 存在哪 | 使用者的瀏覽器 | server 的記憶體 | server 的硬碟 |
| 重開 server | 還在 | **不見** | 還在 |
| 換電腦 / 瀏覽器 | **不見** | 還在 | 還在 |

</details>

<details>
<summary>5. 前端刪除菜單後，為什麼還要 setPlans(plans.filter(...))？後端不是已經刪掉了嗎？</summary>

> 後端刪掉的是 server 上的資料，但前端畫面是根據 React 的 `plans` state 顯示的，那份 state 還是舊的。React 只有在 state 改變時才會重新畫畫面，所以要自己把那一筆從 state 拿掉。另一個做法是刪除後重新 GET 一次列表，但這樣多打一次 API；直接更新 state 比較快。

- 刪除用 `filter`（拿掉那一筆）；改名用 `map`（把那一筆換成後端回傳的新資料）
- 比較好的做法：先檢查 `res.ok`，後端真的成功了才更新畫面，避免前後端不一致

</details>

### 這一階段踩過的坑

- **程式由上往下執行**：在 `const { profile } = req.body` 之前就用 `profile`，會出現 `Cannot access 'profile' before initialization`
- **驗證通過之後才做事**：`generatePlan` 要放在所有驗證的後面
- **`...` 前面不能加名字**：`{ final: ...final }` 是語法錯誤；`{ id, ...final }` 才是把內容攤開
- **POST 要回傳「新增的那一筆」**，不是整個陣列
- **`req.params.id` 永遠是字串**：要 `Number(req.params.id)`，不然 `'1' === 1` 是 `false`
- **`Number` 的 N 要大寫**：`number(...)` 會 `ReferenceError`
- **複製 route 要改網址**：`/api/goals/:id` 沒改成 `/api/plans/:id`，route 根本打不到，而且被上面同網址的 route 搶走
- **引號的差別**：`plan.name = 'name'` 存的是文字 n-a-m-e；`plan.name = name` 才是變數
- **`req.body || {}`**：完全沒帶 body 時，`req.body` 是 `undefined`，解構會 500
- **`splice` 要用 index，不是 id**
- **`find` 拿到的是同一個物件（參考），不是複製品**：改 `plan.name`，陣列裡的那份也會跟著變
- **`fetch(網址, 設定)` 中間要逗號**；物件的每一項之間也要逗號
- **函式名字兩邊要一樣**：定義 `deleteplans`、呼叫 `handleDelete`，按了會 `ReferenceError`
- **body 要送物件**：`JSON.stringify(newName)` 只送出一個字串；要 `JSON.stringify({ name: newName })`
- **`onClick={setView('x')}` 會無限循環**：畫面一出現就執行，要寫 `onClick={() => setView('x')}`
- **按鈕沒加 `className` 看不到字**：全域 CSS 設定 `color: inherit`，深色模式下白字配淺灰背景
- **`return` 後面直接換行，JSX 會不見**：多行要寫 `return (`
- **JSX 自己關起來的標籤只要一個**：`<MyPlans />`，不是 `<MyPlans> <MyPlans/>`
- **`useEffect` 的函式不能直接加 `async`**：在裡面另外寫一個 async 函式再呼叫
- **元件重新 mount 時，`useEffect(..., [])` 會再跑一次**：切換頁面時列表自動更新就是靠這個

## 第 6 階段：換成真正的資料庫（2–3 天）

- 先學基本的 SQL：`CREATE TABLE`、`INSERT`、`SELECT`、`UPDATE`、`DELETE`、`WHERE`
- 使用 SQLite（`better-sqlite3`）：不用另外裝資料庫伺服器，資料就是一個檔案
- 把第 5 階段的陣列換成資料表。API 的網址和回傳格式**都不需要改**，這就是分層的好處

**做完的標準：** 重開 server，資料還在。

- [x] 會寫基本 SQL
- [x] 資料存進 SQLite，重開後還在

### 面試回答（先自己試著講，再點開對答案）

<details>
<summary>1. 為什麼要用資料庫？存在陣列裡不行嗎？</summary>

> 陣列存在記憶體（RAM）裡，server 一重開，程式從頭執行，資料就全部不見。資料庫會把資料寫進硬碟，所以是持久的（persistent），重開之後還在。我用的是 SQLite，它不需要另外架資料庫伺服器，整個資料庫就是一個檔案（`plans.db`），很適合小專案。如果之後要多人同時大量使用，可以換成 PostgreSQL 這類資料庫伺服器。

- 換成資料庫後，API 的網址和回傳格式都沒變，前端一行都不用改。這就是前後端分離的好處

</details>

<details>
<summary>2. 什麼是 SQL injection？要怎麼防？</summary>

> SQL injection 是攻擊者把惡意的 SQL 混進使用者輸入裡。如果後端用字串拼接組 SQL，例如 `` `WHERE id = ${req.params.id}` ``，攻擊者傳入 `1 OR 1=1`，SQL 就變成 `WHERE id = 1 OR 1=1`。`1=1` 永遠成立，所以會撈出全部資料；更嚴重的還能刪表。防法是用參數化查詢（placeholder）：SQL 裡寫 `?`，值另外傳給 `.get(id)`。資料庫會把它當成「單純的值」，永遠不會當成 SQL 指令執行。

```js
// ❌ 危險：使用者輸入直接拼進 SQL
db.prepare(`SELECT * FROM plans WHERE id = ${req.params.id}`).get()
// ✅ 安全：用 ? 佔位
db.prepare('SELECT * FROM plans WHERE id = ?').get(id)
```

</details>

<details>
<summary>3. 菜單是一個巢狀物件，你怎麼存進資料庫？</summary>

> 資料庫的欄位只能存簡單的值，例如文字、數字、null，不能直接存 JavaScript 物件。所以我把整份菜單用 `JSON.stringify` 轉成字串，存進 `TEXT` 欄位 `data`；讀出來時再用 `JSON.parse` 轉回物件，並和 `id`、`name` 攤平成一個物件回傳給前端，所以前端拿到的格式和以前一樣。會常常單獨修改的 `name` 則獨立成一個欄位，這樣改名時只要 `UPDATE` 那一欄。

- 這種做法簡單，但缺點是不能用 SQL 查詢菜單「裡面」的內容（例如找出所有增肌菜單）。如果有這種需求，就要把資料拆成多張表（正規化）
- 讀多筆時用 `rows.map(row => ({ id: row.id, name: row.name, ...JSON.parse(row.data) }))`：每一筆都要 parse，而且要攤平成前端要的形狀

</details>

<details>
<summary>4. better-sqlite3 的 .run()、.all()、.get() 差在哪？</summary>

> 三個都是執行 SQL，差別在要不要拿回資料、拿回幾筆。`.run()` 用在 INSERT、UPDATE、DELETE 這種不用拿回資料的操作；`.all()` 用在 SELECT 多筆；`.get()` 用在 SELECT 一筆。

| 方法 | 用途 | 回傳 |
|---|---|---|
| `.run()` | INSERT / UPDATE / DELETE | `{ changes, lastInsertRowid }` |
| `.all()` | SELECT 多筆 | 陣列，沒資料時是 `[]` |
| `.get()` | SELECT 一筆 | 一個物件，沒資料時是 `undefined` |

- 所以 GET `/:id` 要檢查 `row === undefined` 再回 404；GET 列表回空陣列就好，不用 404
- 新增後的 id 從 `result.lastInsertRowid` 拿，由資料庫的 `AUTOINCREMENT` 自動產生，不用自己維護 `nextId`

</details>

<details>
<summary>5. DELETE 為什麼不用先 SELECT，PATCH 卻要？</summary>

> `.run()` 回傳的 `changes` 代表這次實際影響了幾筆。DELETE 執行完，如果 `changes` 是 0，代表根本沒有這個 id，就回 404；是 1 就回 204。DELETE 成功後不用回傳內容，所以不需要事先拿那筆資料，少查一次資料庫。PATCH 不一樣，成功後要回傳改好的整份菜單，需要 `row.data`，所以要先 SELECT。

- PATCH 的陷阱：`row` 是 UPDATE **之前**拿出來的複本，`row.name` 還是舊名字。回傳時 `name` 要用新的 `name` 變數，或是 UPDATE 後再 SELECT 一次
- UPDATE 和 DELETE 一定要寫 `WHERE`，不然會改掉或刪掉**整張表**

</details>

### 這一階段踩過的坑

- **Node 版本要對應套件版本**：Node 18 要裝 `better-sqlite3@11`，最新版需要更新的 Node
- **`export default` 的名字要寫對**：`export default dbF` 會 `ReferenceError`
- **import 路徑要指向真的檔案**：是 `./db.js`，不是 `./data/index.js`
- **表名要一致**：`CREATE TABLE plans` 建的表，查詢時不能寫成 `users`
- **`null` 不要加引號**：`'null'` 是四個字的文字，`null` 才是「沒有值」
- **`?` 有幾個，`.run()` 就要給幾個值，而且照順序填**：`UPDATE ... SET name = ? WHERE id = ?` 要 `.run(name, id)`，寫反就改錯筆
- **物件不能直接存進資料庫**：要先 `JSON.stringify`
- **id 要用資料庫給的**：`result.lastInsertRowid`，不是自己的 `nextId`
- **`...` 前面不能加名字（又一次）**：`{ data: ...JSON.parse(row.data) }` 是語法錯誤
- **回傳前要整理資料**：直接 `res.json(row)` 會把 `data` 當字串送給前端，要 parse 並攤平
- **UPDATE 之後 `row` 不會自動更新**：`row.name` 還是舊名字
- **改完要存檔**：舊的 `const plans = []` 刪了卻沒存，檔案裡其實還在

## 第 7 階段：收尾，讓它能放進履歷（1–2 天）

- 寫 README：怎麼啟動、API 列表、資料表的欄位
- 把手寫的驗證換成 Zod，對照前後兩種寫法的差別
- 用 Vitest + Supertest 寫幾個 API 測試
- 推上 GitHub，commit 訊息要寫清楚（面試官真的會看）

- [x] README
- [ ] 改用 Zod（先跳過，列在 README 的「未來可以改進」）
- [ ] API 測試（先跳過；已經把 `app.js` 和 `index.js` 拆開，之後要補很方便）
- [x] 推上 GitHub
- [x] （額外）「我的菜單」可以點開查看，重複使用 `PlanResult` 元件

### 面試回答（先自己試著講，再點開對答案）

<details>
<summary>1. 為什麼要把 app.js 和 index.js 分開？</summary>

> `app.js` 負責建立 Express app 和定義所有 route，最後 `export default app`；`index.js` 只負責 `app.listen` 開 server。這樣做是為了關注點分離：測試的時候只要 import `app`，用 Supertest 直接對它發請求，不用真的佔用一個 port，也不會跟正在跑的開發 server 撞在一起。這是 Express 專案很常見的結構。

</details>

<details>
<summary>2. 哪些檔案不該推上 GitHub？為什麼？</summary>

> 用 `.gitignore` 排除。像 `node_modules` 很大，而且別人可以用 `npm install` 依照 `package.json` 和 `package-lock.json` 自己裝回來；資料庫檔案 `plans.db` 是資料不是程式碼，可能含有使用者的個人資料，而且 server 第一次啟動時 `CREATE TABLE IF NOT EXISTS` 會自動建立；還有 `.env` 這類放密碼、API key 的檔案，絕對不能上傳。

- 確認某個檔案有沒有被忽略：`git check-ignore -v 檔名`

</details>

<details>
<summary>3. git add、commit、push 分別在做什麼？</summary>

> `git add` 把改動放進暫存區，選擇這次要存哪些檔案；`git commit` 把暫存區存成本機的一個版本，附上說明；`git push` 把本機的 commit 上傳到遠端，例如 GitHub。只 commit 不 push 的話，GitHub 上還是舊版本。

- commit 說明要寫「做了什麼」，一個 commit 只做一件事
- `git commit --amend` 可以改最後一個 commit；改了已經 push 的 commit，要 `git push --force`，多人合作時不要這樣做

</details>

<details>
<summary>4. 推上 GitHub 和 deploy 有什麼不一樣？</summary>

> 推上 GitHub 是公開程式碼，別人可以看、可以 clone；deploy 是把程式放到雲端主機上跑起來，別人打開網址就能直接使用。我的專案有前後端，部署時前端可以放 Vercel，後端放 Render，前端的 API 網址要改成用環境變數設定，不能寫死 `localhost`。另外免費主機的硬碟常常是暫時的，SQLite 的資料可能會在重新部署時不見，正式上線通常會改用 PostgreSQL 這類獨立的資料庫服務。

</details>

### 這一階段踩過的坑

- **commit 之後還要 push**：GitHub 不會自動更新
- **commit 說明打錯字**：用 `--amend` 修，再 `--force` 推（只有自己用的 repo 才可以）
- **`.gitignore` 最後一行沒換行**：不影響功能，但之後加東西容易黏在一起
- **元件重複使用時，沒傳的 props 是 `undefined`**：`PlanResult` 在「我的菜單」沒有 `onEdit`，按下去會 `TypeError`，所以改成 `{onEdit && ...}` 有傳才顯示按鈕
- **Vite 範本的 README 要整份換掉**：寫的是 Vite，不是你的專案

## 加分題（全部完成之後再考慮）

- 會員登入（密碼加密、JWT）
- 訓練紀錄（第二張資料表、外鍵）
- [x] 部署上線：前端 Vercel、後端 Render，Demo：https://fitness-plan-6kw8.vercel.app/

### 部署：面試回答

<details>
<summary>1. 你的專案怎麼部署的？</summary>

> 前後端分開部署：前端放在 Vercel，後端 Express 放在 Render，兩邊都連著 GitHub，push 之後會自動重新部署。前端的後端網址用環境變數 `VITE_API_URL` 設定，在 Vercel 上設成 Render 的網址；本機沒設定時就用 `localhost:3001`。後端的 port 用 `process.env.PORT`，因為雲端平台會自己決定 port。

</details>

<details>
<summary>2. 什麼是環境變數？為什麼要用？</summary>

> 環境變數是在程式外面設定、程式裡面讀取的值。同一份程式碼在不同環境（本機、正式上線）需要不同的設定，例如 API 網址、port、資料庫密碼，就用環境變數，不用改程式碼。密碼這類秘密值也不會因此被寫進程式碼、推上 GitHub。

- 前端 Vite：`import.meta.env.VITE_xxx`，名字一定要 `VITE_` 開頭；值是在**打包時**寫進去的，改了要重新部署
- 後端 Node.js：`process.env.xxx`
- 前端的環境變數最後會出現在使用者下載的 JS 裡，所以**不能放秘密**

</details>

<details>
<summary>3. 為什麼正式上線通常不用 SQLite 檔案？</summary>

> SQLite 的資料就是 server 上的一個檔案。很多雲端平台的硬碟是暫時的，重新部署或重啟就會清空，像我的 Render 免費方案就是這樣。而且如果 server 開好幾台分散流量，每台都有自己的檔案，資料會不一致。所以正式上線通常會用獨立的資料庫服務，例如 PostgreSQL，所有 server 都連同一個資料庫。

</details>

<details>
<summary>4. 部署後網站很慢才有反應，為什麼？</summary>

> Render 免費方案閒置 15 分鐘會讓 server 休眠，下一個請求進來時要重新啟動，大約 30–60 秒，這叫冷啟動（cold start）。付費方案或讓 server 一直保持運作就不會有這個問題。我在 README 有註明，讓看 demo 的人知道。

</details>

### 部署時踩過的坑

- **寫死的 `localhost` 上線後會壞**：使用者的瀏覽器會去找使用者自己的電腦
- **`import` 路徑**：`components/` 裡的檔案要用 `../api.js` 往上一層
- **PORT 要讀 `process.env.PORT`**：雲端平台決定 port，寫死 3001 會部署失敗
- **Render 的 Root Directory 要設 `server`**，Vercel 則是 `./`
- **Start Command 用 `node index.js`**，不是 `npm run dev`（`--watch` 是開發用的）
- **環境變數的 Key 和 Value 要分開填**：名字只能有英文、數字、底線
- **`VITE_API_URL` 最後不要加 `/`**，而且要在部署**之前**設定
- **commit 沒成功卻以為推上去了**：每個指令跑完要看訊息，`git log` 確認

## 時間估計

大約 **2–3 週**，以每天 2–3 小時計算。卡關是正常的，後端新手最常卡在 CORS、`req.body` 是 `undefined`、還有忘記重啟 server。

## 卡關時怎麼問

- 觀念不懂 → 問 Claude，請它用例子解釋
- 卡關 → 把程式碼和錯誤訊息貼給 Claude，請它給提示，不要直接給答案
- 每個階段做完 → 拿去給 Claude review，請它像面試官那樣問問題

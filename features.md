# WSA 課程平台 – Behavior / Scenario 規格（BDD / SDD）

> 說明：  
> 本文件是這個專案的「行為規格單一真相來源（SSOT）」，  
> 所有功能開發、測試與 API 設計，都應盡量對齊以下 Scenario。

---

## Feature: 課程試看（Trial Viewing）

### Scenario: 未登入使用者可以試看標記為試看的單元

Given 我尚未登入平台  
And 平台上存在一門「軟體設計」課程，且其中有單元被標記為「試看」  
When 我在課程列表頁打開「軟體設計」課程的詳情頁  
And 我在課程詳情頁點擊一個「試看」單元  
Then 我應該可以直接進入上課頁並播放該試看影片  
And 系統不會要求我先登入或購買  
And 影片播放期間不會記錄我的學習進度與 XP（因為尚未登入）

---

### Scenario: 已登入但未購課的使用者可以試看，其他單元被鎖定

Given 我已使用 email + 密碼登入平台  
And 我尚未購買「軟體設計」課程  
And 該課程有部分單元被標記為「試看」，其他為一般單元  
When 我打開「軟體設計」課程詳情頁  
Then 我應該可以看到哪些單元是「試看」  
And 我可以點擊「試看」單元並播放影片  
And 當我嘗試點擊非試看單元時  
Then 系統應該顯示提示，要求我先購買課程才能觀看

---

## Feature: 購課與授權（假金流）

### Scenario: 已登入但未購課的學員完成假金流購買並取得課程授權

Given 我已登入平台  
And 我尚未購買「軟體設計」課程  
When 我在課程詳情頁點擊「購買課程」按鈕  
And 系統導向假付款頁面，顯示課程名稱與價格  
And 我在假付款頁面點擊「付款成功」按鈕  
Then 系統應該建立一筆訂單，狀態為「已付款」  
And 系統應該在 user_courses 中新增我對「軟體設計」課程的授權  
And 系統應該導回課程詳情頁或上課入口  
And 我在課程詳情頁應該看到「進入課程」的按鈕，而不是「購買課程」

---

### Scenario: 已購課的學員再次進入課程，不會再看到購買流程

Given 我已登入平台  
And 我已購買「軟體設計」課程並擁有授權  
When 我再次打開該課程的詳情頁  
Then 我應該直接看到「進入課程」按鈕  
And 不會再看到「購買課程」或假付款流程

---

## Feature: 影片觀看與「已完成」狀態

### Scenario: 學員觀看影片未達 100%，單元不標記完成

Given 我已登入且已購買「軟體設計」課程  
And 我從課程中進入某個影片單元的上課頁  
And 該單元目前的觀看進度為 0%  
When 我開始播放影片，觀看到影片長度的 40%  
And 前端每 10 秒呼叫一次進度 API 更新進度  
Then 後端應該更新這個單元的觀看秒數與進度百分比  
And lesson_progress 應該顯示 last_progress_percent 約為 40%  
And is_completed 應該仍然是 false  
And 單元旁邊的交付圈圈應該是不可點擊或維持「未完成」狀態  
And 我的 XP 與等級不應有任何變化

---

### Scenario: 學員將影片看到 100%，單元標記為「已完成」但尚未獲得 XP

Given 我已登入且已購買該課程  
And 我正在觀看一個影片單元，當前進度為 90%  
When 我繼續播放影片直到進度達到 100%  
And 前端持續每 10 秒回報觀看進度  
Then 後端應該將 lesson_progress.is_completed 設為 true  
And 設定 completed_at 為第一次達到 100% 的時間  
And 此時 lesson_progress.is_submitted 應該仍為 false  
And 單元旁邊的交付圈圈應該變成可點擊狀態  
And 我的 XP 與等級仍不應有任何變化（尚未交付）

---

## Feature: 交付單元與 XP / Level 計算

### Scenario: 學員交付已完成的單元，獲得對應 XP 並可能升級

Given 我已登入且已購買該課程  
And 某個影片單元的進度已達 100%，is_completed = true  
And 此單元尚未交付，is_submitted = false  
And 該單元的 exp_reward 為 100 XP  
And 我目前的 XP 為 0，等級為 1  
When 我在課程側邊列表中點擊該單元旁的交付圈圈  
Then 後端應該檢查此單元已完成且尚未交付  
And 將 lesson_progress.is_submitted 設為 true，並填入 submitted_at  
And 將 100 XP 加到我的總 XP 上  
And 依照 level_rules 重新計算我的等級（例如從 1 升到 2）  
And 前端應該更新交付圈圈為「已交付」狀態  
And 在介面上即時顯示我新的 XP 與等級

---

### Scenario: 學員未看完影片就嘗試交付單元，系統阻擋

Given 我已登入且已購買該課程  
And 某單元目前的進度為 60%，is_completed = false  
And is_submitted = false  
When 我嘗試點擊該單元旁邊的交付圈圈  
Then 後端應回傳錯誤或特定訊息，表示「尚未看完影片，不能交付」  
And 前端應顯示提示，不應改變 XP、等級與單元狀態

---

### Scenario: 學員重複點擊已交付單元，不會重複獲得 XP

Given 我已登入且已購買該課程  
And 某單元已完成且已交付，is_completed = true 且 is_submitted = true  
And 我目前的 XP 為 100  
When 我再次點擊該單元旁的交付圈圈  
Then 後端不應再次增加 XP  
And lesson_progress.is_submitted 應維持 true  
And 我的 XP 應維持 100，不會因為重複交付而增加  
And 前端可以顯示「已交付」或「已獲得 XP」的狀態，不進一步改變數值

---

## Feature: 測試課程銷售量

### Scenario: 管理者想知道某門課在一段時間內賣了多少份

Given 系統會在 orders 表中記錄每筆訂單的 user_id、course_id、status 與 paid_at  
And 某門課程「軟體設計」在 2025-01-01 到 2025-01-31 之間有多筆已付款訂單  
When 我查詢「軟體設計」課程在 2025-01-01 到 2025-01-31 的銷售統計  
Then 系統應該能回傳這段期間內「狀態為已付款」的訂單數量  
And 這個數量可以用來評估該課程在演講推課期間的銷售表現

---

### Scenario: 可以查詢所有課程在某段時間的整體銷售概況（可選）

Given 系統持續記錄所有課程的訂單與付款時間  
When 我查詢 2025-01-01 到 2025-01-31 的整體銷售概況  
Then 系統應該能回傳每門課程在此期間的已付款訂單數  
And 我可以用這個結果比較不同課程的銷售表現

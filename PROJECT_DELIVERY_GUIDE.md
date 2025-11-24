# 專案交付指南

本文件說明如何準備專案給審查者，確保他們能順利運行和測試。

---

## 📦 影片檔案處理方案

### ✅ 推薦方案：使用專案內測試影片資料夾

**位置**: `backend/src/main/resources/static/demo-videos/`

**步驟**:
1. 將測試影片（.mp4）放入此資料夾
2. 這些影片會被 Git 追蹤並包含在專案中
3. 審查者解壓後可直接使用

**注意**: 每個影片建議 < 50MB

---

## 🗄️ 資料庫設置建議

### 交付時建議改回 `create` 模式

```properties
# application.properties
spring.jpa.hibernate.ddl-auto=create
```

這樣審查者啟動時會得到乾淨的初始狀態（4門課程由 DataSeeder 自動建立）

---

## 📋 交付檢查清單

打包前確認：

- [ ] 測試影片放在 `demo-videos/` 或使用公開 URL
- [ ] `application.properties` 設為 `create`
- [ ] `README.md` 包含啟動說明
- [ ] 移除 `backend/uploads/` 中的個人上傳檔案
- [ ] E2E 測試能通過

---

## 🚀 審查者啟動流程

```bash
# 1. 設置資料庫
createdb wsa_db

# 2. 啟動 Backend
cd backend
mvn spring-boot:run

# 3. 啟動 Frontend
cd frontend
npm install
npm run dev
```

打包方式：`git archive --format=zip --output=water-ball-academy.zip HEAD`

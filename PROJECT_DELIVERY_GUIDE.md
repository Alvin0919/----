# 專案交付指南

本文件說明如何準備專案給審查者，確保他們能順利運行和測試。

## 🚀 一鍵啟動 (One-Click Start)

### 步驟 1: 確認 Docker Desktop 已啟動

---

## 📋 系統需求

- **Docker Desktop** (必須安裝並啟動)
- **至少 4GB 可用記憶體**

---

## 🧪 測試帳號

系統會自動建立測試帳號：

- **Email**: `student@example.com`
- **Password**: `password`

已預先購買所有課程，可直接測試學習功能。

---

## 🔧 故障排除

### 問題：PostgreSQL 密碼錯誤

**錯誤訊息**：`Database is uninitialized and superuser password is not specified`

**原因**：可能有舊的 Docker volume 殘留

**解決方法**：
```bash
# 停止並清除所有舊資料
docker-compose down -v

# 重新啟動
docker-compose up --build -d
```

### 問題：端口被佔用

**錯誤訊息**：`port is already allocated`

**解決方法**：確保以下端口未被佔用：
- 3000 (前端)
- 8080 (後端)
- 5432 (資料庫)

### 問題：容器啟動失敗

**檢查日誌**：
```bash
docker-compose logs backend
docker-compose logs frontend
docker-compose logs postgres
```

---

## 🗄️ 資料庫設置

資料庫使用以下配置（已在 `docker-compose.yml` 中設定）：
- **使用者**: `wsa_user`
- **密碼**: `wsa_password`
- **資料庫**: `wsa_db`

每次重啟後端會自動建立測試資料（4 門課程 + 預設使用者）。

---

## 🛑 停止專案

```bash
docker-compose down
```

如需完全清除所有資料：
```bash
docker-compose down -v
```

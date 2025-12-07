# Waterball Software Academy - 水球軟體學院

- 📧 **Email**: `student@example.com`
- 🔑 **Password**: `password`

---

## 🔧 遇到問題？

### 資料庫密碼錯誤

如果看到 `Database is uninitialized and superuser password is not specified`：

```bash
docker-compose down -v
docker-compose up --build -d
```

### 端口被佔用

確保以下端口未被佔用：3000, 8080, 5432

---

更多資訊請參閱 [PROJECT_DELIVERY_GUIDE.md](./PROJECT_DELIVERY_GUIDE.md)

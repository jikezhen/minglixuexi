# Prisma Schema 完成指南

## ✅ 已創建的文件

1. **prisma/schema.prisma** - 完整的資料庫結構定義
2. **prisma/seed.ts** - 種子數據文件（測試數據）

## 📋 Schema 包含的模型

### 核心模型
- **User** - 用戶系統（支援角色、語言偏好、軟刪除）
- **Profile** - 個人資料（八字、生肖、星座等）
- **Order** - 訂單系統（支援多種產品類型、支付狀態）
- **CalculationRecord** - 算命記錄（支援多種算命類型）
- **Ticket** - 工單系統（完整客服流程）

### 預留模型
- **SystemConfig** - 系統設定管理
- **ApiUsageLog** - AI調用追蹤與成本統計

## 🚀 接下來的步驟

### 1. 安裝依賴

```bash
npm install prisma @prisma/client --save-dev
npm install bcrypt @types/bcrypt --save
npm install -D ts-node @types/node
```

### 2. 配置 .env 文件

在專案根目錄創建 `.env` 文件：

```env
# MySQL 資料庫連線
DATABASE_URL="mysql://用戶名:密碼@localhost:3306/命理學習_db"

# 或者使用其他 MySQL 託管服務
# DATABASE_URL="mysql://用戶名:密碼@主機:埠/資料庫名"
```

### 3. 生成 Prisma Client

```bash
npx prisma generate
```

### 4. 執行資料庫遷移

**首次創建資料庫：**
```bash
npx prisma migrate dev --name init
```

**後續更新 schema 後：**
```bash
npx prisma migrate dev --name 描述變更內容
```

### 5. 執行種子數據（可選）

在 `package.json` 中添加：
```json
{
  "prisma": {
    "seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts"
  }
}
```

然後執行：
```bash
npx prisma db seed
```

### 6. 開發環境常用指令

```bash
# 查看資料庫（可視化工具）
npx prisma studio

# 重置資料庫（⚠️ 會刪除所有數據）
npx prisma migrate reset

# 格式化 schema 文件
npx prisma format

# 驗證 schema 語法
npx prisma validate
```

## 🎯 Schema 特色功能

### 1. 軟刪除支持
所有主要模型都有 `deletedAt` 字段，查詢時需過濾：
```typescript
const users = await prisma.user.findMany({
  where: { deletedAt: null }
})
```

### 2. 完整索引策略
- Email 唯一索引
- UserId 外鍵索引
- 常用查詢欄位複合索引
- 時間範圍查詢索引

### 3. 付款流程支持
- 多幣別支持（TWD/USD）
- 多種支付方式（信用卡、LINE Pay等）
- 完整訂單狀態機

### 4. AI調用追蹤
- Token使用量統計
- 成本計算
- 處理時間記錄

### 5. 彈性的JSON欄位
- 八字數據（baziData）
- 產品詳情（productDetails）
- 算命結果（result）

## 📊 測試帳號資訊

執行 seed 後可使用以下帳號測試：

| 角色 | Email | 密碼 |
|------|-------|------|
| 管理員 | admin@minglixuexi.com | admin123456 |
| 測試用戶1 | test@example.com | user123456 |
| 測試用戶2 | chen@test.com | user123456 |

## 🛠️ 生產環境建議

### 1. 使用 Prisma Migrate（生產環境）
```bash
npx prisma migrate deploy
```

### 2. 備份策略
```bash
# 導出資料庫
mysqldump -u 用戶名 -p 資料庫名 > backup.sql

# 匯入資料庫
mysql -u 用戶名 -p 資料庫名 < backup.sql
```

### 3. 監控建議
- 使用 ApiUsageLog 追蹤 AI 成本
- 定期檢查 Ticket 未解決數量
- 監控 Order 付款成功率

## 📝 後續開發建議

### 認證系統
- 集成 JWT 或 NextAuth.js
- 實作密碼重置功能
- 添加 Email 驗證

### 支付整合
- 整合綠界科技（ECPay）
- 整合 LINE Pay
- 實作 webhook 處理

### AI 服務
- 集成 OpenAI API
- 實作請求佇列
- 添加速率限制

如有任何問題，請參考 [Prisma 官方文件](https://www.prisma.io/docs)。

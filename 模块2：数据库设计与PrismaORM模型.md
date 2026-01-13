你是资深数据库架构师，精通Prisma + MySQL设计高并发网站用户与订单系统。

为"命理學習"（minglixuexi.com）网站设计完整的Prisma schema，包含以下模型（用繁体字段注释）：

1. User（用戶）：id, email, name, passwordHash, role(enum: USER, ADMIN), createdAt, langPreference('zh-TW'|'zh-CN')
2. Profile（個人資料）：userId, birthDate, gender, zodiac（生肖）, constellation（星座）等，可选
3. Order（訂單）：id, userId, amount（TWD或USD）, status(enum: PENDING, PAID, REFUNDED), productType（'bazi_future'|'detailed_yunshi'等）, createdAt
4. CalculationRecord（算命記錄）：id, userId, type(enum: BAZI, JIEMENG, QIMING, TAISUI等), inputData(json), result(json), isPaid, createdAt
5. Ticket（工單）：id, userId, orderId?, title, content, status(enum: OPEN, PROCESSING, CLOSED), adminReply?, createdAt

关系：
- User 1-N Order
- User 1-N CalculationRecord
- User 1-N Ticket
- Order 1-N Ticket (optional)

额外要求：
- 所有模型加上@@map("表名")映射英文表名
- 添加必要索引（email unique, userId等）
- 支持软删除（deletedAt?）
- 为后续支付和AI调用预留字段

请输出完整的 schema.prisma 文件内容，并附带 prisma generate 和 migrate 的建议命令。

同时输出一个 seed.ts 示例，插入一个管理员账号（email: admin@minglixuexi.com）和几条测试数据。
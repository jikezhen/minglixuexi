# Cloudflare Pages 部署指南

本指南说明如何将 minglixuexi.com 部署到 Cloudflare Pages，使用 Cloudflare D1 (SQLite) 作为数据库。

## 前置条件

- ✅ Wrangler CLI 已安装（v4.58.0）
- ✅ Prisma schema 已修改为 SQLite
- ✅ @prisma/adapter-d1 已安装
- ✅ Prisma Client 已生成

## 部署步骤

### 1. 设置 Cloudflare API 令牌

确保您的 API 令牌有以下权限：
- Account: Cloudflare D1:Edit
- Account: Cloudflare Pages:Edit
- Zone: Zone:Read（如果需要自定义域名）

设置环境变量：
```bash
export CLOUDFLARE_API_TOKEN=your_api_token_here
```

或者使用 `wrangler login` 进行交互式登录。

### 2. 创建 D1 数据库

```bash
# 创建远程 D1 数据库
wrangler d1 create minglixuexi-db

# 创建本地 D1 数据库（用于开发）
wrangler d1 create minglixuexi-db --local
```

**重要**：创建数据库后，会返回一个 `database_id`。请将其填入 `wrangler.toml` 文件中的 `database_id` 字段。

### 3. 更新 wrangler.toml

编辑 `wrangler.toml`，填入实际的 `database_id`：

```toml
[[d1_databases]]
binding = "DB"
database_name = "minglixuexi-db"
database_id = "your-database-id-here"  # 填入实际的数据库 ID
```

### 4. 运行数据库迁移

#### 本地开发环境

```bash
# 设置本地数据库 URL
export DATABASE_URL="file:./dev.db"

# 应用迁移
npx prisma migrate dev

# 运行种子数据（如果需要）
npm run db:seed
```

#### 生产环境（Cloudflare D1）

```bash
# 应用迁移到远程 D1
npm run cf:db:migrate

# 或者手动运行
wrangler d1 migrations apply minglixuexi-db --remote
```

### 5. 配置环境变量

在 Cloudflare Pages Dashboard 中设置以下环境变量：

**必需的环境变量**：
- `NEXTAUTH_SECRET` - NextAuth 密钥（生成随机字符串）
- `NEXTAUTH_URL` - NextAuth URL（例如：https://minglixuexi-com.pages.dev）
- `ANTHROPIC_API_KEY` - Anthropic Claude API 密钥
- `ZHIPU_API_KEY` - 智谱 GLM-4 API 密钥
- `STRIPE_SECRET_KEY` - Stripe 密钥
- `STRIPE_WEBHOOK_SECRET` - Stripe Webhook 密钥
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Stripe 公开密钥
- `NEXT_PUBLIC_SITE_URL` - 站点 URL

**可选的环境变量**：
- `GOOGLE_CLIENT_ID` - Google OAuth（如果使用）
- `GOOGLE_CLIENT_SECRET` - Google OAuth（如果使用）
- `FACEBOOK_CLIENT_ID` - Facebook OAuth（如果使用）
- `FACEBOOK_CLIENT_SECRET` - Facebook OAuth（如果使用）
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` - Google Search Console 验证码
- `NEXT_PUBLIC_BAIDU_SITE_VERIFICATION` - 百度验证码
- `NEXT_PUBLIC_BING_SITE_VERIFICATION` - Bing 验证码
- `NEXT_PUBLIC_GA_ID` - Google Analytics ID

**注意**：D1 数据库通过 `wrangler.toml` 中的绑定自动配置，不需要 `DATABASE_URL`。

### 6. 构建和部署

#### 方法 1：使用 Wrangler CLI

```bash
# 构建项目
npm run build

# 部署到 Cloudflare Pages
npm run cf:deploy

# 或者手动运行
wrangler pages deploy .next --project-name=minglixuexi-com
```

#### 方法 2：通过 Cloudflare Dashboard

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 进入 **Pages** 部分
3. 点击 **Create a project**
4. 选择 **Upload assets** 或连接 Git 仓库
5. 配置构建设置：
   - **Build command**: `npm run build`
   - **Build output directory**: `.next`
   - **Root directory**: `/`（项目根目录）
6. 添加环境变量（见步骤 5）
7. 点击 **Save and Deploy**

### 7. 配置自定义域名

1. 在 Cloudflare Pages 项目设置中，进入 **Custom domains**
2. 添加您的域名：`minglixuexi.com`
3. Cloudflare 会自动配置 DNS 和 SSL 证书

### 8. 更新 Stripe Webhook URL

部署后，更新 Stripe Webhook URL 为：
```
https://minglixuexi-com.pages.dev/api/payment/webhook
```
或您的自定义域名：
```
https://minglixuexi.com/api/payment/webhook
```

## 本地开发

### 使用本地 SQLite 数据库

```bash
# 设置数据库 URL
export DATABASE_URL="file:./dev.db"

# 运行迁移
npx prisma migrate dev

# 启动开发服务器
npm run dev
```

### 使用本地 D1 数据库

```bash
# 创建本地 D1 数据库（如果还没有）
wrangler d1 create minglixuexi-db --local

# 应用迁移到本地 D1
npm run cf:db:migrate:local

# 运行种子数据
npm run cf:db:seed:local
```

## 数据类型转换说明

由于 SQLite 的限制，以下类型已转换：

| 原类型（MySQL） | 新类型（SQLite） | 说明 |
|----------------|----------------|------|
| `Decimal` | `Float` | SQLite 不支持 Decimal，使用 Float 存储金额 |
| `Json` | `String` | JSON 数据存储为字符串，使用时需要 `JSON.parse()` |
| `Enum` | `String` | 枚举值存储为字符串，需要在代码中验证 |

### 代码中的使用示例

**JSON 字段**：
```typescript
// 存储
await prisma.calculationRecord.create({
  data: {
    inputData: JSON.stringify({ birthDate: '1990-01-01' }),
    result: JSON.stringify({ interpretation: '...' }),
  },
});

// 读取
const record = await prisma.calculationRecord.findUnique({ where: { id } });
const inputData = JSON.parse(record.inputData);
const result = record.result ? JSON.parse(record.result) : null;
```

**Enum 字段**：
```typescript
// 存储
await prisma.user.create({
  data: {
    role: 'ADMIN', // 使用字符串而不是枚举
  },
});

// 验证
const validRoles = ['USER', 'ADMIN'];
if (!validRoles.includes(user.role)) {
  throw new Error('Invalid role');
}
```

## 故障排除

### 问题：API 令牌验证失败

**解决方案**：
1. 确认 API 令牌有正确的权限
2. 使用 `wrangler login` 进行交互式登录
3. 检查令牌是否过期

### 问题：D1 数据库连接失败

**解决方案**：
1. 确认 `wrangler.toml` 中的 `database_id` 正确
2. 确认数据库绑定名称与代码中使用的名称一致
3. 检查环境变量是否正确设置

### 问题：Prisma Client 生成失败

**解决方案**：
1. 确认 `prisma/schema.prisma` 中没有使用 SQLite 不支持的类型
2. 运行 `npx prisma generate` 重新生成
3. 检查是否有语法错误

### 问题：迁移失败

**解决方案**：
1. 确认 `DATABASE_URL` 环境变量已设置
2. 对于本地开发，使用 `file:./dev.db`
3. 对于 D1，确保数据库已创建且 `database_id` 正确

## 验证清单

- [ ] D1 数据库已创建（本地和远程）
- [ ] `wrangler.toml` 中的 `database_id` 已填入
- [ ] 数据库迁移已运行
- [ ] 所有环境变量已在 Cloudflare Dashboard 中设置
- [ ] 应用已成功部署到 Cloudflare Pages
- [ ] 自定义域名已配置
- [ ] Stripe Webhook URL 已更新
- [ ] 所有功能测试通过

## 有用的命令

```bash
# 查看 D1 数据库列表
wrangler d1 list

# 查看数据库信息
wrangler d1 info minglixuexi-db

# 执行 SQL 查询（本地）
wrangler d1 execute minglixuexi-db --local --command="SELECT * FROM users LIMIT 10"

# 执行 SQL 查询（远程）
wrangler d1 execute minglixuexi-db --remote --command="SELECT * FROM users LIMIT 10"

# 查看 Pages 项目列表
wrangler pages project list

# 查看部署历史
wrangler pages deployment list --project-name=minglixuexi-com
```

## 参考资源

- [Cloudflare D1 文档](https://developers.cloudflare.com/d1/)
- [Cloudflare Pages 文档](https://developers.cloudflare.com/pages/)
- [Prisma D1 Adapter 文档](https://www.prisma.io/docs/orm/overview/databases/cloudflare-d1)
- [Wrangler CLI 文档](https://developers.cloudflare.com/workers/wrangler/)


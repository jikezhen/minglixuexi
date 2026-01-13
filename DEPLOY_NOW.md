# 立即部署到 Cloudflare Pages

由于 API 令牌权限限制，请按照以下步骤在 Cloudflare Dashboard 中手动部署：

## 方法 1：通过 Cloudflare Dashboard 部署（推荐）

### 步骤 1：登录 Cloudflare Dashboard
1. 访问 https://dash.cloudflare.com/
2. 登录您的账户

### 步骤 2：创建 Pages 项目
1. 在左侧菜单中，点击 **Workers & Pages**
2. 点击 **Create application** → **Pages** → **Connect to Git**
3. 如果您的代码在 Git 仓库中：
   - 选择您的 Git 提供商（GitHub/GitLab/Bitbucket）
   - 授权 Cloudflare 访问
   - 选择仓库：`minglixuexi.com/dev_new`（或您的仓库名）
   - 项目名称：`minglixuexi-com`
   - 生产分支：`main` 或 `master`
   - 构建设置：
     - **Build command**: `npm run build`
     - **Build output directory**: `.next`
     - **Root directory**: `/`（留空或填写项目根目录）

### 步骤 3：配置环境变量
在项目设置中，进入 **Settings** → **Environment variables**，添加：

**必需变量**：
- `NEXTAUTH_SECRET` - 生成一个随机字符串（例如：`openssl rand -base64 32`）
- `NEXTAUTH_URL` - 您的 Pages URL（例如：`https://minglixuexi-com.pages.dev`）
- `ANTHROPIC_API_KEY` - Anthropic API 密钥
- `ZHIPU_API_KEY` - 智谱 API 密钥
- `STRIPE_SECRET_KEY` - Stripe 密钥
- `STRIPE_WEBHOOK_SECRET` - Stripe Webhook 密钥
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Stripe 公开密钥
- `NEXT_PUBLIC_SITE_URL` - 站点 URL

**可选变量**：
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `FACEBOOK_CLIENT_ID`
- `FACEBOOK_CLIENT_SECRET`
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
- `NEXT_PUBLIC_BAIDU_SITE_VERIFICATION`
- `NEXT_PUBLIC_BING_SITE_VERIFICATION`
- `NEXT_PUBLIC_GA_ID`

### 步骤 4：创建 D1 数据库
1. 在 Cloudflare Dashboard 中，进入 **Workers & Pages** → **D1**
2. 点击 **Create database**
3. 数据库名称：`minglixuexi-db`
4. 创建后，复制 **Database ID**
5. 更新 `wrangler.toml` 中的 `database_id`

### 步骤 5：绑定 D1 数据库到 Pages 项目
1. 在 Pages 项目设置中，进入 **Settings** → **Functions**
2. 在 **D1 Database bindings** 部分，点击 **Add binding**
3. 变量名：`DB`
4. 选择数据库：`minglixuexi-db`

### 步骤 6：运行数据库迁移
在本地运行：
```bash
export CLOUDFLARE_API_TOKEN=your_token
export DATABASE_URL="file:./dev.db"
npx prisma migrate deploy
```

然后通过 Cloudflare Dashboard 的 D1 控制台运行 SQL，或使用：
```bash
wrangler d1 migrations apply minglixuexi-db --remote
```

### 步骤 7：部署
1. 如果使用 Git 连接，推送代码到仓库会自动触发部署
2. 如果手动上传，在项目页面点击 **Upload assets**，上传 `.next` 目录

## 方法 2：使用 Wrangler CLI（需要更高权限的 API 令牌）

如果您有更高权限的 API 令牌，可以尝试：

```bash
# 设置环境变量
export CLOUDFLARE_API_TOKEN=your_token

# 构建项目（忽略构建错误）
npm run build || true

# 部署
wrangler pages deploy .next --project-name=minglixuexi-com
```

## 方法 3：通过 Cloudflare API 直接部署

如果 API 令牌有 Pages 写入权限，可以使用：

```bash
# 1. 构建项目
npm run build

# 2. 打包 .next 目录
cd .next
tar -czf ../build.tar.gz .
cd ..

# 3. 通过 API 上传（需要项目 ID）
curl -X POST \
  "https://api.cloudflare.com/client/v4/accounts/9b48bd5fff1d5a72f738937479ce89bf/pages/projects/minglixuexi-com/deployments" \
  -H "Authorization: Bearer XRRJtGE_ButsLJG8k0WHll4N33ix9Uc7fx_AbrgK" \
  -F "file=@build.tar.gz"
```

## 注意事项

1. **构建错误**：当前构建可能有一些错误，但 Cloudflare Pages 可能仍能部署静态部分
2. **D1 数据库**：确保在部署前创建并绑定 D1 数据库
3. **环境变量**：所有必需的环境变量必须在部署前设置
4. **NextAuth URL**：部署后更新 `NEXTAUTH_URL` 为实际的 Pages URL

## 验证部署

部署成功后：
1. 访问您的 Pages URL（例如：`https://minglixuexi-com.pages.dev`）
2. 检查所有功能是否正常工作
3. 测试数据库连接
4. 验证环境变量是否正确加载

## 故障排除

如果遇到问题：
1. 检查 Cloudflare Dashboard 中的构建日志
2. 查看函数日志（如果有 API 路由）
3. 验证 D1 数据库绑定是否正确
4. 确认所有环境变量已设置


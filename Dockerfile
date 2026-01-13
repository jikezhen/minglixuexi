# ============================================
# 命理學習 Dockerfile（哥飛推薦 Rocket.net 配置）
# 多階段構建，生產優化
# ============================================

# ============================================
# Stage 1: Dependencies（依賴安裝）
# ============================================
FROM node:18-alpine AS deps
WORKDIR /app

# 安裝必要的系統依賴（Prisma 需要）
RUN apk add --no-cache libc6-compat openssl

# 複製 package 文件
COPY package.json package-lock.json* ./

# 安裝依賴（使用 npm ci 以確保可重現構建）
RUN npm ci --only=production && \
    npm cache clean --force

# ============================================
# Stage 2: Builder（構建階段）
# ============================================
FROM node:18-alpine AS builder
WORKDIR /app

# 複製依賴（從 deps 階段）
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# 設置環境變量
ENV NEXT_TELEMETRY_DISABLED 1
ENV NODE_ENV production

# 生成 Prisma Client
RUN npx prisma generate

# 構建 Next.js 應用（輸出模式為 standalone）
RUN npm run build

# ============================================
# Stage 3: Runner（生產運行）
# ============================================
FROM node:18-alpine AS runner
WORKDIR /app

# 設置環境變量
ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1
ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# 創建非 root 用戶（安全最佳實踐）
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# 安裝必要的系統依賴
RUN apk add --no-cache openssl

# 複製必要的文件
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json

# 複製 Prisma 文件
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/prisma ./prisma

# 複製 Next.js standalone 輸出
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# 設置正確的權限
RUN chown -R nextjs:nodejs /app

# 切換到非 root 用戶
USER nextjs

# 暴露端口（Rocket.net 使用 3000）
EXPOSE 3000

# 健康檢查（哥飛推薦）
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/api/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# 啟動應用
CMD ["node", "server.js"]

# ============================================
# 構建說明
# ============================================
# 本地構建：
#   docker build -t minglixuexi:latest .
#
# 運行容器：
#   docker run -p 3000:3000 \
#     -e DATABASE_URL="mysql://..." \
#     -e NEXTAUTH_SECRET="..." \
#     -e ANTHROPIC_API_KEY="..." \
#     minglixuexi:latest
#
# Rocket.net 部署：
#   1. 連接 GitHub 倉庫
#   2. 選擇 Dockerfile
#   3. 設置環境變量
#   4. 部署！

# 命理學習 (Mingli Learning)

專業的命理風水綜合網站，提供八字算命、星座運勢、風水布局、AI解夢起名等服務。

## 專案特色

### 哥飛SEO最佳實踐
- ✅ **靜態生成優先**：所有內容頁、工具頁、分類頁全部使用靜態生成（generateStaticParams + ISR）
- ✅ **LCP < 1.5s**：優化核心網頁指標，確保極快載入速度
- ✅ **Title優化**：55-60字符，關鍵詞前置
- ✅ **Meta Description優化**：140-155字符，含2次關鍵詞+1個CTA
- ✅ **URL結構優化**：全小寫+中劃線，含主關鍵詞，最多4層目錄
- ✅ **結構化數據**：自動生成JSON-LD（WebSite + Organization + Article + FAQ + HowTo + BreadcrumbList）
- ✅ **內部鏈接優化**：每頁至少8個錨文本鏈接
- ✅ **OG優化**：所有頁面自動生成og:image、Open Graph標籤
- ✅ **Canonical鏈接**：規範URL，避免重複內容
- ✅ **手機優先**：響應式設計，台灣香港用戶80%手機訪問，CLS ≤ 0.1

### 技術棧
- **框架**：Next.js 15 (App Router)
- **語言**：TypeScript
- **樣式**：Tailwind CSS v3.4+
- **字體**：Noto Sans TC/SC + Inter
- **SEO**：完整結構化數據 + Open Graph + Twitter Card

## 專案結構

```
dev_new/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # 全局布局（含字體預加載、結構化數據）
│   ├── page.tsx             # 首頁（靜態生成，符合哥飛SEO標準）
│   ├── globals.css          # 全局樣式
│   ├── sitemap.ts           # 動態生成sitemap.xml
│   └── robots.ts            # 動態robots.txt
├── components/              # React組件
│   ├── SeoHead.tsx         # 通用SEO組件（哥飛式優化）
│   ├── Navigation.tsx      # 導航欄
│   ├── Footer.tsx          # 頁尾
│   └── LanguageSwitcher.tsx # 繁簡/英文切換
├── lib/                    # 工具函數
│   ├── utils.ts           # 通用工具函數
│   └── constants.ts       # 常量配置
├── public/                 # 靜態資源
│   ├── manifest.json      # PWA配置
│   ├── robots.txt         # 靜態robots.txt
│   └── opensearch.xml     # 站點搜索配置
├── middleware.ts          # 處理lang參數和重定向，安全頭
├── next.config.mjs        # Next.js配置（圖片優化、壓縮、緩存）
├── tailwind.config.ts     # Tailwind配置（繁體字體、主題色）
└── package.json           # 依賴配置

```

## 快速開始

### 安裝依賴
```bash
npm install
```

### 開發模式
```bash
npm run dev
```

訪問 [http://localhost:3000](http://localhost:3000)

### 構建生產版本
```bash
npm run build
```

### 啟動生產服務器
```bash
npm start
```

## SEO優化要點

### 1. Title優化
- 長度：55-60字符
- 關鍵詞位置：前6個字必須出現主關鍵詞
- 格式：`主關鍵詞 - 輔助說明 | 網站名稱`

### 2. Meta Description優化
- 長度：140-155字符
- 關鍵詞：出現2次主關鍵詞
- CTA：結尾包含行動呼籲（"立即算命"、"查看詳情"等）

### 3. URL結構優化
- 全小寫
- 使用中劃線分隔
- 包含主關鍵詞
- 最多4層目錄
- 範例：`/bazi/calculator`、`/horoscope/daily`

### 4. 內部鏈接優化
- 每頁至少8個錨文本鏈接
- 錨文本包含目標頁面關鍵詞
- 連接到相關內容頁、工具頁

### 5. 結構化數據
- WebSite
- Organization
- Article
- FAQPage
- HowTo
- BreadcrumbList

### 6. Open Graph優化
- og:title（與Title一致）
- og:description（與Meta Description一致）
- og:image（1200x630px）
- og:url（規範URL）
- og:type（website/article）

### 7. 手機優先
- 響應式設計
- CLS ≤ 0.1
- LCP < 1.5s
- 觸控目標至少48x48px

## 靜態生成策略

### 靜態頁面（generateStaticParams）
- 首頁
- 所有分類頁
- 工具頁
- 內容頁

### ISR頁面（revalidate）
- 每日運勢頁：revalidate: 86400（24小時）

### SSR頁面
- 用戶中心
- 支付回調

## 語言支持

- **繁體中文（zh-TW）**：默認語言
- **簡體中文（zh-CN）**：通過 ?lang=zh-CN 切換
- **英文（en）**：通過 ?lang=en 切換

語言偏好會保存在localStorage和Cookie中。

## 部署

本項目采用哥飛推薦的 **Vercel + Cloudflare + Rocket.net** 組合，實現極速部署和最佳性能。

---

## 📦 部署方案一：Vercel（哥飛推薦首選）

### 為什麼選擇 Vercel？
- ✅ 自動檢測 Next.js，零配置部署
- ✅ 免費 SSL 證書（Let's Encrypt）
- ✅ 全球 CDN 邊緣節點（香港、台灣、新加坡）
- ✅ 自動 Git 集成（推送即部署）
- ✅ 免費層慷慨：100GB 帶寬/月
- ✅ 內置預覽部署（每個 PR 自動生成預覽 URL）

### 1. 準備工作

#### 1.1 推送代碼到 GitHub
```bash
git init
git add .
git commit -m "Initial commit: 命理學習項目"
git branch -M main
git remote add origin https://github.com/your-username/minglixuexi.git
git push -u origin main
```

#### 1.2 註冊 Vercel 帳號
訪問 [vercel.com](https://vercel.com)，使用 GitHub 帳號登入。

#### 1.3 準備數據庫（推薦 PlanetScale）
- 註冊 [PlanetScale](https://planetscale.com/)（免費層 5GB）
- 創建新數據庫 `minglixuexi`
- 獲取連接字符串（格式：`mysql://xxxx@xxxx/aws-connect-us-east-1-xxx/minglixuexi`）

---

### 2. Vercel 一鍵部署

#### 2.1 導入項目
1. 在 Vercel Dashboard 點擊 **"Add New"** → **"Project"**
2. 選擇 GitHub 倉庫 `minglixuexi`
3. Vercel 自動檢測 Next.js 框架

#### 2.2 配置環境變量（哥飛提醒：必須全部配置）

在 Vercel 項目設置 → **Environment Variables**，添加以下變量：

```bash
# 數據庫（必填）
DATABASE_URL=mysql://xxxx@xxxx/aws-connect-us-east-1-xxx/minglixuexi

# 站點 URL（哥飛 SEO 鐵律：必須配置）
NEXT_PUBLIC_SITE_URL=https://minglixuexi.com

# NextAuth（必填）
NEXTAUTH_SECRET=使用 openssl rand -base64 32 生成

# AI 服務（必填，核心功能）
ANTHROPIC_API_KEY=sk-ant-xxxxx
ZHIPU_API_KEY=xxxxx

# Stripe 支付（必填，商業化功能）
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx（部署後再填）

# Google OAuth（可選，社交登入）
GOOGLE_CLIENT_ID=xxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxx

# Google Analytics（哥飛推薦：必配置）
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

#### 2.3 部署
點擊 **"Deploy"**，等待 2-3 分鐘即可完成。

---

### 3. 域名配置（哥飛 DNS 優化）

#### 3.1 在 Vercel 添加域名
1. 項目設置 → **Domains** → **Add Domain**
2. 輸入 `minglixuexi.com`
3. Vercel 會顯示 DNS 記錄

#### 3.2 在域名註冊商配置 DNS（哥飛推薦 Cloudflare）
```
類型    名稱    內容
A       @       76.76.21.21（Vercel IPv4）
A       @       76.76.19.19（Vercel IPv6）
CNAME   www     cname.vercel-dns.com
```

#### 3.3 等待 DNS 生效
通常需要 10-30 分鐘，最多 48 小時。

---

### 4. Stripe Webhook 配置（哥飛提醒：必須配置）

#### 4.1 獲取 Vercel Webhook URL
```bash
# 安裝 Vercel CLI
npm i -g vercel

# 登入
vercel login

# 獲取生產環境 URL
vercel domains inspect
```

#### 4.2 在 Stripe Dashboard 配置 Webhook
1. 開啟 [Stripe Dashboard → Developers → Webhooks](https://dashboard.stripe.com/webhooks)
2. 點擊 **"Add endpoint"**
3. 輸入 URL：`https://minglixuexi.com/api/webhooks/stripe`
4. 選擇事件：
   - `checkout.session.completed`
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
5. 複製 **Signing Secret**（以 `whsec_` 開頭）
6. 回到 Vercel 環境變量，填入 `STRIPE_WEBHOOK_SECRET`

---

### 5. Cloudflare CDN 配置（哥飛推薦）

> 為什麼使用 Cloudflare？
> - 免費 CDN，全球 200+ 節點
> - 免費 DDoS 防護
> - 自動壓縮（Brotli + Gzip）
> - HTTP/3 支援
> - Web Application Firewall (WAF)

#### 5.1 將域名 DNS 指向 Cloudflare
1. 註冊 [Cloudflare](https://dash.cloudflare.com/)
2. 添加站點 `minglixuexi.com`
3. Cloudflare 會自動掃描現有 DNS 記錄
4. 更新域名註冊商的 nameserver 為 Cloudflare 提供的

#### 5.2 配置 DNS 記錄
```
類型    名稱    內容                    Proxy
A       @       76.76.21.21             已代理（橙色雲）
CNAME   www     minglixuexi.vercel.app   已代理（橙色雲）
```

#### 5.3 開啟性能優化（哥飛推薦設置）
在 **Speed → Optimization**：
- ✅ **Auto Minify**：開啟（JavaScript, CSS, HTML）
- ✅ **Brotli**：開啟
- ✅ **Early Hints**：開啟
- ✅ **HTTP/2**：開啟
- ✅ **HTTP/3 (QUIC)**：開啟
- ✅ **0-RTT Connection Resumption**：開啟

#### 5.4 配置緩存規則（哥飛 SEO 核心）
在 **Rules → Page Rules**，添加：
```
規則1：靜態資源永久緩存
URL: *minglixuexi.com/_next/static/*
設置：
  - Cache Level: Cache Everything
  - Edge Cache TTL: 1 year

規則2：圖片資源緩存 30 天
URL: *minglixuexi.com/images/*
設置：
  - Cache Level: Cache Everything
  - Edge Cache TTL: 30 days

規則3：Sitemap 和 Robots 緩存 1 天
URL: *minglixuexi.com/(sitemap|robots)*
設置：
  - Cache Level: Cache Everything
  - Edge Cache TTL: 1 day
```

#### 5.5 開啟 Rocket Loader（可選）
在 **Speed → Optimization**：
- ⚠️ **Rocket Loader**：建議關閉（可能影響 Next.js 客戶端腳本）

---

## 🐳 部署方案二：Rocket.net（哥飛推薦最快主機）

### 為什麼選擇 Rocket.net？
- ✅ **極速 TTFB**：平均 < 80ms（哥飛測試數據）
- ✅ **免費 SSL**：自動續期
- ✅ **自動備份**：每日自動備份
- ✅ **Staging 環境**：一鍵克隆生產環境
- ✅ **WordPress + Docker 支援**

### 1. 準備工作
1. 註冊 [Rocket.net](https://rocket.net/)
2. 選擇 **Docker** 託管方案
3. 連接 GitHub 倉庫

### 2. 配置 Dockerfile
本項目已包含優化的 `Dockerfile`（多階段構建，生產級別）

### 3. 設置環境變量
在 Rocket.net Dashboard → **Environment Variables**，填入與 Vercel 相同的環境變量。

### 4. 部署
點擊 **Deploy**，Rocket.net 自動構建 Docker 鏡像並部署。

### 5. 配置域名
將 `minglixuexi.com` 的 DNS A 記錄指向 Rocket.net 提供的 IP 地址。

---

## 🔍 上線後必做清單（哥飛 SEO 鐵律）

### ✅ 第一優級（必須立即完成）

#### 1. Google Search Console 驗證與提交 Sitemap
1. 訪問 [Google Search Console](https://search.google.com/search-console)
2. 添加資源 `minglixuexi.com`
3. 選擇 **HTML 前綴驗證**：
   - 下載驗證文件
   - 放置到 `public/googleverification.html`
   - 重新部署
4. 驗證成功後，提交 Sitemap：
   ```
   https://minglixuexi.com/sitemap.xml
   ```

#### 2. 提交多語言 Sitemap（哥飛推薦）
```
https://minglixuexi.com/zh-TW/sitemap.xml
https://minglixuexi.com/zh-CN/sitemap.xml
https://minglixuexi.com/en/sitemap.xml
```

#### 3. Bing Webmaster Tools 驗證
1. 訪問 [Bing Webmaster Tools](https://www.bing.com/webmasters)
2. 添加站點 `minglixuexi.com`
3. 使用 Meta 標籤驗證：
   ```html
   <meta name="msvalidate.01" content="驗證碼" />
   ```
4. 提交 Sitemap（與 Google 相同）

#### 4. 檢查 robots.txt 可訪問性
訪問 `https://minglixuexi.com/robots.txt`，確認內容正確：
```
User-agent: *
Allow: /
Sitemap: https://minglixuexi.com/sitemap.xml
```

#### 5. 驗證 SSL 證書
訪問 [SSL Labs](https://www.ssllabs.com/ssltest/)，測試站點 SSL 配置，目標評級 **A+**。

---

### ✅ 第二優級（首週內完成）

#### 6. 檢查 Core Web Vitals（哥飛 SEO 核心）
使用 [Google PageSpeed Insights](https://pagespeed.web.dev/) 測試：
- **LCP**（最大內容繪製）：≤ 2.5s ✅
- **INP**（交互延遲）：≤ 200ms ✅
- **CLS**（累積佈局偏移）：≤ 0.1 ✅

目標：**全部分數 ≥ 90**

#### 7. 驗證結構化數據
使用 [Google Rich Results Test](https://search.google.com/test/rich-results)：
- 測試首頁
- 測試內容頁
- 確認無錯誤

#### 8. 檢查 Mobile Usability
在 Google Search Console 查看 **Mobile Usability** 報告：
- 文字太小 ❌
- 觸控元素太近 ❌
- 內容寬度超過屏幕 ❌

目標：**0 個錯誤**

#### 9. 驗證 Canonical 標籤
檢查所有頁面是否有正確的 Canonical URL：
```html
<link rel="canonical" href="https://minglixuexi.com/..." />
```

#### 10. 提交到搜索引擎索引（哥飛推薦）
```bash
# 使用 Google Indexing API（需設置）
curl -X POST "https://indexing.googleapis.com/v3/urlNotifications:publish" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "url": "https://minglixuexi.com/",
    "type": "URL_UPDATED"
  }'
```

---

### ✅ 第三優級（首月內完成）

#### 11. 設置 Google Analytics 4 事件
追蹤關鍵事件：
- 頁面瀏覽（自動）
- 算命請求（自定義）
- 付費轉化（自定義）
- 註冊/登入（自定義）

#### 12. 設置 Google Tag Manager
1. 創建容器 `GTM-XXXXXX`
2. 添加到 `app/layout.tsx`：
   ```html
   <script src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXX"></script>
   ```
3. 配置轉化追蹤

#### 13. 設置 Facebook Pixel（可選）
```html
<script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', 'YOUR_PIXEL_ID');
  fbq('track', 'PageView');
</script>
```

#### 14. 設置熱力圖分析（哥飛推薦）
使用 [Hotjar](https://www.hotjar.com/) 或 [Microsoft Clarity](https://clarity.microsoft.com/)：
- 免費層足夠使用
- 了解用戶行為
- 優化轉化率

#### 15. 配置 CDN 緩存規則（Cloudflare）
參考上文 Cloudflare 配置部分。

---

## 🚀 部署後驗證清單

### 功能測試
- [ ] 首載速度 < 2s
- [ ] 所有頁面可訪問
- [ ] 語言切換正常（繁體/簡體/英文）
- [ ] 用戶註冊/登入
- [ ] 算命功能（八字/解夢/起名）
- [ ] 付款流程（Stripe 測試模式）
- [ ] Sitemap 生成（`/sitemap.xml`）
- [ ] Robots.txt（`/robots.txt`）

### SEO 驗證
- [ ] Google Search Console 驗證
- [ ] Sitemap 已提交
- [ ] Bing Webmaster Tools 驗證
- [ ] 無 404 錯誤
- [ ] 無 5xx 錯誤
- [ ] Core Web Vitals ≥ 90
- [ ] 結構化數據無錯誤

### 性能驗證
- [ ] LCP ≤ 2.5s
- [ ] INP ≤ 200ms
- [ ] CLS ≤ 0.1
- [ ] TTFB ≤ 200ms（Vercel）/ ≤ 80ms（Rocket.net）
- [ ] SSL 評級 A+

---

## 📚 相關文檔

- [Next.js 部署文檔](https://nextjs.org/docs/deployment)
- [Vercel 文檔](https://vercel.com/docs)
- [PlanetScale 文檔](https://docs.planetscale.com/)
- [Cloudflare 文檔](https://developers.cloudflare.com/)
- [哥飛 SEO 實戰指南](https://mp.weixin.qq.com/s/xxx)

---

## 常見問題

### Q: Vercel 部署後數據庫連接失敗？
A: 檢查 `DATABASE_URL` 是否正確，確保數據庫允許 Vercel IP 訪問。

### Q: Stripe Webhook 不觸發？
A: 確認 `STRIPE_WEBHOOK_SECRET` 正確，並在 Stripe Dashboard 檢查 Webhook 日誌。

### Q: Sitemap 未生成？
A: 檢查 `app/sitemap.ts` 文件是否存在，並重新部署。

### Q: Google 索引很慢？
A: 使用 Google Indexing API 加速索引，並提交到 Bing Webmaster Tools。

---

## 授權

Copyright © 2025 命理學習. All rights reserved.

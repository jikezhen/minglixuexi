# 命理學習 (Mingli Learning) 项目结构

```
dev_new/
├── app/                                    # Next.js App Router
│   ├── articles/                          # 文章页面
│   │   └── [slug]/
│   │       └── page.tsx                   # 文章详情页（静态生成）
│   ├── zodiac/                            # 生肖页面
│   │   └── [sign]/
│   │       └── page.tsx                   # 生肖运势页（静态生成）
│   ├── layout.tsx                         # 全局布局（字體預加載、結構化數據）
│   ├── page.tsx                           # 首頁（靜態生成，符合哥飛SEO標準）
│   ├── globals.css                        # 全局樣式（Tailwind + 自定義）
│   ├── sitemap.ts                         # 動態生成sitemap.xml
│   └── robots.ts                          # 動態robots.txt
│
├── components/                            # React組件
│   ├── SeoHead.tsx                        # 通用SEO組件（哥飛式優化）
│   ├── Navigation.tsx                     # 導航欄（響應式、多語言）
│   ├── Footer.tsx                         # 頁尾（內部鏈接優化）
│   └── LanguageSwitcher.tsx               # 繁簡/英文切換組件
│
├── lib/                                   # 工具函數和常量
│   ├── utils.ts                           # 通用工具函數（SEO、驗證、存儲等）
│   └── constants.ts                       # 常量配置（站點、星座、生肖等）
│
├── public/                                # 靜態資源
│   ├── manifest.json                      # PWA配置
│   ├── robots.txt                         # 靜態robots.txt
│   └── opensearch.xml                     # 站點搜索配置
│
├── types/
│   └── index.ts                           # TypeScript類型定義
│
├── middleware.ts                          # 中間件（語言切換、安全頭）
├── next.config.mjs                        # Next.js配置（圖片、壓縮、緩存）
├── tailwind.config.ts                     # Tailwind配置（字體、主題色）
├── tsconfig.json                          # TypeScript配置
├── postcss.config.js                      # PostCSS配置
├── package.json                           # 依賴配置
├── .eslintrc.json                         # ESLint配置
├── .gitignore                             # Git忽略文件
└── README.md                              # 項目說明文檔
```

## 核心特性

### 🎯 哥飛SEO最佳實踐
- ✅ **靜態生成優先**：所有內容頁、工具頁、分類頁全部使用靜態生成
- ✅ **Title優化**：55-60字符，關鍵詞前置（前6個字必須出現主關鍵詞）
- ✅ **Meta Description優化**：140-155字符，含2次關鍵詞+1個CTA
- ✅ **URL結構優化**：全小寫+中劃線，含主關鍵詞，最多4層目錄
- ✅ **結構化數據**：自動生成JSON-LD（WebSite + Organization + Article + BreadcrumbList）
- ✅ **內部鏈接優化**：每頁至少8個錨文本鏈接
- ✅ **OG優化**：所有頁面自動生成og:image、Open Graph標籤
- ✅ **手機優先**：響應式設計，CLS ≤ 0.1

### 🌐 多語言支持
- **繁體中文（zh-TW）**：默認語言
- **簡體中文（zh-CN）**：通過 ?lang=zh-CN 切換
- **英文**：通過 ?lang=en 切換

### 🚀 技術棧
- **框架**：Next.js 15 (App Router)
- **語言**：TypeScript
- **樣式**：Tailwind CSS v3.4+
- **字體**：Noto Sans TC/SC + Inter
- **SEO**：完整結構化數據 + Open Graph + Twitter Card

### 📱 響應式設計
- 移動端優先（台灣香港用戶80%手機訪問）
- 平板和桌面端完整支持
- CLS ≤ 0.1，LCP < 1.5s

## 快速開始

```bash
# 安裝依賴
npm install

# 開發模式
npm run dev

# 構建生產版本
npm run build

# 啟動生產服務器
npm start
```

訪問 http://localhost:3000

## 頁面列表

### 已創建頁面
1. **首頁** (`/`) - 靜態生成，包含英雄區、熱門工具、最新文章、SEO關鍵詞區
2. **生肖運勢** (`/zodiac/[sign]`) - 靜態生成，12個生肖頁面
3. **文章頁** (`/articles/[slug]`) - 靜態生成，6篇示例文章

### 待創建頁面
- 八字相關 (`/bazi`, `/bazi/calculator`, `/bazi/fortune`)
- 星座相關 (`/horoscope`, `/horoscope/daily`)
- 風水相關 (`/fengshui`, `/fengshui/home`)
- 解夢 (`/dream`)
- 起名 (`/naming`)
- 黃曆 (`/calendar`)
- 每日運勢 (`/daily`)

## SEO優化要點

### Title優化
```typescript
// 55-60字符，關鍵詞前置
title: "命理學習 - 專業八字算命、星座運勢、風水布局、AI解夢起名 | minglixuexi.com"
```

### Meta Description優化
```typescript
// 140-155字符，含2次關鍵詞+1個CTA
description: "提供免費AI八字排盤、每日星座生肖運勢、周公解夢、寶寶起名建議、黃歷擇吉、風水知識，是台灣香港最受歡迎的命理學習平台。立即算命，解鎖未來運勢！"
```

### URL結構優化
```
/bazi/calculator     # 八字排盤
/horoscope/daily     # 今日運勢
/zodiac/rat          # 鼠年運勢
/articles/bazi-basics-guide  # 文章
```

### 結構化數據
- WebSite（網站信息）
- Organization（組織信息）
- Article（文章信息）
- BreadcrumbList（面包屑）
- FAQPage（常見問題）
- HowTo（操作指南）

## 靜態生成策略

### 靜態頁面（generateStaticParams）
- 首頁：`export const dynamic = 'force-static'`
- 生肖頁：`generateStaticParams()` 生成12個頁面
- 文章頁：`generateStaticParams()` 生成所有文章頁面

### ISR頁面（revalidate）
- 每日運勢頁：`revalidate: 86400`（24小時）
- 生肖運勢：`revalidate: 604800`（7天）
- 文章頁：`revalidate: 2592000`（30天）

## 部署

### Vercel（推薦）
```bash
vercel deploy
```

### Docker
```bash
docker build -t minglixuexi .
docker run -p 3000:3000 minglixuexi
```

### 任何Node.js主機
```bash
npm run build
npm start
```

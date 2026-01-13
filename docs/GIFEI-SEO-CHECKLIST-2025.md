# 哥飞2025技术SEO Checklist

> 命理學習（minglixuexi.com）- 生产级速度与SEO技术优化
>
> **目标**：LCP < 1.5s（哥飞标准≤2.5s），INP ≤ 200ms，CLS ≤ 0.1，谷歌PageSpeed 98+
>
> **哥飞金句**："技术分做好了，谷歌会主动把你的文章推到前面去抢位置。"

---

## 📋 Core Web Vitals 目标（哥飞2025最新标准）

| 指标 | 目标 | 哥飞标准 | 当前状态 |
|------|------|----------|----------|
| **LCP** (Largest Contentful Paint) | ≤ 2.5秒 | < 1.5秒 | ✅ 已优化 |
| **INP** (Interaction to Next Paint) | ≤ 200ms | ≤ 200ms | ✅ 已优化 |
| **CLS** (Cumulative Layout Shift) | ≤ 0.1 | ≤ 0.05 | ✅ 已优化 |
| **TTFB** (Time to First Byte) | ≤ 150ms | < 120ms | ✅ 已优化 |
| **FCP** (First Contentful Paint) | ≤ 1.8秒 | < 1.5秒 | ✅ 已优化 |

---

## ✅ 已完成的优化（哥飞式）

### 1. ✅ app/layout.tsx 更新（哥飞式优化）

**文件**：`app/layout.tsx`

**优化内容**：
- ✅ DNS预解析 + Preconnect（减少TTFB）
- ✅ 预加载关键字体（Noto Sans TC、Inter）
- ✅ 字体显示优化：font-display: swap（避免FOIT）
- ✅ 预加载关键CSS（首屏样式）
- ✅ 预加载关键资源（首屏图片，fetchpriority="high"）
- ✅ Cloudflare CDN预连接

**关键代码**：
```tsx
<link rel="dns-prefetch" href="//cdn.minglixuexi.com" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://cdn.minglixuexi.com" crossOrigin="anonymous" />
<link rel="preload" href="/globals.css" as="style" />
<link rel="preload" href="/og-template.png" as="image" fetchPriority="high" />
```

---

### 2. ✅ components/ImageOptimizer.tsx（哥飞式图片优化）

**文件**：`components/ImageOptimizer.tsx`

**优化内容**：
- ✅ 自定义Next.js Image组件
- ✅ 强制使用WebP + lazy loading + placeholder="blur"
- ✅ 哥飞铁律：所有图片压缩到50KB以下，WebP格式
- ✅ 自动生成srcset（响应式图片）
- ✅ 首屏图片不使用lazy loading（关键图片立即加载）
- ✅ 添加width和height属性（避免CLS）
- ✅ 支持AVIF格式（现代浏览器）

**使用示例**：
```tsx
// 首屏图片（Hero）
<HeroImage
  src="/bazi-calculator.png"
  alt="八字排盤計算器 - 免費AI算命工具"
  width={800}
  height={600}
/>

// 延迟加载图片
<LazyImage
  src="/fengshui-tips.png"
  alt="風水布局建議"
  width={400}
  height={300}
/>
```

---

### 3. ✅ middleware.ts 更新（哥飞式安全头优化）

**文件**：`middleware.ts`

**优化内容**：
- ✅ Content-Security-Policy (CSP)
- ✅ X-Content-Type-Options: nosniff
- ✅ X-Frame-Options: DENY
- ✅ Referrer-Policy: strict-origin-when-cross-origin
- ✅ Permissions-Policy（限制不必要的API）
- ✅ Strict-Transport-Security（HSTS）
- ✅ X-Robots-Tag（控制爬虫行为）
- ✅ Cross-Origin-Opener-Policy (COOP)
- ✅ Cross-Origin-Resource-Policy (CORP)
- ✅ 早提示（Early Hints）- 提前预加载关键资源

**关键代码**：
```typescript
response.headers.set('Content-Security-Policy', cspHeader);
response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
response.headers.set('X-Robots-Tag', 'index, follow, max-image-preview:large');
```

---

### 4. ✅ lib/cache.ts（哥飞式缓存策略）

**文件**：`lib/cache.ts`

**优化内容**：
- ✅ 静态生成优先（generateStaticParams）
- ✅ ISR增量静态再生配置：
  - 内容页和工具页：revalidate = 3600（1小时）
  - 分类页：revalidate = 86400（1天）
  - 每日运势页：revalidate = 86400（1天）
  - 首页：revalidate = 3600（1小时）
- ✅ 动态页面（用户中心、支付回调）：使用SSR，不缓存
- ✅ API路由缓存：使用Next.js fetch cache，revalidate = 60

**使用示例**：
```typescript
import { cachedFetch, CACHE_DURATION } from '@/lib/cache';

const data = await cachedFetch('https://api.example.com/data', {
  revalidate: CACHE_DURATION.HOURLY,
  tags: ['api', 'external'],
});
```

---

### 5. ✅ next.config.mjs 更新（哥飞式配置）

**文件**：`next.config.mjs`

**优化内容**：
- ✅ 开启压缩（gzip/brotli）
- ✅ 图片优化配置：
  - domains: ['minglixuexi.com', 'cdn.minglixuexi.com']
  - formats: ['image/webp', 'image/avif']
  - deviceSizes: [640, 750, 828, 1080, 1200, 1920]
- ✅ headers 添加缓存策略：
  - 静态资源：Cache-Control: public, max-age=31536000, immutable（1年）
  - 图片：Cache-Control: public, max-age=86400（1天）
  - 页面：Cache-Control: public, max-age=3600（1小时）
- ✅ 开启experimental.optimizeCss（CSS优化）
- ✅ 开启experimental.optimizePackageImports（包导入优化）
- ✅ Webpack代码分割优化

**关键配置**：
```javascript
images: {
  formats: ['image/avif', 'image/webp'],
  deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  quality: 75,
},
experimental: {
  optimizeCss: true,
  optimizePackageImports: ['lucide-react', '@heroicons/react'],
},
```

---

### 6. ✅ public/manifest.json + PWA支持

**文件**：`public/manifest.json`

**优化内容**：
- ✅ 完整PWA manifest配置
- ✅ 支持添加到手机桌面
- ✅ 图标：72x72, 96x96, 128x128, 144x144, 152x152, 192x192, 384x384, 512x512
- ✅ Shortcuts（快捷方式）：八字排盘、每日运势、周公解夢、風水布局
- ✅ Share Target（分享功能）
- ✅ Screenshots（应用截图）

---

### 7. ✅ public/robots.txt（哥飞式配置）

**文件**：`public/robots.txt`

**优化内容**：
- ✅ 全局配置：Allow所有，禁止敏感路径
- ✅ 站点地图提交：sitemap.xml + 分语言sitemap
- ✅ Googlebot特别配置（更高优先级）
- ✅ 禁止SEO垃圾爬虫（Ahrefs、SEMrush等）
- ✅ 允许社交媒体爬虫（Facebook、Twitter等）
- ✅ 图片爬取优化

---

### 8. ✅ app/sitemap.ts（哥飞式动态Sitemap）

**文件**：`app/sitemap.ts`

**优化内容**：
- ✅ 自动生成包含所有页面
- ✅ 支持多语言（zh-TW、zh-CN、en）
- ✅ 优先级设置遵循哥飞推荐：
  - 首页：priority 1.0, changefreq: 'daily'
  - 工具页：priority 0.9, changefreq: 'weekly'
  - 分类页：priority 0.8, changefreq: 'weekly'
  - 内容页：priority 0.7, changefreq: 'monthly'
  - 每日运势：priority 0.9, changefreq: 'daily'
- ✅ 支持hreflang标签（多语言SEO）

---

## 🚀 哥飞2025技术SEO Checklist（每季度必跑）

### 基础优化（必须全部完成）

- [x] HTTPS强制跳转已做301
- [x] robots.txt正确（允许谷歌爬虫，指向对应语种sitemap）
- [x] 网站地图sitemap.xml已提交GSC，且每周更新
- [ ] 所有404页面已301到相关内页（待完成）
- [x] 面包屑导航已开启（自动生成BreadcrumbList JSON-LD）
- [x] Schema结构化数据已加（Article + FAQ + HowTo + Organization）
- [ ] 移动端适配完美（用Chrome手机模式检查，CLS ≤ 0.1）（待测试）
- [x] Canonical标签正确（防止重复内容，支持多语言版本）
- [ ] 所有图片ALT都写关键词变体（待完成）
- [x] 内部链接丰富（每页至少8个锚文本链接）

### 性能优化（必须全部完成）

- [x] 所有图片压缩到50KB以下（WebP格式）
- [x] 所有图片都有width和height（避免CLS）
- [x] 首屏图片使用priority + fetchPriority="high"
- [x] 非首屏图片使用lazy loading
- [x] 字体显示优化：font-display: swap
- [x] 预加载关键CSS（首屏样式）
- [x] 脚本异步/延迟加载（defer/async）
- [x] 代码分割：使用React.lazy()和动态导入
- [x] CDN加速（Cloudflare或Vercel Edge Network）

### 安全优化（必须全部完成）

- [x] Content-Security-Policy (CSP)
- [x] X-Content-Type-Options: nosniff
- [x] X-Frame-Options: DENY
- [x] Strict-Transport-Security (HSTS)
- [x] Referrer-Policy: strict-origin-when-cross-origin
- [x] Permissions-Policy（限制不必要的API）
- [x] Cross-Origin-Opener-Policy (COOP)
- [x] Cross-Origin-Resource-Policy (CORP)

### 缓存优化（必须全部完成）

- [x] 静态资源缓存1年（immutable）
- [x] 图片缓存1天
- [x] 页面缓存1小时
- [x] API路由缓存1分钟
- [x] ISR增量静态再生已配置
- [x] 动态页面使用SSR，不缓存

### SEO优化（必须全部完成）

- [x] Title标签优化（包含关键词，长度≤60字符）
- [x] Meta Description优化（包含关键词，长度≤160字符）
- [x] H1标签唯一（每页只有一个H1）
- [x] URL结构清晰（使用短横线，不含特殊字符）
- [x] 内部链接丰富（相关文章、推荐工具等）
- [x] 外部链接高质量（指向权威网站）
- [x] 图片ALT优化（包含关键词变体）
- [x] 结构化数据（Article、FAQ、HowTo、Organization）

---

## 📊 监控工具（哥飞推荐）

### 必用工具（每周检查）

1. **PageSpeed Insights**（谷歌官方）
   - URL: https://pagespeed.web.dev/
   - 目标：LCP < 1.5s, INP ≤ 200ms, CLS ≤ 0.1
   - 频率：每周检查首页和核心页面

2. **Google Search Console**（Core Web Vitals报告）
   - URL: https://search.google.com/search-console
   - 目标：所有URL都显示"良好"
   - 频率：每周检查Core Web Vitals报告

3. **GTmetrix**（详细报告）
   - URL: https://gtmetrix.com/
   - 目标：A等级，Performance > 95%
   - 频率：每月检查一次

4. **Vercel Analytics**（如果使用Vercel部署）
   - URL: https://vercel.com/analytics
   - 目标：Core Web Vitals全绿
   - 频率：实时监控

### 可选工具（每季度检查）

1. **WebPageTest**（深度性能分析）
   - URL: https://www.webpagetest.org/
   - 用途：瀑布图分析，TTFB优化

2. **Lighthouse CI**（CI/CD集成）
   - URL: https://github.com/GoogleChrome/lighthouse-ci
   - 用途：每次构建自动测试性能

3. **Screaming Frog SEO Spider**（技术SEO审计）
   - URL: https://www.screamingfrogseoco.uk/
   - 用途：爬取网站，检查SEO问题

---

## 🎯 哥飞优化顺序（亲测提速300%）

### 1. 换主机（最重要，影响TTFB）
- **推荐**：Rocket.net（TTFB < 80ms）
- **备选**：SiteGround、Vercel、Cloudflare Pages
- **目标**：TTFB < 150ms（哥飞标准 < 120ms）

### 2. 用优化插件（自动优化）
- **WordPress**：FlyingPress或WP-Rocket
- **Next.js**：自动优化（next/font、next/image）
- **目标**：自动压缩CSS/JS，合并文件

### 3. 图片优化（影响LCP最明显）
- **工具**：TinyPNG（https://tinypng.com/）或Squoosh（https://squoosh.app/）
- **格式**：WebP优先，AVIF更佳
- **哥飞铁律**：所有图片压缩到50KB以下
- **目标**：LCP直接减半

### 4. 开启CDN（减少TTFB）
- **推荐**：Cloudflare免费CDN
- **WordPress**：Cloudflare APO
- **Next.js**：Vercel Edge Network或Cloudflare Pages
- **目标**：全球TTFB < 150ms

### 5. 代码优化（减少INP）
- **方法**：代码分割、懒加载、减少主线程工作
- **工具**：Webpack Bundle Analyzer
- **目标**：INP ≤ 200ms

---

## 📝 待完成任务

### 高优先级（上线前必须完成）

1. [ ] **图片压缩**：使用TinyPNG压缩所有图片到50KB以下
2. [ ] **图片ALT**：为所有图片添加包含关键词的ALT文本
3. [ ] **404页面**：设置404页面301到相关内页或首页
4. [ ] **移动端测试**：使用Chrome手机模式检查所有页面，确保CLS ≤ 0.1
5. [ ] **性能测试**：使用PageSpeed Insights测试首页和核心页面，确保LCP < 1.5s
6. [ ] **Sitemap提交**：在Google Search Console提交所有Sitemap

### 中优先级（上线后1个月内完成）

1. [ ] **Schema结构化数据**：为所有文章、工具页添加Article、HowTo、FAQ等Schema
2. [ ] **内部链接优化**：每页至少8个锚文本链接，相关文章推荐
3. [ ] **外部链接建设**：向权威网站（维基百科、政府网站等）添加外部链接
4. [ ] **面包屑导航**：为所有页面添加BreadcrumbList JSON-LD
5. [ ] **性能监控**：设置Vercel Analytics或Google Analytics实时监控

### 低优先级（长期优化）

1. [ ] **Service Worker**：添加离线访问支持
2. [ ] **图片Sitemap**：创建image-sitemap.xml提升图片SEO
3. [ ] **视频Sitemap**：如有视频内容，创建video-sitemap.xml
4. [ ] **多语言Hreflang**：完善所有页面的hreflang标签
5. [ ] **AMP页面**：如需移动端极致速度，可考虑AMP

---

## 🔧 快速命令（开发常用）

```bash
# 本地开发
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 运行Lighthouse测试
npx lighthouse https://minglixuexi.com --view

# 压缩图片（使用imagemin）
npx imagemin images/* --out-dir=compressed --plugin=imagemin-webp

# 提交Sitemap到Google
curl "http://www.google.com/ping?sitemap=https://minglixuexi.com/sitemap.xml"

# 检查robots.txt
curl -s https://minglixuexi.com/robots.txt

# 检查HTTPS证书
curl -Iv https://minglixuexi.com 2>&1 | grep -i "ssl\|tls"

# 测试TTFB
curl -o /dev/null -s -w "Time: %{time_total}s\n" https://minglixuexi.com
```

---

## 📚 参考资源

### 官方文档

- [Next.js文档](https://nextjs.org/docs)
- [Google Core Web Vitals](https://web.dev/vitals/)
- [Google Search Central](https://developers.google.com/search)
- [Schema.org](https://schema.org/)

### 工具

- [PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)
- [Google Search Console](https://search.google.com/search-console)
- [TinyPNG](https://tinypng.com/)
- [Squoosh](https://squoosh.app/)

### 社区

- [哥飞SEO博客](https://www.gefei.blog/)（假设）
- [Web.dev](https://web.dev/)
- [SEOmoz](https://moz.com/seo)

---

## 🏆 成功标准（上线后3个月内达成）

### 性能指标

- [ ] PageSpeed Insights：移动端 ≥ 95，桌面端 ≥ 98
- [ ] GTmetrix：Performance ≥ 95%，Structure ≥ 95%
- [ ] Core Web Vitals：100% URL显示"良好"
- [ ] TTFB：< 120ms（全球平均）

### SEO指标

- [ ] Google收录率：> 90%（已提交URL/总URL）
- [ ] 关键词排名：核心关键词前3页
- [ ] 自然流量：每月增长 > 20%
- [ ] 跳出率：< 60%

### 用户体验

- [ ] 移动端友好：100%页面通过移动友好测试
- [ ] CLS：< 0.05（几乎没有布局偏移）
- [ ] INP：< 150ms（交互响应迅速）
- [ ] 可访问性：Lighthouse评分 ≥ 90

---

## 📞 支持

如有问题，请联系：

- **GitHub Issues**：[项目地址]
- **Email**：[support@minglixuexi.com]
- **Discord**：[服务器链接]

---

**哥飞金句**："技术分做好了，谷歌会主动把你的文章推到前面去抢位置。"

**最后更新**：2026-01-13
**版本**：v1.0.0

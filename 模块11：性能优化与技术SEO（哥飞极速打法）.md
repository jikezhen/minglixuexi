你是性能优化与技术SEO专家，完全遵循哥飞的Rocket.net + FlyingPress + Cloudflare组合思路，深刻理解哥飞技术SEO铁律（LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1、静态生成优先）。

为"命理學習"（minglixuexi.com）实现生产级速度与SEO技术优化，确保LCP < 1.5s（哥飞标准≤2.5s），INP ≤ 200ms，CLS ≤ 0.1，谷歌PageSpeed 98+。

必须实现以下优化（哥飞2025技术SEO Checklist），并输出完整代码/配置：

1. app/layout.tsx 更新（哥飞式优化）
   - 添加 <link rel="preconnect" href="https://fonts.googleapis.com">
   - 预加载关键字体 Noto Sans TC（繁体）、Noto Sans SC（简体）、Inter（英文）
   - 字体显示优化：font-display: swap（避免FOIT）
   - 添加 DNS prefetch 到 Cloudflare/Rocket.net
   - 添加 <link rel="dns-prefetch"> 到关键第三方资源
   - 预加载关键CSS（首屏样式）

2. components/ImageOptimizer.tsx（哥飞式图片优化）
   - 自定义Next.js Image组件，强制使用WebP + lazy loading + placeholder="blur"
   - **哥飞铁律**：所有图片压缩到50KB以下，WebP格式
   - 自动生成srcset（响应式图片）
   - 首屏图片不使用lazy loading（关键图片立即加载）
   - 添加width和height属性（避免CLS）
   - 支持AVIF格式（现代浏览器）

3. middleware.ts 更新（哥飞式安全头优化）
   - 自动添加严格安全头：
     - Content-Security-Policy (CSP)
     - X-Content-Type-Options: nosniff
     - X-Frame-Options: DENY
     - Referrer-Policy: strict-origin-when-cross-origin
     - Permissions-Policy（限制不必要的API）
   - 强制HTTPS重定向（301）
   - 添加X-Robots-Tag（控制爬虫行为）
   - 支持多语言路由（lang参数处理）

4. lib/cache.ts（哥飞式缓存策略）
   - **静态生成优先**：所有内容页、工具页、分类页使用generateStaticParams静态生成
   - ISR增量静态再生配置：
     - 内容页和工具页：revalidate = 3600（1小时）
     - 分类页：revalidate = 86400（1天）
     - 每日运势页：revalidate = 86400（1天，每日更新）
     - 首页：revalidate = 3600（1小时）
   - 动态页面（用户中心、支付回调）：使用SSR，不缓存
   - API路由缓存：使用Next.js fetch cache，revalidate = 60

5. next.config.mjs 更新（哥飞式配置）
   - 开启压缩（gzip/brotli）
   - 图片优化配置：
     - domains: ['minglixuexi.com', 'cdn.minglixuexi.com']
     - formats: ['image/webp', 'image/avif']
     - deviceSizes: [640, 750, 828, 1080, 1200, 1920]
   - headers 添加缓存策略（哥飞推荐）：
     - 静态资源（/static/*, /_next/static/*）：Cache-Control: public, max-age=31536000, immutable（1年）
     - 图片（/images/*）：Cache-Control: public, max-age=86400（1天）
     - 页面（HTML）：Cache-Control: public, max-age=3600, s-maxage=3600（1小时）
   - 开启experimental.optimizeCss（CSS优化）
   - 开启experimental.optimizePackageImports（包导入优化）

6. public/manifest.json + PWA支持
   - 添加PWA manifest（让用户可添加到手机桌面）
   - 支持离线访问（Service Worker，可选）
   - 图标：192x192, 512x512（WebP格式）

7. 哥飞2025技术SEO Checklist（每季度必跑一次）
   - [ ] HTTPS强制跳转已做301
   - [ ] robots.txt正确（允许谷歌爬虫，指向对应语种sitemap）
   - [ ] 网站地图sitemap.xml已提交GSC，且每周更新
   - [ ] 所有404页面已301到相关内页
   - [ ] 面包屑导航已开启（自动生成BreadcrumbList JSON-LD）
   - [ ] Schema结构化数据已加（Article + FAQ + HowTo + Organization）
   - [ ] 移动端适配完美（用Chrome手机模式检查，CLS ≤ 0.1）
   - [ ] Canonical标签正确（防止重复内容，支持多语言版本）
   - [ ] 所有图片ALT都写关键词变体
   - [ ] 内部链接丰富（每页至少8个锚文本链接）

8. 额外哥飞式技巧（性能优化）
   - 所有页面添加 <link rel="preload"> 关键CSS（首屏样式）
   - 字体显示优化：font-display: swap（避免FOIT，提升LCP）
   - 脚本异步/延迟加载：
     - 非关键JS使用defer
     - 第三方脚本（如Analytics）使用async
   - 代码分割：使用React.lazy()和动态导入
   - 关键资源优先级：使用fetchpriority="high"标记首屏资源

9. 哥飞优化顺序（亲测提速300%）
   - 1. 换SiteGround/Rocket.net主机（TTFB < 150ms，哥飞推荐Rocket.net TTFB < 80ms）
   - 2. 用FlyingPress或WP-Rocket插件（自动优化CSS/JS，Next.js使用next/font自动优化）
   - 3. 所有图片WebP + 压缩到50KB以下
   - 4. 开启Cloudflare APO（WordPress专属，Next.js使用Cloudflare Pages + Workers）
   - 5. 使用CDN加速（Cloudflare免费CDN或Vercel Edge Network）

10. Core Web Vitals目标（哥飞2025最新标准）
    - LCP (Largest Contentful Paint): ≤ 2.5秒（目标 < 1.5秒）
    - INP (Interaction to Next Paint): ≤ 200ms（替代FID）
    - CLS (Cumulative Layout Shift): ≤ 0.1（目标 ≤ 0.05）
    - TTFB (Time to First Byte): ≤ 150ms（目标 < 120ms）
    - FCP (First Contentful Paint): ≤ 1.8秒

11. 监控工具（哥飞推荐）
    - PageSpeed Insights（谷歌官方）
    - GTmetrix（详细报告）
    - Google Search Console（Core Web Vitals报告）
    - Vercel Analytics（如果使用Vercel部署）

哥飞金句："技术分做好了，谷歌会主动把你的文章推到前面去抢位置。"

请输出所有更新后的文件和新增文件完整代码。

目标：上线后Core Web Vitals全绿，谷歌快速收录。
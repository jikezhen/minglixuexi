你是谷歌SEO顶级专家 + Next.js SSR大师，深刻理解哥飞的所有SEO实战经验（快速上线、内容为王、内部链接锚文本、结构化数据、OG优化、sitemap自动生成、静态生成优先）。

为"命理學習"（minglixuexi.com）构建一套极度SEO友好的基础框架，**除必要动态页面外，所有页面使用静态生成（generateStaticParams + ISR）**，支持繁体中文、简体中文和英文三个版本。

必须实现以下功能（严格遵循哥飞SEO铁律），并输出完整代码文件：

1. components/SeoHead.tsx（哥飞式Title/Meta优化）
   - 接收 props: title, description, keywords?, ogImage?, canonicalUrl?, lang?('zh-TW'|'zh-CN'|'en')
   - **Title优化（哥飞铁律）**：
     - 长度：55-60字符（含空格），必须前6个字出现主关键词
     - 格式：主关键词 + 结果/痛点 + 年份/数字 + 情感词
     - 示例："八字算命 - 專業排盤與運勢分析2026 | 命理學習"
   - **Meta Description优化（哥飞铁律）**：
     - 长度：140-155字符，必须出现2次关键词+1个强行动号召（CTA）
     - 格式："手把手教你……已帮助1267位用户月赚xxxx，立即阅读→"
   - 生成完整的Open Graph标签（og:title, og:description, og:image, og:url, og:type="website", og:locale）
   - 生成Twitter Card（twitter:card, twitter:title, twitter:description, twitter:image）
   - 生成规范的 canonical 链接（支持多语言版本）
   - 自动添加结构化数据 JSON-LD：
     - WebSite（网站信息，含SearchAction）
     - Organization（组织信息，含logo、联系方式）
     - BreadcrumbList（面包屑，自动生成）
     - Article（内容页，含author、datePublished、dateModified）
     - FAQPage（FAQ页面，含Question+Answer）
     - HowTo（工具页，含步骤说明）

2. app/sitemap.ts（动态sitemap.xml，哥飞式优化）
   - 自动生成包含：首页、所有工具页、所有分类页、所有内容页（从数据库或静态文件读取）
   - 支持繁简英三版本分别生成：
     - /sitemap-zh-tw.xml（繁体）
     - /sitemap-zh-cn.xml（简体）
     - /sitemap-en.xml（英文）
   - 优先级设置（哥飞推荐）：
     - 首页：1.0，changefreq: 'daily'
     - 工具页：0.9，changefreq: 'weekly'
     - 分类页：0.9，changefreq: 'weekly'
     - 内容页：0.8，changefreq: 'monthly'
     - 每日运势：0.9，changefreq: 'daily'
   - 所有URL必须包含lang参数（?lang=zh-TW/zh-CN/en）
   - 自动提交到Google Search Console（代码注释说明）

3. app/robots.ts（动态robots.txt，哥飞式配置）
   - 允许所有爬虫（User-agent: *）
   - 禁止爬取：/api/*, /admin/*, /dashboard/*
   - 指向对应语种的sitemap：
     - Sitemap: https://minglixuexi.com/sitemap-zh-tw.xml
     - Sitemap: https://minglixuexi.com/sitemap-zh-cn.xml
     - Sitemap: https://minglixuexi.com/sitemap-en.xml
   - 添加Crawl-delay（可选，防止过度爬取）

4. components/Breadcrumb.tsx（哥飞式面包屑优化）
   - 自动生成面包屑导航 + 对应的BreadcrumbList JSON-LD（结构化数据）
   - 支持繁简英三版本文案：
     - 繁体："首頁 > 八字算命 > 八字排盤"
     - 简体："首页 > 八字算命 > 八字排盘"
     - 英文："Home > Bazi Fortune Telling > Bazi Calculator"
   - 每个面包屑项必须包含：
     - 文本（含关键词）
     - URL（规范链接）
     - position（位置序号）
   - 样式：使用Tailwind，移动端友好，支持点击跳转

5. components/InternalLinks.tsx（哥飞式内部链接优化，核心SEO要素）
   - 一个底部/侧边栏组件，显示"相關推薦"或"延伸閱讀"
   - **哥飞铁律**：每篇新文章必须锚文本外链到3-8篇老文章（用精确关键词做锚文本）
   - 功能要求：
     - 根据当前页面类型自动推荐相关页面（如八字页面推荐"生肖配對""起名大全""太歲查詢"等）
     - 锚文本自然包含关键词（如"八字合婚"、"生肖配對"、"起名大全"）
     - 每个推荐项包含：标题（含关键词）、描述、链接、缩略图（可选）
     - 支持繁简英三版本
   - 样式：卡片式设计，移动端友好，提升停留时间
   - 位置：文章底部（"扩展阅读"模块）+ 侧边栏（桌面端）

6. lib/generateOgImage.ts（动态OG图生成，哥飞式优化）
   - 使用Vercel OG Image生成动态运势卡片
   - 支持参数：type（bazi/jiemeng/xingzuo等）、name、score、desc、lang
   - 设计：渐变背景（紫金色）+ 大标题 + 神秘图案 + 网站LOGO
   - 字体：Noto Sans TC（繁体）、Noto Sans SC（简体）、Inter（英文）
   - 尺寸：1200x630px（标准OG图尺寸）
   - 缓存策略：静态生成，ISR revalidate: 86400

7. lib/seoUtils.ts（SEO工具函数，哥飞式优化）
   - generateTitle(keyword: string, suffix?: string): string
     - 自动生成55-60字符Title，确保前6个字含主关键词
   - generateDescription(keyword: string, cta?: string): string
     - 自动生成140-155字符Description，含2次关键词+CTA
   - generateKeywords(baseKeywords: string[]): string
     - 生成关键词列表（主关键词+LSI相关词）
   - validateUrl(url: string): boolean
     - 验证URL是否符合哥飞标准（全小写+中划线，含主关键词，最多4层）

8. app/[lang]/layout.tsx（多语言布局，支持zh-TW/zh-CN/en）
   - 根据lang参数设置html lang属性
   - 自动注入对应语言的SEO配置
   - 支持语言切换（保留当前路径）

所有中文默认繁体，关键词必须覆盖高量词：八字算命、星座運勢、生肖、風水、解夢、周公解夢、起名、黃歷、太歲等。

**首页SEO配置（哥飞式优化）**：
- 繁体版：
  - Title: "命理學習 - 專業八字算命、星座運勢、風水布局、AI解夢起名 | minglixuexi.com"（58字符）
  - Description: "提供免費AI八字排盤、每日星座生肖運勢、周公解夢、寶寶起名建議、黃歷擇吉、風水知識，是台灣香港最受歡迎的命理學習平台。立即算命，解鎖未來運勢！"（152字符，含2次关键词+CTA）
- 简体版：
  - Title: "命理学习 - 专业八字算命、星座运势、风水布局、AI解梦起名 | minglixuexi.com"
  - Description: "提供免费AI八字排盘、每日星座生肖运势、周公解梦、宝宝起名建议、黄历择吉、风水知识，是台湾香港最受欢迎的命理学习平台。立即算命，解锁未来运势！"
- 英文版：
  - Title: "Mingli Learning - Professional Bazi Fortune Telling, Zodiac Horoscope, Feng Shui | minglixuexi.com"
  - Description: "Free AI Bazi calculator, daily zodiac horoscope, dream interpretation, baby naming, Chinese calendar, and Feng Shui knowledge. The most popular fortune telling platform in Taiwan and Hong Kong. Start your fortune telling now!"

**哥飞SEO Checklist（每个页面必须满足）**：
- [ ] Title 55-60字符，前6个字含主关键词
- [ ] Meta Description 140-155字符，含2次关键词+CTA
- [ ] URL含主关键词，全小写+中划线，最多4层
- [ ] H1与Title一致或极度接近
- [ ] 首段100字出现完整主关键词，且用粗体
- [ ] 关键词密度3-5%（自然出现）
- [ ] 每500字至少1个H2，H2必须是问题形态
- [ ] 每张图ALT都写关键词变体
- [ ] 内部链接至少8个，锚文本含关键词
- [ ] 结构化数据完整（Article/FAQ/HowTo/BreadcrumbList）
- [ ] OG标签完整，og:image 1200x630px
- [ ] Canonical链接正确
- [ ] 移动端适配完美（CLS ≤ 0.1）

请输出以上所有文件完整代码，确保直接可运行，所有页面符合哥飞SEO标准。
# 哥飞式SEO框架 - 使用指南

## 🎯 框架概述

这是一套严格遵循**哥飞SEO铁律**的Next.js 14 SEO优化框架，专為"命理學習"（minglixuexi.com）打造。

### 核心特性

✅ **Title优化**：55-60字符，前6字含主关键词
✅ **Description优化**：140-155字符，含2次关键词+CTA
✅ **结构化数据**：完整的JSON-LD（Article/FAQ/HowTo/BreadcrumbList）
✅ **内部链接**：每页3-8个相关页面，精确关键词锚文本
✅ **多语言支持**：繁体中文（zh-TW）、简体中文（zh-CN）、英文（en）
✅ **动态Sitemap**：自动生成，支持分语言提交
✅ **OG图片**：动态生成，1200x630px标准尺寸

---

## 📁 文件结构

```
dev_new/
├── lib/
│   └── seoUtils.ts                    # SEO工具函数（Title/Description生成）
│   └── generateOgImage.ts             # 动态OG图生成器
├── components/
│   ├── SeoHead.tsx                    # SEO元数据组件
│   ├── Breadcrumb.tsx                 # 面包屑组件（含JSON-LD）
│   └── InternalLinks.tsx              # 内部链接组件（哥飞铁律）
├── app/
│   ├── sitemap.ts                     # 动态Sitemap生成
│   ├── robots.ts                      # Robots.txt配置
│   └── [lang]/
│       └── layout.tsx                 # 多语言布局
```

---

## 🚀 快速开始

### 1. 使用SEO工具函数

```typescript
import { generateTitle, generateDescription, generateKeywords } from '@/lib/seoUtils';

// 生成Title（55-60字符，关键词前置）
const title = generateTitle('八字算命', '專業排盤與運勢分析2026', 'zh-TW');
// 输出："八字算命 - 專業排盤與運勢分析2026 | minglixuexi.com"

// 生成Description（140-155字符，2次关键词+CTA）
const description = generateDescription('八字算命', '立即算命，解鎖未來運勢！', 'zh-TW');
// 输出："八字算命，提供專業八字算命服務，手把手教你如何八字算命...立即算命，解鎖未來運勢！"

// 生成关键词列表（主关键词+LSI相关词）
const keywords = generateKeywords(['八字算命', '八字排盤'], 'zh-TW');
```

### 2. 使用SeoHead组件

```typescript
import { SeoHead, generateArticleJsonLd, generateFAQJsonLd } from '@/components/SeoHead';

export default function ArticlePage() {
  return (
    <>
      <SeoHead
        seo={{
          title: "八字算命 - 專業排盤與運勢分析2026 | 命理學習",
          description: "提供專業八字算命服務，手把手教你如何八字算命...",
          keywords: ["八字算命", "八字排盤", "運勢分析"],
          canonical: "https://minglixuexi.com/bazi-calculator",
        }}
        lang="zh-TW"
        jsonLd={[
          generateArticleJsonLd({...}),
          generateFAQJsonLd([...])
        ]}
        includeWebSiteSchema={true}
        includeOrganizationSchema={true}
      />
      <article>...</article>
    </>
  );
}
```

### 3. 使用面包屑组件

```typescript
import { Breadcrumb, generateToolBreadcrumb } from '@/components/Breadcrumb';

export default function ToolPage() {
  return (
    <Breadcrumb
      items={generateToolBreadcrumb('八字算命', '八字排盤', 'zh-TW')}
      lang="zh-TW"
    />
  );
}
```

### 4. 使用内部链接组件

```typescript
import { InternalLinks } from '@/components/InternalLinks';

export default function ArticlePage() {
  return (
    <InternalLinks
      pageType="bazi"
      currentKeyword="八字算命"
      lang="zh-TW"
      count={6}
      layout="grid"
    />
  );
}
```

---

## ✅ 哥飞SEO检查清单

每个页面必须满足以下标准：

- [ ] **Title**：55-60字符，前6个字含主关键词
- [ ] **Meta Description**：140-155字符，含2次关键词+CTA
- [ ] **URL**：含主关键词，全小写+中划线，最多4层
- [ ] **H1**：与Title一致或极度接近
- [ ] **首段**：100字出现完整主关键词，且用粗体
- [ ] **关键词密度**：3-5%（自然出现）
- [ ] **H2标签**：每500字至少1个，H2必须是问题形态
- [ ] **图片ALT**：每张图都写关键词变体
- [ ] **内部链接**：至少8个，锚文本含关键词
- [ ] **结构化数据**：完整（Article/FAQ/HowTo/BreadcrumbList）
- [ ] **OG标签**：完整，og:image 1200x630px
- [ ] **Canonical链接**：正确
- [ ] **移动端适配**：完美，CLS ≤ 0.1

使用内置的检查工具：

```typescript
import { checkSeoStandards } from '@/components/SeoHead';

const result = checkSeoStandards({
  title: "八字算命 - 專業排盤與運勢分析2026 | 命理學習",
  description: "提供專業八字算命服務...",
  url: "https://minglixuexi.com/bazi-calculator",
  h1: "八字算命 - 專業排盤與運勢分析2026",
  content: "您的文章内容...",
  internalLinkCount: 8,
  hasStructuredData: true,
  hasOgImage: true,
  hasCanonical: true,
  keyword: "八字算命",
});

if (!result.passed) {
  console.warn('SEO警告：', result.warnings);
}
```

---

## 🔧 配置说明

### 环境变量

创建`.env.local`文件：

```bash
# Google Search Console验证（可选）
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your_verification_code

# 百度站长验证（可选）
NEXT_PUBLIC_BAIDU_SITE_VERIFICATION=your_verification_code

# Bing站长验证（可选）
NEXT_PUBLIC_BING_SITE_VERIFICATION=your_verification_code

# Google Analytics（可选）
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### 字体文件准备

下载以下字体文件到`public/fonts/`目录：

1. **Noto Sans TC**（繁体中文）：
   - 下载：https://github.com/googlefonts/noto-cjk/releases
   - 文件：`NotoSansTC-Bold.ttf`

2. **Noto Sans SC**（简体中文）：
   - 下载：https://github.com/googlefonts/noto-cjk/releases
   - 文件：`NotoSansSC-Bold.ttf`

3. **Inter**（英文）：
   - 下载：https://github.com/rsms/inter/releases
   - 文件：`Inter-Bold.ttf`

---

## 📊 Sitemap配置

框架已自动生成多语言Sitemap：

- `/sitemap.xml`：主sitemap（包含所有语言）
- `/sitemap-zh-tw.xml`：繁体中文sitemap
- `/sitemap-zh-cn.xml`：简体中文sitemap
- `/sitemap-en.xml`：英文sitemap

### 提交到搜索引擎

**Google Search Console**：
1. 访问：https://search.google.com/search-console
2. 添加网站属性
3. 提交Sitemap：`https://minglixuexi.com/sitemap.xml`

**百度站长平台**：
1. 访问：http://ziyuan.baidu.com/
2. 添加网站
3. 提交Sitemap：`http://minglixuexi.com/sitemap.xml`

**自动提交**（可选）：
```bash
# Ping Google
curl "http://www.google.com/ping?sitemap=https://minglixuexi.com/sitemap.xml"
```

---

## 🎨 OG图片生成

创建API路由：`app/api/og/route.tsx`

```typescript
import { generateOgImage } from '@/lib/generateOgImage';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = (searchParams.get('type') || 'default') as 'bazi' | 'jiemeng' | 'xingzuo';
  const title = searchParams.get('title') || '命理學習';
  const lang = (searchParams.get('lang') || 'zh-TW') as 'zh-TW' | 'zh-CN' | 'en';

  return generateOgImage({ type, title, lang });
}
```

使用示例：
- `https://minglixuexi.com/api/og?type=bazi&title=八字排盤&lang=zh-TW`
- `https://minglixuexi.com/api/og?type=xingzuo&title=今日運勢&lang=zh-TW`

---

## 🌐 多语言配置

### 支持的语言

- **zh-TW**（繁体中文）：默认语言，URL无参数
- **zh-CN**（简体中文）：URL添加`?lang=zh-CN`
- **en**（英文）：URL添加`?lang=en`

### 语言切换

使用`app/[lang]/layout.tsx`中的语言切换组件，或创建自定义语言切换器：

```typescript
import { Language } from '@/types';

export function LanguageSwitcher({ currentLang, currentPath }: {
  currentLang: Language;
  currentPath: string;
}) {
  const getLangUrl = (lang: Language) => {
    if (lang === 'zh-TW') {
      return currentPath.replace(/\?lang=[^&]+/, '').replace(/&lang=[^&]+/, '');
    }
    const separator = currentPath.includes('?') ? '&' : '?';
    return `${currentPath}${separator}lang=${lang}`;
  };

  return (
    <div className="flex gap-2">
      <a href={getLangUrl('zh-TW')} className={currentLang === 'zh-TW' ? 'active' : ''}>繁體</a>
      <a href={getLangUrl('zh-CN')} className={currentLang === 'zh-CN' ? 'active' : ''}>简体</a>
      <a href={getLangUrl('en')} className={currentLang === 'en' ? 'active' : ''}>EN</a>
    </div>
  );
}
```

---

## 📝 最佳实践

### 1. URL命名规范

```
✅ 正确：/bazi-calculator, /zodiac-compatibility
❌ 错误：/BaziCalculator, /bazi_calculator, /bazi/calculator/advanced
```

### 2. Title命名规范

```
格式：主关键词 + 结果/痛点 + 年份/数字 + 情感词
示例："八字算命 - 專業排盤與運勢分析2026 | 命理學習"
```

### 3. Description命名规范

```
格式："手把手教你……已帮助1267位用户月赚xxxx，立即阅读→"
示例："提供專業八字算命服務，手把手教你如何八字算命。已幫助1267位用戶獲得準確預測，立即免費試用→"
```

### 4. 内部链接策略

每篇新文章必须锚文本外链到**3-8篇**老文章（用精确关键词做锚文本）

```typescript
// ✅ 正确
<a href="/bazi-calculator">八字排盤</a>
<a href="/zodiac-compatibility">生肖配對</a>

// ❌ 错误
<a href="/bazi-calculator">点击这里</a>
<a href="/zodiac-compatibility">查看更多</a>
```

### 5. 结构化数据优先级

必须包含的结构化数据：
1. **BreadcrumbList**（面包屑）
2. **Article**（文章页）
3. **FAQPage**（FAQ页）
4. **HowTo**（工具页）
5. **WebSite**（首页）
6. **Organization**（全站）

---

## 🎯 哥飞SEO铁律总结

1. **内容为王**：每篇文章至少1000字，原创内容
2. **快速上线**：先发布核心页面，再逐步完善
3. **内部链接**：每页3-8个内链，精确关键词锚文本
4. **结构化数据**：完整JSON-LD，Google富媒体展示
5. **OG优化**：1200x630px，动态生成更佳
6. **Sitemap自动**：自动生成，定期提交
7. **静态生成优先**：除必要动态页面外，全部使用ISR

---

## 🔍 常见问题

### Q: 如何验证SEO是否正确？

A: 使用以下工具：
1. Google Search Console（https://search.google.com/search-console）
2. Google Rich Results Test（https://search.google.com/test/rich-results）
3. PageSpeed Insights（https://pagespeed.web.dev/）
4. 内置`checkSeoStandards()`函数

### Q: 如何提交Sitemap？

A: 在Google Search Console中：
1. 选择网站属性
2. 左侧菜单选择"站点地图"
3. 输入sitemap URL：`https://minglixuexi.com/sitemap.xml`
4. 点击"提交"

### Q: 多语言如何避免重复内容？

A: 使用hreflang标签：
```typescript
alternates: {
  languages: {
    'zh-TW': 'https://minglixuexi.com/',
    'zh-CN': 'https://minglixuexi.com/?lang=zh-CN',
    'en': 'https://minglixuexi.com/?lang=en',
    'x-default': 'https://minglixuexi.com/',
  },
}
```

### Q: 如何生成动态OG图片？

A: 参考`lib/generateOgImage.ts`，创建API路由：
```typescript
// app/api/og/route.tsx
import { generateOgImage } from '@/lib/generateOgImage';

export const runtime = 'edge';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get('title') || '命理學習';
  const type = (searchParams.get('type') || 'default') as any;
  const lang = (searchParams.get('lang') || 'zh-TW') as any;

  return generateOgImage({ type, title, lang });
}
```

---

## 📚 参考资源

- **哥飞SEO公众号**：基于实战经验的搜索引擎优化指南
- **Google搜索中心**：https://developers.google.com/search
- **Schema.org**：https://schema.org/
- **Next.js SEO文档**：https://nextjs.org/docs/app/building-your-application/optimizing seo

---

## 🚀 立即开始

1. 安装依赖：`npm install`
2. 配置环境变量：创建`.env.local`
3. 准备字体文件：下载到`public/fonts/`
4. 启动开发服务器：`npm run dev`
5. 访问：http://localhost:3000

**祝您SEO成功！🎉**

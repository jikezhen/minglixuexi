import { ReactNode } from 'react';
import { Language } from '@/types';
import { HOME_SEO_CONFIG } from '@/lib/seoUtils';
import { generateSeoMetadata } from '@/components/SeoHead';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

/**
 * 哥飞式多语言布局
 *
 * 特性：
 * - 根据lang参数设置html lang属性
 * - 自动注入对应语言的SEO配置
 * - 支持语言切换（保留当前路径）
 * - 生成hreflang标签（Google推荐）
 *
 * 支持的语言：
 * - zh-TW：繁体中文（默认）
 * - zh-CN：简体中文
 * - en：英文
 */

interface LangLayoutProps {
  children: ReactNode;
  params: Promise<{
    lang: Language;
  }>;
}

/**
 * 生成元数据（哥飞式SEO优化）
 */
export async function generateMetadata({ params }: LangLayoutProps) {
  const { lang } = await params;

  // 获取首页SEO配置
  const seoConfig = HOME_SEO_CONFIG[lang];

  // 生成完整的元数据
  const metadata = generateSeoMetadata(
    {
      title: seoConfig.title,
      description: seoConfig.description,
      keywords: seoConfig.keywords,
      canonical: `https://minglixuexi.com${lang === 'zh-TW' ? '' : `?lang=${lang}`}`,
      alternateLanguages: {
        zh: `https://minglixuexi.com`,
        'zh-TW': `https://minglixuexi.com`,
        'zh-CN': `https://minglixuexi.com?lang=zh-CN`,
        'en': `https://minglixuexi.com?lang=en`,
      },
    },
    lang
  );

  return metadata;
}

/**
 * 多语言布局组件
 */
export default async function LangLayout({ children, params }: LangLayoutProps) {
  const { lang } = await params;

  // 语言名称映射
  const langNames: Record<Language, string> = {
    'zh-TW': '繁體中文',
    'zh-CN': '简体中文',
    'en': 'English',
  };

  // 语言切换路径生成器
  const getLangPath = (newLang: Language): string => {
    const currentPath = window?.location?.pathname || '/';
    const separator = currentPath.includes('?') ? '&' : '?';

    if (newLang === 'zh-TW') {
      // 默认语言，不需要lang参数
      return currentPath.replace(`?lang=${lang}`, '').replace(`&lang=${lang}`, '');
    }

    return `${currentPath}${separator}lang=${newLang}`;
  };

  return (
    <html lang={lang} className="scroll-smooth">
      <head>
        {/* 预连接到外部资源（哥飞式性能优化） */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* DNS预解析（哥飞推荐） */}
        <link rel="dns-prefetch" href="//minglixuexi.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* 主题色（哥飞式移动端优化） */}
        <meta name="theme-color" content="#667eea" />
        <meta name="msapplication-TileColor" content="#667eea" />

        {/* 视口设置（哥飞式移动端优化） */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />

        {/* 作者和版权 */}
        <meta name="author" content="命理學習" />
        <meta name="copyright" content="© 2026 命理學習. All rights reserved." />

        {/* 验证标签（可选，用于搜索引擎站长工具） */}
        <meta
          name="google-site-verification"
          content={process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || ''}
        />
        <meta
          name="baidu-site-verification"
          content={process.env.NEXT_PUBLIC_BAIDU_SITE_VERIFICATION || ''}
        />
        <meta
          name="msvalidate.01"
          content={process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || ''}
        />
      </head>

      <body className="min-h-screen bg-gray-50 font-sans antialiased">
        {/* 语言切换栏（哥飞式设计） */}
        <div className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white py-2 px-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
            {/* 当前语言显示 */}
            <div className="flex items-center gap-2">
              <span className="opacity-80">🌐</span>
              <span className="font-medium">{langNames[lang]}</span>
            </div>

            {/* 语言切换链接 */}
            <nav className="flex gap-4" aria-label="Language switcher">
              <a
                href={lang === 'zh-TW' ? '/' : '/?lang=zh-TW'}
                className={`hover:underline transition-colors ${
                  lang === 'zh-TW' ? 'font-bold text-yellow-300' : 'opacity-80'
                }`}
              >
                繁體
              </a>
              <a
                href="/?lang=zh-CN"
                className={`hover:underline transition-colors ${
                  lang === 'zh-CN' ? 'font-bold text-yellow-300' : 'opacity-80'
                }`}
              >
                简体
              </a>
              <a
                href="/?lang=en"
                className={`hover:underline transition-colors ${
                  lang === 'en' ? 'font-bold text-yellow-300' : 'opacity-80'
                }`}
              >
                EN
              </a>
            </nav>
          </div>
        </div>

        {/* 主导航 */}
        <Navigation lang={lang} />

        {/* 主内容区域 */}
        <main className="min-h-screen">{children}</main>

        {/* 页脚 */}
        <Footer lang={lang} />

        {/* 返回顶部按钮（哥飞式用户体验优化） */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 bg-purple-600 text-white p-3 rounded-full shadow-lg hover:bg-purple-700 transition-colors z-50"
          aria-label="返回顶部"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>

        {/* Google Analytics（哥飞推荐） */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
                `,
              }}
            />
          </>
        )}
      </body>
    </html>
  );
}

// ==================== hreflang标签生成（哥飞铁律）====================

/**
 * hreflang标签说明：
 *
 * hreflang标签告诉搜索引擎页面的语言版本，帮助搜索引擎：
 * 1. 向正确语言的用户显示正确语言的页面
 * 2. 避免重复内容惩罚
 * 3. 提升国际SEO效果
 *
 * 使用方式：
 * - 在每个页面的<head>中添加hreflang标签
 * - 指向所有语言版本的URL
 * - 使用x-default指定默认语言版本
 *
 * 示例：
 * ```html
 * <link rel="alternate" hreflang="zh-TW" href="https://minglixuexi.com/" />
 * <link rel="alternate" hreflang="zh-CN" href="https://minglixuexi.com/?lang=zh-CN" />
 * <link rel="alternate" hreflang="en" href="https://minglixuexi.com/?lang=en" />
 * <link rel="alternate" hreflang="x-default" href="https://minglixuexi.com/" />
 * ```
 *
 * Next.js中使用metadata.alternates自动生成：
 * ```tsx
 * export async function generateMetadata({ params }) {
 *   return {
 *     alternates: {
 *       languages: {
 *         'zh-TW': 'https://minglixuexi.com/',
 *         'zh-CN': 'https://minglixuexi.com/?lang=zh-CN',
 *         'en': 'https://minglixuexi.com/?lang=en',
 *         'x-default': 'https://minglixuexi.com/',
 *       },
 *     },
 *   };
 * }
 * ```
 */

// ==================== 多语言路由配置（哥飞推荐）====================

/**
 * 多语言路由配置说明：
 *
 * Next.js 13+支持多种多语言路由方式：
 *
 * 1. **子路径方式**（推荐）：
 *    - /zh-TW/about, /zh-CN/about, /en/about
 *    - 优点：URL清晰，SEO友好
 *    - 缺点：URL较长
 *
 * 2. **查询参数方式**（当前使用）：
 *    - /about?lang=zh-TW, /about?lang=zh-CN
 *    - 优点：实现简单，URL简短
 *    - 缺点：SEO略差于子路径方式
 *
 * 3. **子域名方式**（不推荐）：
 *    - zh-TW.minglixuexi.com, zh-CN.minglixuexi.com
 *    - 优点：完全隔离
 *    - 缺点：需要多个SSL证书，维护成本高
 *
 * 哥飞建议：
 * - 对于新站，使用子路径方式
 * - 对于现有站，可使用查询参数方式
 * - 确保所有语言版本都有正确的hreflang标签
 */

// ==================== 语言切换组件（可复用）====================

/**
 * 语言切换组件示例（可用于任何页面）
 *
 * ```tsx
 * import { Language } from '@/types';
 *
 * interface LanguageSwitcherProps {
 *   currentLang: Language;
 *   currentPath: string;
 * }
 *
 * export function LanguageSwitcher({ currentLang, currentPath }: LanguageSwitcherProps) {
 *   const languages: { code: Language; name: string; flag: string }[] = [
 *     { code: 'zh-TW', name: '繁體中文', flag: '🇹🇼' },
 *     { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' },
 *     { code: 'en', name: 'English', flag: '🇺🇸' },
 *   ];
 *
 *   const getLangUrl = (langCode: Language) => {
 *     if (langCode === 'zh-TW') {
 *       return currentPath.replace(/\\?lang=[^&]+/, '').replace(/&lang=[^&]+/, '');
 *     }
 *     const separator = currentPath.includes('?') ? '&' : '?';
 *     return `${currentPath}${separator}lang=${langCode}`;
 *   };
 *
 *   return (
 *     <div className="flex gap-2">
 *       {languages.map((lang) => (
 *         <a
 *           key={lang.code}
 *           href={getLangUrl(lang.code)}
 *           className={`px-3 py-1 rounded ${
 *             currentLang === lang.code
 *               ? 'bg-purple-600 text-white'
 *               : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
 *           }`}
 *         >
 *           <span className="mr-1">{lang.flag}</span>
 *           {lang.name}
 *         </a>
 *       ))}
 *     </div>
 *   );
 * }
 * ```
 */

// ==================== 多语言内容配置（哥飞推荐）====================

/**
 * 多语言内容配置示例：
 *
 * ```typescript
 * // lib/i18n.ts
 * import { Language } from '@/types';
 *
 * export const translations = {
 *   nav: {
 *     home: {
 *       'zh-TW': '首頁',
 *       'zh-CN': '首页',
 *       'en': 'Home',
 *     },
 *     bazi: {
 *       'zh-TW': '八字算命',
 *       'zh-CN': '八字算命',
 *       'en': 'Bazi Fortune Telling',
 *     },
 *     // ...更多翻译
 *   },
 *   footer: {
 *     about: {
 *       'zh-TW': '關於我們',
 *       'zh-CN': '关于我们',
 *       'en': 'About Us',
 *     },
 *     // ...更多翻译
 *   },
 * };
 *
 * export function t(key: string, lang: Language = 'zh-TW'): string {
 *   const keys = key.split('.');
 *   let value: any = translations;
 *
 *   for (const k of keys) {
 *     value = value[k];
 *     if (!value) return key;
 *   }
 *
 *   return value[lang] || value['zh-TW'] || key;
 * }
 *
 * // 使用示例
 * // <h1>{t('nav.home', lang)}</h1>
 * ```
 */

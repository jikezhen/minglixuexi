import type { Metadata, Viewport } from 'next';
import { Noto_Sans_TC, Noto_Sans_SC, Noto_Serif_TC, Inter } from 'next/font/google';
import './globals.css';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { generateWebSiteJsonLd, generateOrganizationJsonLd } from '@/components/SeoHead';

// 字体配置（预加载优化）
const notoSansTC = Noto_Sans_TC({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-noto-tc',
  display: 'swap',
  preload: true,
});

const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-noto-sc',
  display: 'swap',
  preload: false, // 简体按需加载
});

const notoSerifTC = Noto_Serif_TC({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-serif-tc',
  display: 'swap',
  preload: false,
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
  preload: false, // 英文按需加载
});

// 哥飞SEO优化：站点元数据
const siteConfig = {
  name: '命理學習',
  alternateName: 'Mingli Learning',
  description: '提供免費AI八字排盤、每日星座生肖運勢、周公解夢、寶寶起名建議、黃歷擇吉、風水知識，是台灣香港最受歡迎的命理學習平台。立即算命，解鎖未來運勢！',
  url: 'https://minglixuexi.com',
  ogImage: 'https://minglixuexi.com/og-template.png',
};

// SEO 元数据
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: '命理學習 - 專業八字算命、星座運勢、風水布局、AI解夢起名 | minglixuexi.com',
    template: '%s | 命理學習',
  },
  description: siteConfig.description,
  keywords: [
    '八字算命',
    '免費排盤',
    '星座運勢',
    '每日運勢',
    '風水布局',
    '周公解夢',
    'AI解夢',
    '寶寶起名',
    '姓名學',
    '黃曆',
    '農曆',
    '生肖',
    '星座',
    '塔羅',
    '命理',
    '風水',
    '台灣算命',
    '香港算命',
    '免費算命',
  ].join(', '),
  authors: [{ name: '命理學習', url: siteConfig.url }],
  creator: '命理學習',
  publisher: '命理學習',

  // Open Graph
  openGraph: {
    type: 'website',
    locale: 'zh-TW',
    alternateLocale: ['zh-CN', 'en'],
    siteName: siteConfig.name,
    title: '命理學習 - 專業八字算命、星座運勢、風水布局、AI解夢起名',
    description: siteConfig.description,
    url: siteConfig.url,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: '命理學習 - 專業八字算命、星座運勢、風水布局、AI解夢起名',
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: '@minglixuexi',
    site: '@minglixuexi',
  },

  // 应用元数据
  applicationName: siteConfig.name,
  category: '命理 風水 八字 星座',

  // 机器人指令
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // 验证
  verification: {
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },

  // 图标
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },

  // 清单
  manifest: '/manifest.json',
};

// Viewport 配置（确保 CLS ≤ 0.1）
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f19c1c' },
    { media: '(prefers-color-scheme: dark)', color: '#1f2937' },
  ],
  colorScheme: 'light dark',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-Hant"
      className={`${notoSansTC.variable} ${notoSansSC.variable} ${notoSerifTC.variable} ${inter.variable}`}
    >
      <head>
        {/* ========== 哥飞2025性能优化 ========== */}

        {/* 1. DNS预解析 + Preconnect（减少TTFB，目标<120ms） */}
        <link rel="dns-prefetch" href="//cdn.minglixuexi.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//stats.g.doubleclick.net" />
        <link rel="dns-prefetch" href="//connect.facebook.net" />

        {/* 2. Preconnect（提前建立连接，减少LCP） */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.minglixuexi.com" crossOrigin="anonymous" />

        {/* 3. 预加载关键字体（哥飞铁律：font-display: swap避免FOIT） */}
        <link
          rel="preload"
          href="https://fonts.gstatic.com/s/notosanstc/v23/-nFkOG829OofY2GzKYNM0uwWg.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        {/* 4. 预加载关键CSS（首屏样式，提升FCP） */}
        <link rel="preload" href="/globals.css" as="style" />

        {/* 5. 预加载关键资源（首屏图片，fetchpriority="high"） */}
        <link rel="preload" href="/og-template.png" as="image" fetchPriority="high" />

        {/* 6. Cloudflare CDN预连接（哥飞推荐：TTFB<80ms） */}
        <link rel="preconnect" href="https://cloudflare.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//cloudflare.com" />

        {/* ========== 结构化数据（Schema.org） ========== */}
        {generateWebSiteJsonLd('zh-TW')}
        {generateOrganizationJsonLd('zh-TW')}

        {/* 额外的SEO标签 */}
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="命理學習" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* 站点搜索 */}
        <link
          rel="search"
          type="application/opensearchdescription+xml"
          title="命理學習"
          href="/opensearch.xml"
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <Navigation lang="zh-TW" />
        <main className="flex-1">{children}</main>
        <Footer lang="zh-TW" />
      </body>
    </html>
  );
}

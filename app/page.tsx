import { Metadata } from 'next';
import Link from 'next/link';
import { generateBreadcrumbJsonLd, generateArticleJsonLd } from '@/components/SeoHead';

// 静态生成配置
export const dynamic = 'force-static';
export const revalidate = 86400; // ISR: 每天重新生成

// 哥飞SEO优化：首页元数据
export async function generateMetadata(): Promise<Metadata> {
  const title = '命理學習 - 專業八字算命、星座運勢、風水布局、AI解夢起名 | minglixuexi.com';
  const description = '提供免費AI八字排盤、每日星座生肖運勢、周公解夢、寶寶起名建議、黃歷擇吉、風水知識，是台灣香港最受歡迎的命理學習平台。立即算命，解鎖未來運勢！';

  return {
    title,
    description,
    keywords: [
      '八字算命',
      '免費排盤',
      '星座運勢',
      '每日運勢',
      '風水布局',
      '周公解夢',
      'AI解夢',
      '寶寶起名',
      '黃曆',
      '生肖運勢',
      '塔羅牌',
      '命理學習',
      '台灣算命',
      '香港算命',
    ].join(', '),
    openGraph: {
      title,
      description,
      url: 'https://minglixuexi.com',
      siteName: '命理學習',
      locale: 'zh-TW',
      type: 'website',
      images: [
        {
          url: 'https://minglixuexi.com/og-home.png',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://minglixuexi.com/og-home.png'],
    },
    alternates: {
      canonical: 'https://minglixuexi.com',
      languages: {
        'zh-TW': 'https://minglixuexi.com',
        'zh-CN': 'https://minglixuexi.com?lang=zh-CN',
        'en': 'https://minglixuexi.com?lang=en',
      },
    },
  };
}

// 热门工具数据
const hotTools = [
  {
    id: 'bazi-calculator',
    title: '八字排盤',
    description: 'AI智能排盤，精準分析八字命理',
    icon: '📊',
    href: '/bazi/calculator',
    color: 'from-amber-500 to-orange-500',
    popular: true,
    free: true,
  },
  {
    id: 'horoscope-daily',
    title: '今日運勢',
    description: '12星座今日運勢免費查詢',
    icon: '⭐',
    href: '/horoscope/daily',
    color: 'from-purple-500 to-pink-500',
    popular: true,
    free: true,
  },
  {
    id: 'dream-interpreter',
    title: 'AI解夢',
    description: '智能解析夢境含義',
    icon: '💭',
    href: '/dream',
    color: 'from-blue-500 to-cyan-500',
    popular: true,
    free: true,
  },
  {
    id: 'baby-naming',
    title: '寶寶起名',
    description: '專業姓名學分析，吉名推薦',
    icon: '👶',
    href: '/naming',
    color: 'from-pink-500 to-rose-500',
    popular: false,
    free: true,
  },
  {
    id: 'zodiac-fortune',
    title: '生肖運勢',
    description: '12生肖2025運勢預測',
    icon: '🐲',
    href: '/zodiac',
    color: 'from-yellow-500 to-amber-500',
    popular: true,
    free: true,
  },
  {
    id: 'calendar',
    title: '黃曆查詢',
    description: '農曆黃曆每日吉時查詢',
    icon: '📅',
    href: '/calendar',
    color: 'from-green-500 to-emerald-500',
    popular: false,
    free: true,
  },
  {
    id: 'bazi-fortune',
    title: '八字算命',
    description: '專業命理師AI解讀',
    icon: '🔮',
    href: '/bazi/fortune',
    color: 'from-indigo-500 to-purple-500',
    popular: true,
    free: false,
  },
  {
    id: 'fengshui-home',
    title: '家居風水',
    description: '打造吉祥居家風水布局',
    icon: '🏠',
    href: '/fengshui/home',
    color: 'from-teal-500 to-cyan-500',
    popular: false,
    free: true,
  },
];

// 最新文章数据
const latestArticles = [
  {
    id: '1',
    slug: 'bazi-basics-guide',
    title: '八字入門：從基礎開始學習命理',
    excerpt: '想學習八字命理嗎？這篇文章將帶你了解八字的基本概念，包括天干地支、五行生剋等核心知識...',
    category: '八字命理',
    categoryHref: '/bazi',
    image: '/images/articles/bazi-basics.jpg',
    date: '2025-01-10',
    readTime: '8 分鐘',
  },
  {
    id: '2',
    slug: '2025-zodiac-fortune',
    title: '2025蛇年12生肖運勢完整解析',
    excerpt: '2025乙巳蛇年到來，你的生肖運勢如何？事業、財運、愛情、健康全方位預測...',
    category: '生肖運勢',
    categoryHref: '/zodiac',
    image: '/images/articles/zodiac-2025.jpg',
    date: '2025-01-08',
    readTime: '12 分鐘',
  },
  {
    id: '3',
    slug: 'fengshui-bedroom-tips',
    title: '臥室風水佈局：提升運勢的5個秘訣',
    excerpt: '臥室風水影響睡眠品質和整體運勢。掌握這些風水佈局技巧，讓你每天都有好運...',
    category: '風水知識',
    categoryHref: '/fengshui',
    image: '/images/articles/bedroom-fengshui.jpg',
    date: '2025-01-05',
    readTime: '6 分鐘',
  },
  {
    id: '4',
    slug: 'daily-fortune-20250112',
    title: '今日運勢：2025年1月12日十二星座指南',
    excerpt: '今天的運勢如何？愛情、事業、財運全方位分析，讓你提前掌握機會...',
    category: '星座運勢',
    categoryHref: '/horoscope',
    image: '/images/articles/daily-horoscope.jpg',
    date: '2025-01-12',
    readTime: '5 分鐘',
  },
  {
    id: '5',
    slug: 'dream-meaning-snake',
    title: '夢見蛇是什麼意思？周公解夢詳細解析',
    excerpt: '夢見蛇是好是壞？不同情境下夢蛇的含義各有不同，讓AI為你詳細解析...',
    category: '解夢',
    categoryHref: '/dream',
    image: '/images/articles/dream-snake.jpg',
    date: '2025-01-03',
    readTime: '7 分鐘',
  },
  {
    id: '6',
    slug: 'naming-principles',
    title: '寶寶起名原則：這些禁忌一定要知道',
    excerpt: '給寶寶起名是父母的重要任務。了解起名的原則和禁忌，取個吉名伴隨一生...',
    category: '起名知識',
    categoryHref: '/naming',
    image: '/images/articles/naming-baby.jpg',
    date: '2025-01-01',
    readTime: '10 分鐘',
  },
];

// SEO关键词列表
const seoKeywords = [
  { keyword: '八字算命', href: '/bazi/fortune' },
  { keyword: '免費排盤', href: '/bazi/calculator' },
  { keyword: '星座運勢', href: '/horoscope/daily' },
  { keyword: '生肖運勢', href: '/zodiac' },
  { keyword: '風水布局', href: '/fengshui/home' },
  { keyword: '周公解夢', href: '/dream' },
  { keyword: 'AI解夢', href: '/dream' },
  { keyword: '寶寶起名', href: '/naming' },
  { keyword: '姓名學', href: '/naming' },
  { keyword: '黃曆查詢', href: '/calendar' },
  { keyword: '每日運勢', href: '/daily' },
  { keyword: '塔羅牌', href: '/tarot' },
];

export default function HomePage() {
  // 生成面包屑结构化数据
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: '首頁', item: 'https://minglixuexi.com' },
  ]);

  return (
    <>
      {breadcrumbJsonLd}

      {/* 英雄区 */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900 overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-500 rounded-full filter blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container-custom relative pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="max-w-4xl mx-auto text-center">
            {/* 徽章 */}
            <div className="inline-flex items-center space-x-2 bg-white dark:bg-dark-800 px-4 py-2 rounded-full shadow-soft mb-6 animate-fade-in">
              <span className="text-lg">🎉</span>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                台灣香港最受歡迎的命理學習平台
              </span>
            </div>

            {/* 标题 */}
            <h1 className="text-hero md:text-6xl font-bold text-gray-900 dark:text-white mb-6 animate-slide-up">
              <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                命理學習
              </span>
              <br />
              專業八字算命、星座運勢、風水布局
            </h1>

            {/* 描述 */}
            <p className="text-body-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto animate-slide-up">
              提供免費AI八字排盤、每日星座生肖運勢、周公解夢、寶寶起名建議、黃歷擇吉、風水知識。
              立即算命，解鎖你的未來運勢！
            </p>

            {/* CTA按钮 */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slide-up">
              <Link
                href="/bazi/calculator"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-semibold rounded-xl shadow-medium hover:shadow-strong transition-all duration-300 transform hover:-translate-y-0.5"
              >
                免費八字排盤
              </Link>
              <Link
                href="/horoscope/daily"
                className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-dark-800 hover:bg-gray-50 dark:hover:bg-dark-700 text-gray-900 dark:text-white font-semibold rounded-xl border border-gray-200 dark:border-dark-700 shadow-soft hover:shadow-medium transition-all duration-300"
              >
                查看今日運勢
              </Link>
            </div>

            {/* 统计数据 */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto animate-scale-in">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary-600 dark:text-primary-400">
                  100萬+
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  使用人次
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-accent-600 dark:text-accent-400">
                  4.9/5
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  用戶評分
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary-600 dark:text-primary-400">
                  24/7
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  服務支持
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 热门工具区 */}
      <section className="section bg-white dark:bg-dark-900">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-h2 md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              熱門命理工具
            </h2>
            <p className="text-body text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              專業AI驅動的命理工具，免費使用，精準分析
            </p>
          </div>

          <div className="tools-grid">
            {hotTools.map((tool) => (
              <Link
                key={tool.id}
                href={tool.href}
                className="group card card-hover p-6 relative overflow-hidden"
              >
                {/* 背景渐变 */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                {/* 图标 */}
                <div className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {tool.icon}
                </div>

                {/* 徽章 */}
                <div className="relative flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {tool.title}
                  </h3>
                  <div className="flex gap-2">
                    {tool.popular && (
                      <span className="badge bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-400">
                        熱門
                      </span>
                    )}
                    {tool.free && (
                      <span className="badge bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                        免費
                      </span>
                    )}
                  </div>
                </div>

                {/* 描述 */}
                <p className="relative text-body-sm text-gray-600 dark:text-gray-400 mb-4">
                  {tool.description}
                </p>

                {/* 箭头 */}
                <div className="relative flex items-center text-primary-600 dark:text-primary-400 font-medium text-sm">
                  立即使用
                  <svg
                    className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 最新文章区 */}
      <section className="section bg-gray-50 dark:bg-dark-800">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-h2 font-bold text-gray-900 dark:text-white mb-2">
                最新命理文章
              </h2>
              <p className="text-body text-gray-600 dark:text-gray-400">
                專業命理師原創內容，深度解析命理知識
              </p>
            </div>
            <Link
              href="/articles"
              className="hidden md:inline-flex items-center text-primary-600 dark:text-primary-400 font-medium hover:underline"
            >
              查看全部
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>

          <div className="articles-grid">
            {latestArticles.map((article) => (
              <article key={article.id} className="card card-hover overflow-hidden">
                {/* 图片 */}
                <Link href={`/articles/${article.slug}`} className="block aspect-video bg-gradient-to-br from-primary-100 to-accent-100 dark:from-dark-700 dark:to-dark-600 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-6xl">
                    {article.category === '八字命理' && '📊'}
                    {article.category === '生肖運勢' && '🐲'}
                    {article.category === '風水知識' && '🏠'}
                    {article.category === '星座運勢' && '⭐'}
                    {article.category === '解夢' && '💭'}
                    {article.category === '起名知識' && '👶'}
                  </div>
                </Link>

                {/* 内容 */}
                <div className="p-6">
                  {/* 分类 */}
                  <Link
                    href={article.categoryHref}
                    className="inline-block tag mb-3 hover:opacity-80 transition-opacity"
                  >
                    {article.category}
                  </Link>

                  {/* 标题 */}
                  <Link href={`/articles/${article.slug}`}>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>

                  {/* 摘要 */}
                  <p className="text-body-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {article.excerpt}
                  </p>

                  {/* 元数据 */}
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500">
                    <div className="flex items-center space-x-2">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <span>{new Date(article.date).toLocaleDateString('zh-TW')}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* 移动端查看全部 */}
          <div className="mt-8 text-center md:hidden">
            <Link
              href="/articles"
              className="inline-flex items-center px-6 py-3 bg-white dark:bg-dark-800 hover:bg-gray-50 dark:hover:bg-dark-700 text-gray-900 dark:text-white font-semibold rounded-lg border border-gray-200 dark:border-dark-700 transition-colors"
            >
              查看全部文章
              <svg
                className="w-4 h-4 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 快速导航区 */}
      <section className="section bg-white dark:bg-dark-900">
        <div className="container-custom">
          <h2 className="text-h2 font-bold text-gray-900 dark:text-white mb-8 text-center">
            命理分類導航
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { title: '八字算命', href: '/bazi', icon: '📊', color: 'from-amber-500 to-orange-500' },
              { title: '星座運勢', href: '/horoscope', icon: '⭐', color: 'from-purple-500 to-pink-500' },
              { title: '風水布局', href: '/fengshui', icon: '🏠', color: 'from-teal-500 to-cyan-500' },
              { title: '生肖運勢', href: '/zodiac', icon: '🐲', color: 'from-yellow-500 to-amber-500' },
              { title: '解夢', href: '/dream', icon: '💭', color: 'from-blue-500 to-indigo-500' },
              { title: '起名', href: '/naming', icon: '👶', color: 'from-pink-500 to-rose-500' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative p-6 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-800 dark:to-dark-700 hover:shadow-medium transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <div className={`inline-flex w-16 h-16 rounded-xl bg-gradient-to-br ${item.color} items-center justify-center text-3xl mb-3 group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEO关键词区（内部链接优化） */}
      <section className="section bg-gray-50 dark:bg-dark-800">
        <div className="container-custom">
          <h2 className="text-h2 font-bold text-gray-900 dark:text-white mb-8 text-center">
            熱門關鍵詞
          </h2>

          <div className="flex flex-wrap gap-3 justify-center">
            {seoKeywords.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 bg-white dark:bg-dark-700 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 rounded-full border border-gray-200 dark:border-dark-600 transition-colors text-sm font-medium"
              >
                {item.keyword}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA区 */}
      <section className="section bg-gradient-to-br from-primary-600 to-accent-600 relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container-custom relative text-center">
          <h2 className="text-h2 md:text-4xl font-bold text-white mb-4">
            開始探索你的命運
          </h2>
          <p className="text-body-xl text-white/90 mb-8 max-w-2xl mx-auto">
            免費使用我們的AI命理工具，獲得專業的命理分析和指導
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/bazi/calculator"
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-50 text-primary-600 font-semibold rounded-xl shadow-medium hover:shadow-strong transition-all duration-300"
            >
              免費八字排盤
            </Link>
            <Link
              href="/horoscope/daily"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border-2 border-white/30 transition-all duration-300"
            >
              查看運勢
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

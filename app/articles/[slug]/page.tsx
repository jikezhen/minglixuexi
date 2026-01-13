import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateBreadcrumbJsonLd, generateArticleJsonLd } from '@/components/SeoHead';

// 示例文章数据（实际应从数据库或CMS获取）
const articles = [
  {
    slug: 'bazi-basics-guide',
    title: '八字入門：從基礎開始學習命理',
    description: '想學習八字命理嗎？這篇文章將帶你了解八字的基本概念，包括天干地支、五行生剋等核心知識。',
    content: '',
    category: '八字命理',
    author: '命理學習',
    publishDate: '2025-01-10',
    modifyDate: '2025-01-10',
    image: 'https://minglixuexi.com/images/articles/bazi-basics.jpg',
  },
  {
    slug: '2025-zodiac-fortune',
    title: '2025蛇年12生肖運勢完整解析',
    description: '2025乙巳蛇年到來，你的生肖運勢如何？事業、財運、愛情、健康全方位預測。',
    content: '',
    category: '生肖運勢',
    author: '命理學習',
    publishDate: '2025-01-08',
    modifyDate: '2025-01-08',
    image: 'https://minglixuexi.com/images/articles/zodiac-2025.jpg',
  },
  {
    slug: 'fengshui-bedroom-tips',
    title: '臥室風水佈局：提升運勢的5個秘訣',
    description: '臥室風水影響睡眠品質和整體運勢。掌握這些風水佈局技巧，讓你每天都有好運。',
    content: '',
    category: '風水知識',
    author: '命理學習',
    publishDate: '2025-01-05',
    modifyDate: '2025-01-05',
    image: 'https://minglixuexi.com/images/articles/bedroom-fengshui.jpg',
  },
  {
    slug: 'daily-fortune-20250112',
    title: '今日運勢：2025年1月12日十二星座指南',
    description: '今天的運勢如何？愛情、事業、財運全方位分析，讓你提前掌握機會。',
    content: '',
    category: '星座運勢',
    author: '命理學習',
    publishDate: '2025-01-12',
    modifyDate: '2025-01-12',
    image: 'https://minglixuexi.com/images/articles/daily-horoscope.jpg',
  },
  {
    slug: 'dream-meaning-snake',
    title: '夢見蛇是什麼意思？周公解夢詳細解析',
    description: '夢見蛇是好是壞？不同情境下夢蛇的含義各有不同，讓AI為你詳細解析。',
    content: '',
    category: '解夢',
    author: '命理學習',
    publishDate: '2025-01-03',
    modifyDate: '2025-01-03',
    image: 'https://minglixuexi.com/images/articles/dream-snake.jpg',
  },
  {
    slug: 'naming-principles',
    title: '寶寶起名原則：這些禁忌一定要知道',
    description: '給寶寶起名是父母的重要任務。了解起名的原則和禁忌，取個吉名伴隨一生。',
    content: '',
    category: '起名知識',
    author: '命理學習',
    publishDate: '2025-01-01',
    modifyDate: '2025-01-01',
    image: 'https://minglixuexi.com/images/articles/naming-baby.jpg',
  },
];

// 静态生成配置
export const dynamic = 'force-static';
export const revalidate = 2592000; // 每月重新生成

// 生成静态参数
export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

// 生成元数据
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: '找不到文章',
    };
  }

  const title = `${article.title} | 命理學習`;
  const description = article.description;

  return {
    title,
    description,
    keywords: [
      article.category,
      '命理學習',
      '命理知識',
      '算命',
    ].join(', '),
    openGraph: {
      title,
      description,
      url: `https://minglixuexi.com/articles/${article.slug}`,
      siteName: '命理學習',
      locale: 'zh-TW',
      type: 'article',
      publishedTime: article.publishDate,
      modifiedTime: article.modifyDate,
      authors: [article.author],
      images: [
        {
          url: article.image,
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
      images: [article.image],
    },
    alternates: {
      canonical: `https://minglixuexi.com/articles/${article.slug}`,
      languages: {
        'zh-TW': `https://minglixuexi.com/articles/${article.slug}`,
        'zh-CN': `https://minglixuexi.com/articles/${article.slug}?lang=zh-CN`,
        'en': `https://minglixuexi.com/articles/${article.slug}?lang=en`,
      },
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articles
    .filter((a) => a.slug !== article.slug && a.category === article.category)
    .slice(0, 3);

  // 生成面包屑结构化数据
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: '首頁', item: 'https://minglixuexi.com' },
    { name: '文章', item: 'https://minglixuexi.com/articles' },
    { name: article.title, item: `https://minglixuexi.com/articles/${article.slug}` },
  ]);

  // 生成文章结构化数据
  const articleJsonLd = generateArticleJsonLd(
    {
      title: article.title,
      description: article.description,
      publishDate: article.publishDate,
      modifiedDate: article.modifyDate,
      authorName: article.author,
      image: article.image,
      url: `https://minglixuexi.com/articles/${article.slug}`,
    },
    'zh-TW'
  );

  return (
    <>
      {breadcrumbJsonLd}
      {articleJsonLd}

      {/* 文章头部 */}
      <article className="bg-white dark:bg-dark-900 section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {/* 面包屑 */}
            <nav className="breadcrumb mb-8" aria-label="面包屑">
              <Link href="/" className="breadcrumb-item">首頁</Link>
              <span className="breadcrumb-separator">/</span>
              <Link href="/articles" className="breadcrumb-item">文章</Link>
              <span className="breadcrumb-separator">/</span>
              <span className="text-gray-900 dark:text-white">{article.title}</span>
            </nav>

            {/* 分类标签 */}
            <Link
              href={`/${article.category === '八字命理' ? 'bazi' : article.category === '風水知識' ? 'fengshui' : 'articles'}`}
              className="inline-block tag mb-4"
            >
              {article.category}
            </Link>

            {/* 标题 */}
            <h1 className="text-h1 md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {article.title}
            </h1>

            {/* 元数据 */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-8 pb-8 border-b border-gray-200 dark:border-dark-700">
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>{article.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <time dateTime={article.publishDate}>
                  {new Date(article.publishDate).toLocaleDateString('zh-TW', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>8 分鐘閱讀</span>
              </div>
            </div>

            {/* 文章图片 */}
            <div className="aspect-video bg-gradient-to-br from-primary-100 to-accent-100 dark:from-dark-700 dark:to-dark-600 rounded-xl overflow-hidden mb-8">
              <div className="w-full h-full flex items-center justify-center text-8xl">
                {article.category === '八字命理' && '📊'}
                {article.category === '生肖運勢' && '🐲'}
                {article.category === '風水知識' && '🏠'}
                {article.category === '星座運勢' && '⭐'}
                {article.category === '解夢' && '💭'}
                {article.category === '起名知識' && '👶'}
              </div>
            </div>

            {/* 文章摘要 */}
            <p className="text-body-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
              {article.description}
            </p>

            {/* 文章内容 */}
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                這是一篇示例文章。實際內容將從數據庫或CMS中獲取。以下是文章結構示例：
              </p>

              <h2 className="text-h2 font-bold text-gray-900 dark:text-white mt-12 mb-4">
                什麼是八字命理？
              </h2>
              <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                八字，又稱四柱，是中国傳統命理學的重要組成部分。它根據一個人的出生年、月、日、時，排成天干地支的組合，通過五行生剋、沖合等關係，分析一個人的人生運勢。
              </p>

              <h2 className="text-h2 font-bold text-gray-900 dark:text-white mt-12 mb-4">
                天干地支的基本知識
              </h2>
              <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                天干有十個：甲、乙、丙、丁、戊、己、庚、辛、壬、癸。地支有十二個：子、丑、寅、卯、辰、巳、午、未、申、酉、戌、亥。
              </p>

              <h2 className="text-h2 font-bold text-gray-900 dark:text-white mt-12 mb-4">
                五行生剋關係
              </h2>
              <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                五行包括金、木、水、火、土。它們之間存在相生相剋的關係：金生水、水生木、木生火、火生土、土生金；金剋木、木剋土、土剋水、水剋火、火剋金。
              </p>

              <h2 className="text-h2 font-bold text-gray-900 dark:text-white mt-12 mb-4">
                如何學習八字？
              </h2>
              <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                學習八字需要掌握以下內容：
              </p>

              <ul className="list-disc list-inside space-y-2 text-body text-gray-700 dark:text-gray-300 mb-6">
                <li>熟記天干地支</li>
                <li>理解五行生剋</li>
                <li>學會排八字</li>
                <li>掌握十神關係</li>
                <li>分析格局用神</li>
              </ul>

              <h2 className="text-h2 font-bold text-gray-900 dark:text-white mt-12 mb-4">
                八字的應用
              </h2>
              <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                八字命理可以應用在多個方面：
              </p>

              <ul className="list-disc list-inside space-y-2 text-body text-gray-700 dark:text-gray-300 mb-6">
                <li>性格分析</li>
                <li>事業選擇</li>
                <li>婚姻配對</li>
                <li>流年運勢</li>
                <li>命名改名</li>
              </ul>

              <h2 className="text-h2 font-bold text-gray-900 dark:text-white mt-12 mb-4">
                免費八字排盤工具
              </h2>
              <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                想要了解自己的八字命理嗎？我們提供免費的AI八字排盤工具，只需輸入你的出生時間，即可獲得專業的八字分析。
              </p>

              <div className="my-8">
                <Link
                  href="/bazi/calculator"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-semibold rounded-xl shadow-medium hover:shadow-strong transition-all duration-300"
                >
                  免費八字排盤
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              <h2 className="text-h2 font-bold text-gray-900 dark:text-white mt-12 mb-4">
                總結
              </h2>
              <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                八字命理是一門深奧的學問，需要長時間的學習和實踐才能掌握。希望這篇文章能幫助你入門八字命理。如果你想深入了解，建議尋找專業的命理師指導，或者使用我們的AI八字排盤工具開始你的學習之旅。
              </p>
            </div>

            {/* 文章标签 */}
            <div className="mt-12 pt-8 border-t border-gray-200 dark:border-dark-700">
              <div className="flex flex-wrap gap-2">
                {['八字', '命理入門', '天干地支', '五行', '算命'].map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    className="px-3 py-1 bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* 相关文章 */}
      {relatedArticles.length > 0 && (
        <section className="section bg-gray-50 dark:bg-dark-800">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-h2 font-bold text-gray-900 dark:text-white mb-8">
                相關文章
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                {relatedArticles.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/articles/${related.slug}`}
                    className="card card-hover overflow-hidden"
                  >
                    <div className="aspect-[16/9] bg-gradient-to-br from-primary-100 to-accent-100 dark:from-dark-700 dark:to-dark-600 flex items-center justify-center text-4xl">
                      {related.category === '八字命理' && '📊'}
                      {related.category === '生肖運勢' && '🐲'}
                      {related.category === '風水知識' && '🏠'}
                      {related.category === '星座運勢' && '⭐'}
                      {related.category === '解夢' && '💭'}
                      {related.category === '起名知識' && '👶'}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                        {related.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {related.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

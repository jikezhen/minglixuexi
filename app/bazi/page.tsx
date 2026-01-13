import { Metadata } from 'next';
import Link from 'next/link';
import { Language } from '@/types';
import { generateSeoMetadata, generateArticleJsonLd, generateFAQJsonLd, generateHowToJsonLd } from '@/components/SeoHead';
import { Breadcrumb, BreadcrumbWrapper, generateHomeBreadcrumb } from '@/components/Breadcrumb';
import { StaticInternalLinks, InternalLinksWrapper } from '@/components/InternalLinks';

// ==================== 静态生成配置 ====================

export async function generateStaticParams() {
  return [
    { lang: 'zh-TW' },
    { lang: 'zh-CN' },
    { lang: 'en' },
  ];
}

// ==================== SEO元数据 ====================

export async function generateMetadata({ params }: { params: { lang: Language } }): Promise<Metadata> {
  const { lang } = params;

  const seoConfig = {
    'zh-TW': {
      title: '八字算命 - 專業排盤與運勢分析2026 | 命理學習',
      description: '免費AI八字排盤工具，專業生辰八字算命、五行分析、大運流年預測。已幫助1267位用戶解鎖未來運勢，立即排盤→',
      keywords: ['八字算命', '八字排盤', '生辰八字', '五行分析', '運勢預測', '大運流年', '免費算命'],
      canonical: 'https://minglixuexi.com/bazi',
    },
    'zh-CN': {
      title: '八字算命 - 专业排盘与运势分析2026 | 命理学习',
      description: '免费AI八字排盘工具，专业生辰八字算命、五行分析、大运流年预测。已帮助1267位用户解锁未来运势，立即排盘→',
      keywords: ['八字算命', '八字排盘', '生辰八字', '五行分析', '运势预测', '大运流年', '免费算命'],
      canonical: 'https://minglixuexi.com/bazi',
    },
    'en': {
      title: 'Bazi Fortune Telling - Professional Chart & Fortune Analysis 2026 | Mingli Learning',
      description: 'Free AI Bazi calculator tool, professional birth chart analysis, Five Elements analysis, Dayun and Liunian predictions. Has helped 1267 users unlock their fortune, start now→',
      keywords: ['bazi fortune telling', 'bazi calculator', 'birth chart', 'five elements', 'fortune prediction', 'dayun liunian', 'free fortune telling'],
      canonical: 'https://minglixuexi.com/bazi',
    },
  };

  const config = seoConfig[lang];

  return generateSeoMetadata({
    title: config.title,
    description: config.description,
    keywords: config.keywords,
    canonical: config.canonical,
    alternateLanguages: {
      'zh-TW': 'https://minglixuexi.com/bazi',
      'zh-CN': 'https://minglixuexi.com/bazi?lang=zh-CN',
      'en': 'https://minglixuexi.com/bazi?lang=en',
    },
  }, lang);
}

// ==================== 页面内容 ====================

interface BaziPageProps {
  params: {
    lang: Language;
  };
}

export default function BaziPage({ params }: BaziPageProps) {
  const { lang = 'zh-TW' } = params;

  // 多语言内容
  const content = getContentByLanguage(lang);
  const faqs = getFAQsByLanguage(lang);
  const howToSteps = getHowToStepsByLanguage(lang);
  const internalLinks = getInternalLinksByLanguage(lang);

  // 结构化数据
  const articleJsonLd = generateArticleJsonLd({
    title: content.title,
    description: content.metaDescription,
    publishDate: '2025-01-01',
    modifiedDate: '2026-01-13',
    authorName: '命理學習專業團隊',
    url: 'https://minglixuexi.com/bazi',
  }, lang);

  const faqJsonLd = generateFAQJsonLd(faqs);

  const howToJsonLd = generateHowToJsonLd({
    name: content.howToTitle,
    description: content.howToDescription,
    estimatedCost: {
      currency: 'TWD',
      value: '免費',
    },
    steps: howToSteps,
  });

  // 面包屑
  const breadcrumbItems = [
    ...generateHomeBreadcrumb(lang),
    { name: content.categoryTitle, href: '/bazi' },
  ];

  return (
    <>
      {/* 结构化数据 */}
      {articleJsonLd}
      {faqJsonLd}
      {howToJsonLd}

      {/* 面包屑 */}
      <BreadcrumbWrapper>
        <Breadcrumb items={breadcrumbItems} lang={lang} />
      </BreadcrumbWrapper>

      {/* 主内容 */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* H1标题 */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{content.title}</h1>

        {/* 首段（含关键词，粗体） */}
        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
          {content.intro}
        </p>

        {/* 工具卡片 */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-6 md:p-8 text-white mb-8 shadow-lg">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h2 className="text-2xl font-bold mb-2">{content.toolCard.title}</h2>
              <p className="text-purple-100">{content.toolCard.description}</p>
            </div>
            <Link
              href="/bazi/calculator"
              className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
            >
              {content.toolCard.cta}
            </Link>
          </div>
        </div>

        {/* 主要内容区 */}
        <article className="prose prose-lg max-w-none">
          {/* 什么是八字算命 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.whatIsBazi}</h2>
            <div className="text-gray-700 space-y-4 leading-relaxed">
              {content.whatIsBaziContent}
            </div>
          </section>

          {/* 八字算命的历史 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.baziHistory}</h2>
            <div className="text-gray-700 space-y-4 leading-relaxed">
              {content.baziHistoryContent}
            </div>
          </section>

          {/* 天干地支对照表 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.tianganDizhiTitle}</h2>
            <p className="text-gray-700 mb-4">{content.tianganDizhiIntro}</p>

            {/* 天干表 */}
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white border border-gray-300 rounded-lg">
                <thead className="bg-purple-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">{content.tiangan}</th>
                    <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">1</th>
                    <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">2</th>
                    <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">3</th>
                    <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">4</th>
                    <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">5</th>
                    <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">6</th>
                    <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">7</th>
                    <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">8</th>
                    <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">9</th>
                    <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">10</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="px-4 py-3 font-semibold text-gray-900">{content.tianganName}</td>
                    <td className="px-4 py-3">甲</td>
                    <td className="px-4 py-3">乙</td>
                    <td className="px-4 py-3">丙</td>
                    <td className="px-4 py-3">丁</td>
                    <td className="px-4 py-3">戊</td>
                    <td className="px-4 py-3">己</td>
                    <td className="px-4 py-3">庚</td>
                    <td className="px-4 py-3">辛</td>
                    <td className="px-4 py-3">壬</td>
                    <td className="px-4 py-3">癸</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 地支表 */}
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white border border-gray-300 rounded-lg">
                <thead className="bg-indigo-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-indigo-900 font-semibold border-b">{content.dizhi}</th>
                    <th className="px-4 py-3 text-left text-indigo-900 font-semibold border-b">1</th>
                    <th className="px-4 py-3 text-left text-indigo-900 font-semibold border-b">2</th>
                    <th className="px-4 py-3 text-left text-indigo-900 font-semibold border-b">3</th>
                    <th className="px-4 py-3 text-left text-indigo-900 font-semibold border-b">4</th>
                    <th className="px-4 py-3 text-left text-indigo-900 font-semibold border-b">5</th>
                    <th className="px-4 py-3 text-left text-indigo-900 font-semibold border-b">6</th>
                    <th className="px-4 py-3 text-left text-indigo-900 font-semibold border-b">7</th>
                    <th className="px-4 py-3 text-left text-indigo-900 font-semibold border-b">8</th>
                    <th className="px-4 py-3 text-left text-indigo-900 font-semibold border-b">9</th>
                    <th className="px-4 py-3 text-left text-indigo-900 font-semibold border-b">10</th>
                    <th className="px-4 py-3 text-left text-indigo-900 font-semibold border-b">11</th>
                    <th className="px-4 py-3 text-left text-indigo-900 font-semibold border-b">12</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="px-4 py-3 font-semibold text-gray-900">{content.dizhiName}</td>
                    <td className="px-4 py-3">子</td>
                    <td className="px-4 py-3">丑</td>
                    <td className="px-4 py-3">寅</td>
                    <td className="px-4 py-3">卯</td>
                    <td className="px-4 py-3">辰</td>
                    <td className="px-4 py-3">巳</td>
                    <td className="px-4 py-3">午</td>
                    <td className="px-4 py-3">未</td>
                    <td className="px-4 py-3">申</td>
                    <td className="px-4 py-3">酉</td>
                    <td className="px-4 py-3">戌</td>
                    <td className="px-4 py-3">亥</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 生肖对应表 */}
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-300 rounded-lg">
                <thead className="bg-green-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold border-b">{content.shengxiao}</th>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold border-b">鼠</th>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold border-b">牛</th>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold border-b">虎</th>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold border-b">兔</th>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold border-b">龙</th>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold border-b">蛇</th>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold border-b">马</th>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold border-b">羊</th>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold border-b">猴</th>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold border-b">鸡</th>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold border-b">狗</th>
                    <th className="px-4 py-3 text-left text-green-900 font-semibold border-b">猪</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="px-4 py-3 font-semibold text-gray-900">{content.dizhi}</td>
                    <td className="px-4 py-3">子</td>
                    <td className="px-4 py-3">丑</td>
                    <td className="px-4 py-3">寅</td>
                    <td className="px-4 py-3">卯</td>
                    <td className="px-4 py-3">辰</td>
                    <td className="px-4 py-3">巳</td>
                    <td className="px-4 py-3">午</td>
                    <td className="px-4 py-3">未</td>
                    <td className="px-4 py-3">申</td>
                    <td className="px-4 py-3">酉</td>
                    <td className="px-4 py-3">戌</td>
                    <td className="px-4 py-3">亥</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 五行分析 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.wuxingTitle}</h2>
            <p className="text-gray-700 mb-4">{content.wuxingIntro}</p>

            {/* 五行表 */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
              {content.wuxingList.map((item, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                  <div className={`text-3xl mb-2 ${item.color}`}>{item.symbol}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                  <div className="text-xs text-gray-500">
                    <div>{content.chongsheng}: {item.chongsheng}</div>
                    <div>{content.beichongsheng}: {item.beichongsheng}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* 五行相生相克说明 */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-bold text-blue-900 mb-2">{content.wuxingRelation}</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li><strong>{content.xiangsheng}:</strong> {content.xiangshengDesc}</li>
                <li><strong>{content.xiangke}:</strong> {content.xiangkeDesc}</li>
              </ul>
            </div>
          </section>

          {/* 八字算命看什么 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.baziSeeWhat}</h2>
            <ol className="space-y-4 text-gray-700">
              {content.baziSeeWhatList.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3 mt-0.5">
                    {index + 1}
                  </span>
                  <div>
                    <strong className="text-gray-900">{item.title}</strong>
                    <p className="text-gray-600 mt-1">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 八字算命怎么做 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.baziHowToDo}</h2>
            <ol className="space-y-4 text-gray-700">
              {content.baziHowToDoList.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="bg-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3 mt-0.5">
                    {index + 1}
                  </span>
                  <div>
                    <strong className="text-gray-900">{item.title}</strong>
                    <p className="text-gray-600 mt-1">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 生辰八字缺什么 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.wuxingLackTitle}</h2>
            <div className="text-gray-700 space-y-4 leading-relaxed">
              {content.wuxingLackContent}
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
              <p className="text-sm text-gray-700">
                <strong>{content.tip}:</strong> {content.wuxingLackTip}
              </p>
            </div>
          </section>

          {/* 八字算命准确吗 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.baziAccurateTitle}</h2>
            <div className="text-gray-700 space-y-4 leading-relaxed">
              {content.baziAccurateContent}
            </div>
          </section>

          {/* FAQ区 */}
          <section className="mb-8 bg-gray-50 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{content.faqTitle}</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details key={index} className="bg-white rounded-lg border border-gray-200">
                  <summary className="cursor-pointer px-4 py-3 font-semibold text-gray-900 hover:bg-gray-50">
                    {faq.question}
                  </summary>
                  <div className="px-4 py-3 text-gray-700 border-t border-gray-200">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* 内部链接区 */}
          <InternalLinksWrapper>
            <StaticInternalLinks links={internalLinks} lang={lang} layout="grid" />
          </InternalLinksWrapper>

          {/* CTA区 */}
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-6 md:p-8 text-white text-center mt-8">
            <h3 className="text-2xl font-bold mb-2">{content.ctaTitle}</h3>
            <p className="text-purple-100 mb-4">{content.ctaDescription}</p>
            <Link
              href="/bazi/calculator"
              className="inline-block bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
            >
              {content.ctaButton}
            </Link>
          </div>

          {/* 分享按钮 */}
          <div className="mt-8 flex items-center justify-center space-x-4">
            <span className="text-gray-600">{content.shareText}:</span>
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
              Facebook
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">
              LINE
            </button>
            <button className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors">
              WhatsApp
            </button>
          </div>
        </article>
      </div>
    </>
  );
}

// ==================== 多语言内容 ====================

interface Content {
  title: string;
  metaDescription: string;
  categoryTitle: string;
  intro: string | React.ReactNode;
  toolCard: {
    title: string;
    description: string;
    cta: string;
  };
  whatIsBazi: string;
  whatIsBaziContent: React.ReactNode;
  baziHistory: string;
  baziHistoryContent: React.ReactNode;
  tianganDizhiTitle: string;
  tianganDizhiIntro: string;
  tiangan: string;
  tianganName: string;
  dizhi: string;
  dizhiName: string;
  shengxiao: string;
  wuxingTitle: string;
  wuxingIntro: string;
  wuxingList: Array<{
    name: string;
    symbol: string;
    description: string;
    color: string;
    chongsheng: string;
    beichongsheng: string;
  }>;
  wuxingRelation: string;
  xiangsheng: string;
  xiangshengDesc: string;
  xiangke: string;
  xiangkeDesc: string;
  chongsheng: string;
  beichongsheng: string;
  baziSeeWhat: string;
  baziSeeWhatList: Array<{
    title: string;
    description: string;
  }>;
  baziHowToDo: string;
  baziHowToDoList: Array<{
    title: string;
    description: string;
  }>;
  wuxingLackTitle: string;
  wuxingLackContent: React.ReactNode;
  wuxingLackTip: string;
  tip: string;
  baziAccurateTitle: string;
  baziAccurateContent: React.ReactNode;
  faqTitle: string;
  howToTitle: string;
  howToDescription: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
  shareText: string;
}

function getContentByLanguage(lang: Language): Content {
  if (lang === 'en') {
    return {
      title: 'Bazi Fortune Telling - Professional Chart & Fortune Analysis 2026',
      metaDescription: 'Free AI Bazi calculator tool, professional birth chart analysis, Five Elements analysis, Dayun and Liunian predictions.',
      categoryTitle: 'Bazi Fortune Telling',
      intro: (
        <>
          <strong>Bazi fortune telling</strong> is an ancient Chinese method of fortune telling that uses your birth date and time to analyze your life destiny. Through <strong>Bazi calculator</strong>, you can understand your Five Elements structure, Dayun luck cycle, Liunian annual fortune, providing valuable guidance for your career, wealth, love, and health decisions.
        </>
      ),
      toolCard: {
        title: 'Free AI Bazi Calculator',
        description: 'Professional birth chart analysis in 30 seconds, unlock your fortune now',
        cta: 'Start Bazi Calculator',
      },
      whatIsBazi: 'What is Bazi Fortune Telling?',
      whatIsBaziContent: (
        <>
          <p>
            <strong>Bazi</strong>, also known as <strong>Four Pillars of Destiny</strong>, is one of the most important fortune-telling methods in Chinese metaphysics. It uses a person's birth date and time (year, month, day, hour) to construct four pillars, each consisting of one Heavenly Stem (Tiangan) and one Earthly Branch (Dizhi), totaling eight characters, hence the name "Bazi" (Eight Characters).
          </p>
          <p>
            The core of <strong>Bazi fortune telling</strong> lies in analyzing the interactions between the Eight Characters, including the strength and weakness of Five Elements, Ten Gods relationships, Palace positions, and their influence on various aspects of life. Through <strong>Bazi analysis</strong>, you can understand:
          </p>
          <ul>
            <li>Personality traits and behavioral patterns</li>
            <li>Career development and professional direction</li>
            <li>Wealth fortune and financial planning</li>
            <li>Love relationships and marriage compatibility</li>
            <li>Health conditions and potential risks</li>
            <li>Academic performance and exam luck</li>
            <li>Family relationships and ancestral fortune</li>
          </ul>
          <p>
            <strong>Bazi fortune telling</strong> not only helps you understand yourself but also provides guidance for future planning, helping you make wiser decisions at crucial life moments.
          </p>
        </>
      ),
      baziHistory: 'The History and Development of Bazi Fortune Telling',
      baziHistoryContent: (
        <>
          <p>
            The origins of <strong>Bazi fortune telling</strong> can be traced back to ancient Chinese astronomical observations and philosophical systems. As early as the Yin and Shang dynasties, the ancestors began using <strong>Heavenly Stems and Earthly Branches</strong> to record time. By the Han Dynasty, the theory of Five Elements and Yin-Yang was systematically incorporated into fortune-telling systems.
          </p>
          <p>
            During the Tang Dynasty, Master Li Xuzhong officially created the <strong>Bazi method</strong>, using the year, month, day, and hour of birth to construct fate charts. In the Song Dynasty, Master Xu Ziping improved the theory, establishing the <strong>Zi Ping method</strong> which emphasized the quality and strength of Day Master, forming the foundation of modern <strong>Bazi fortune telling</strong>.
          </p>
          <p>
            Today, <strong>Bazi fortune telling</strong> has become one of the most respected fortune-telling methods in Chinese culture, widely used in:
          </p>
          <ul>
            <li>Personal fortune analysis</li>
            <li>Marriage matching and compatibility</li>
            <li>Baby naming and name evaluation</li>
            <li>Business opening date selection</li>
            <li>Investment timing decisions</li>
          </ul>
        </>
      ),
      tianganDizhiTitle: 'Heavenly Stems and Earthly Branches Reference Table',
      tianganDizhiIntro: '<strong>Heavenly Stems and Earthly Branches</strong> are the foundation of Bazi. Ten Heavenly Stems and twelve Earthly Branches combine in specific patterns to form the Sexagenary Cycle (60-year cycle).',
      tiangan: 'Heavenly Stem',
      tianganName: 'Stem Name',
      dizhi: 'Earthly Branch',
      dizhiName: 'Branch Name',
      shengxiao: 'Zodiac Animal',
      wuxingTitle: 'Five Elements Analysis in Bazi',
      wuxingIntro: '<strong>Five Elements</strong> (Metal, Wood, Water, Fire, Earth) are the core theory in Bazi fortune telling. Each person\'s Bazi contains these Five Elements in different proportions, affecting their personality and destiny.',
      wuxingList: [
        {
          name: 'Metal (金)',
          symbol: '🔪',
          description: 'Symbolizes determination, justice, wealth',
          color: 'text-gray-600',
          chongsheng: 'Water',
          beichongsheng: 'Fire',
        },
        {
          name: 'Wood (木)',
          symbol: '🌳',
          description: 'Symbolizes growth, creativity, education',
          color: 'text-green-600',
          chongsheng: 'Fire',
          beichongsheng: 'Metal',
        },
        {
          name: 'Water (水)',
          symbol: '💧',
          description: 'Symbolizes wisdom, mobility, communication',
          color: 'text-blue-600',
          chongsheng: 'Wood',
          beichongsheng: 'Earth',
        },
        {
          name: 'Fire (火)',
          symbol: '🔥',
          description: 'Symbolizes passion, leadership, reputation',
          color: 'text-red-600',
          chongsheng: 'Earth',
          beichongsheng: 'Water',
        },
        {
          name: 'Earth (土)',
          symbol: '🏔️',
          description: 'Symbolizes stability, trust, resources',
          color: 'text-yellow-600',
          chongsheng: 'Metal',
          beichongsheng: 'Wood',
        },
      ],
      wuxingRelation: 'Five Elements Relationships',
      xiangsheng: 'Mutual Generation',
      xiangshengDesc: 'Metal generates Water, Water generates Wood, Wood generates Fire, Fire generates Earth, Earth generates Metal',
      xiangke: 'Mutual Overcoming',
      xiangkeDesc: 'Metal overcomes Wood, Wood overcomes Earth, Earth overcomes Water, Water overcomes Fire, Fire overcomes Metal',
      chongsheng: 'Generates',
      beichongsheng: 'Generated by',
      baziSeeWhat: 'What Does Bazi Fortune Telling Reveal?',
      baziSeeWhatList: [
        {
          title: 'Personality and Character',
          description: 'Analyze your core personality traits, strengths, weaknesses, and behavioral patterns to help you better understand yourself.',
        },
        {
          title: 'Career Fortune',
          description: 'Identify suitable career directions, key career development periods, and potential challenges in your professional life.',
        },
        {
          title: 'Wealth Luck',
          description: 'Understand your wealth fortune, timing for financial opportunities, and suitable investment directions.',
        },
        {
          title: 'Love and Marriage',
          description: 'Analyze your love fortune, suitable partner types, and optimal timing for marriage.',
        },
        {
          title: 'Health Analysis',
          description: 'Identify potential health risks and body parts needing special attention based on Five Elements balance.',
        },
      ],
      baziHowToDo: 'How to Perform Bazi Fortune Telling?',
      baziHowToDoList: [
        {
          title: 'Prepare Birth Information',
          description: 'Accurately record your birth date and time, including year, month, day, and hour (lunar or solar calendar).',
        },
        {
          title: 'Convert to Lunar Calendar',
          description: 'If your birth date is in solar calendar, convert it to lunar calendar and determine the Heavenly Stems and Earthly Branches.',
        },
        {
          title: 'Plot the Four Pillars',
          description: 'Arrange the Year Pillar, Month Pillar, Day Pillar, and Hour Pillar to obtain your complete Bazi chart.',
        },
        {
          title: 'Analyze Five Elements',
          description: 'Calculate the strength of each Five Element in your chart to determine which elements are strong or weak.',
        },
        {
          title: 'Identify Day Master',
          description: 'Determine the Day Master (the Heavenly Stem of the Day Pillar) and analyze its strength and relationship with other elements.',
        },
        {
          title: 'Analyze Ten Gods',
          description: 'Examine the Ten Gods relationships to understand career, wealth, marriage, and other aspects of fortune.',
        },
        {
          title: 'Check Dayun and Liunian',
          description: 'Analyze your 10-year luck cycles (Dayun) and annual fortune (Liunian) to predict future trends.',
        },
      ],
      wuxingLackTitle: 'What Does It Mean to Lack Five Elements in Bazi?',
      wuxingLackContent: (
        <>
          <p>
            <strong>Lacking Five Elements</strong> in Bazi means that certain elements are missing or extremely weak in your birth chart. For example, if your Bazi chart contains no Metal element at all, you are said to <strong>"lack Metal"</strong>.
          </p>
          <p>
            Common situations include:
          </p>
          <ul>
            <li><strong>Lack Metal:</strong> May affect decision-making ability, wealth accumulation, and respiratory health</li>
            <li><strong>Lack Wood:</strong> May affect creativity, academic performance, and liver health</li>
            <li><strong>Lack Water:</strong> May affect wisdom, communication skills, and kidney health</li>
            <li><strong>Lack Fire:</strong> May affect passion, leadership, and cardiovascular health</li>
            <li><strong>Lack Earth:</strong> May affect stability, trustworthiness, and digestive health</li>
          </ul>
          <p>
            <strong>Remedies:</strong> You can supplement missing elements through:
          </p>
          <ul>
            <li>Wearing specific colors (Metal-white/gold, Wood-green, Water-blue/black, Fire-red/purple, Earth-yellow/brown)</li>
            <li>Choosing auspicious directions based on missing elements</li>
            <li>Using Feng Shui items and crystals</li>
            <li>Engaging in activities related to the missing element</li>
            <li>Selecting names containing the missing element\'s characters</li>
          </ul>
        </>
      ),
      wuxingLackTip: 'Whether lacking Five Elements necessarily requires remedy depends on the specific Bazi chart. Sometimes "lacking" elements can be beneficial. It\'s recommended to consult a professional fortune teller for personalized analysis.',
      tip: 'Tip',
      baziAccurateTitle: 'Is Bazi Fortune Telling Accurate?',
      baziAccurateContent: (
        <>
          <p>
            The accuracy of <strong>Bazi fortune telling</strong> depends on multiple factors:
          </p>
          <ul>
            <li><strong>Accurate Birth Time:</strong> Incorrect birth time directly affects chart accuracy</li>
            <li><strong>Analyzer\'s Level:</strong> Experienced fortune tellers provide more precise interpretations</li>
            <li><strong>Complex System:</strong> Bazi is a complex system requiring comprehensive analysis</li>
          </ul>
          <p>
            Scientifically, <strong>Bazi fortune telling</strong> is a traditional wisdom combining astronomy, philosophy, and statistics. While not absolutely accurate, it can provide valuable references for self-understanding and life planning.
          </p>
          <p>
            Modern <strong>AI Bazi calculators</strong> combine traditional theories with big data analysis, providing more objective and consistent results, making them excellent tools for initial exploration.
          </p>
        </>
      ),
      faqTitle: 'Frequently Asked Questions About Bazi Fortune Telling',
      howToTitle: 'How to Use AI Bazi Calculator',
      howToDescription: 'Follow these steps to get your free Bazi analysis report',
      ctaTitle: 'Ready to Unlock Your Fortune?',
      ctaDescription: 'Join 1267+ users who have already discovered their destiny through our AI Bazi calculator',
      ctaButton: 'Start Free Bazi Calculator',
      shareText: 'Share',
    };
  }

  if (lang === 'zh-CN') {
    return {
      title: '八字算命 - 专业排盘与运势分析2026',
      metaDescription: '免费AI八字排盘工具，专业生辰八字算命、五行分析、大运流年预测。已帮助1267位用户解锁未来运势，立即排盘→',
      categoryTitle: '八字算命',
      intro: (
        <>
          <strong>八字算命</strong>是中国古代最神秘的预测学之一，通过人的出生年月日时，推算一生的命运走向。通过<strong>八字排盘</strong>，你可以了解自己的五行结构、大运周期、流年运势，为事业、财运、爱情、健康等重要决策提供参考。
        </>
      ),
      toolCard: {
        title: '免费AI八字排盘',
        description: '专业命盘分析，30秒生成完整报告',
        cta: '立即排盘',
      },
      whatIsBazi: '什么是八字算命？',
      whatIsBaziContent: (
        <>
          <p>
            <strong>八字算命</strong>，又称<strong>生辰八字</strong>或<strong>四柱预测</strong>，是中国玄学中最具代表性的命理学说之一。它以一个人的出生年、月、日、时为基础，分别对应年柱、月柱、日柱、时柱四柱，每柱由一个天干和一个地支组成，共八个字，因此称为"八字"。
          </p>
          <p>
            <strong>八字算命</strong>的核心在于分析八个字之间的生克制化关系，包括五行的强弱、十神的配置、宫位的含义等，从而推断一个人一生的性格特征、事业财运、婚姻爱情、健康状况、学业前程等各方面的运势。
          </p>
          <p>
            通过<strong>八字排盘</strong>分析，你可以了解：
          </p>
          <ul>
            <li>你的核心性格特质和行为模式</li>
            <li>适合的职业方向和发展时机</li>
            <li>财运来源和财富积累能力</li>
            <li>婚姻缘分和最佳结婚时机</li>
            <li>健康运势和潜在疾病风险</li>
            <li>学业表现和考试运程</li>
            <li>人际关系和贵人运势</li>
          </ul>
        </>
      ),
      baziHistory: '八字算命的历史起源',
      baziHistoryContent: (
        <>
          <p>
            <strong>八字算命</strong>的历史可以追溯到中国古代的天文观测和哲学思想。早在商周时期，先贤们就开始用<strong>天干地支</strong>来纪年、纪月、纪日、纪时。到了汉代，阴阳五行学说被系统地引入命理学。
          </p>
          <p>
            唐朝时期，著名命理学家李虚中正式创立了<strong>八字算命</strong>的方法，以人的出生年、月、日、时推算命运。到了宋代，徐子平大师进一步完善了八字理论，建立了<strong>子平法</strong>，强调日主的强弱和格局的成败，成为现代<strong>八字算命</strong>的基础。
          </p>
          <p>
            如今，<strong>八字算命</strong>已成为中华文化中最受推崇的命理学说之一，广泛应用于个人命运分析、婚姻配对、宝宝起名、开业择日、投资决策等各个领域。
          </p>
        </>
      ),
      tianganDizhiTitle: '天干地支对照表',
      tianganDizhiIntro: '<strong>天干地支</strong>是八字算命的基础。十天干和十二地支按照一定的规则组合，形成了六十甲子循环。了解天干地支的含义，是学习八字算命的第一步。',
      tiangan: '天干',
      tianganName: '干名',
      dizhi: '地支',
      dizhiName: '支名',
      shengxiao: '生肖',
      wuxingTitle: '五行分析',
      wuxingIntro: '<strong>五行</strong>（金、木、水、火、土）是八字算命的核心理论。每个人的八字中都包含这五种元素，只是强弱不同。五行的平衡与否直接影响一个人的性格和运势。',
      wuxingList: [
        {
          name: '金',
          symbol: '🔪',
          description: '代表决断、财富、正义',
          color: 'text-gray-600',
          chongsheng: '水',
          beichongsheng: '火',
        },
        {
          name: '木',
          symbol: '🌳',
          description: '代表成长、教育、仁慈',
          color: 'text-green-600',
          chongsheng: '火',
          beichongsheng: '金',
        },
        {
          name: '水',
          symbol: '💧',
          description: '代表智慧、流动、沟通',
          color: 'text-blue-600',
          chongsheng: '木',
          beichongsheng: '土',
        },
        {
          name: '火',
          symbol: '🔥',
          description: '代表热情、名声、礼仪',
          color: 'text-red-600',
          chongsheng: '土',
          beichongsheng: '水',
        },
        {
          name: '土',
          symbol: '🏔️',
          description: '代表稳重、信任、包容',
          color: 'text-yellow-600',
          chongsheng: '金',
          beichongsheng: '木',
        },
      ],
      wuxingRelation: '五行生克关系',
      xiangsheng: '相生',
      xiangshengDesc: '金生水、水生木、木生火、火生土、土生金',
      xiangke: '相克',
      xiangkeDesc: '金克木、木克土、土克水、水克火、火克金',
      chongsheng: '所生',
      beichongsheng: '被生',
      baziSeeWhat: '八字算命可以看出什么？',
      baziSeeWhatList: [
        {
          title: '性格特征',
          description: '分析你的核心性格、优势劣势、行为模式，帮助你更好地认识自己。',
        },
        {
          title: '事业运势',
          description: '判断适合的职业方向、事业发展关键期、潜在的职场挑战。',
        },
        {
          title: '财运分析',
          description: '了解你的财运类型、发财时机、适合的投资方向。',
        },
        {
          title: '爱情婚姻',
          description: '分析爱情运势、适合的伴侣类型、最佳结婚时机。',
        },
        {
          title: '健康运势',
          description: '根据五行平衡判断潜在健康风险，提示需要保养的身体部位。',
        },
      ],
      baziHowToDo: '八字算命怎么做？',
      baziHowToDoList: [
        {
          title: '准备出生信息',
          description: '准确记录你的出生年月日时，包括农历或公历的具体时间。',
        },
        {
          title: '转换农历',
          description: '如果是公历出生日期，需要转换为农历，并确定对应的天干地支。',
        },
        {
          title: '排四柱',
          description: '按照年柱、月柱、日柱、时柱的顺序排列，得到完整的八字命盘。',
        },
        {
          title: '分析五行',
          description: '计算八字中各五行的数量和强弱，确定五行的平衡状态。',
        },
        {
          title: '确定日主',
          description: '找出日主（日干），分析其强弱以及与其他元素的关系。',
        },
        {
          title: '分析十神',
          description: '根据日主与其他天干的关系，分析正财、偏财、正官、七杀等十神配置。',
        },
        {
          title: '查看大运流年',
          description: '分析大运周期和流年运势，预测未来几年的整体运势走向。',
        },
      ],
      wuxingLackTitle: '生辰八字缺什么怎么办？',
      wuxingLackContent: (
        <>
          <p>
            <strong>五行缺什么</strong>是指八字中某个或某些元素的缺失或极弱。比如，如果你的八字命盘中完全没有"金"这个元素，就称为<strong>"缺金"</strong>。
          </p>
          <p>
            常见的五行缺失情况包括：
          </p>
          <ul>
            <li><strong>缺金：</strong>可能影响决断力、财运、呼吸系统健康</li>
            <li><strong>缺木：</strong>可能影响创造力、学业、肝胆健康</li>
            <li><strong>缺水：</strong>可能影响智慧、沟通能力、肾脏健康</li>
            <li><strong>缺火：</strong>可能影响热情、领导力、心脏健康</li>
            <li><strong>缺土：</strong>可能影响稳定性、诚信、脾胃健康</li>
          </ul>
          <p>
            <strong>化解方法：</strong>可以通过以下方式补充缺失的五行：
          </p>
          <ul>
            <li>佩戴对应颜色的饰品（金-白色金色、木-绿色、水-蓝色黑色、火-红色紫色、土-黄色棕色）</li>
            <li>选择五行相生的方位发展</li>
            <li>使用风水摆件和水晶</li>
            <li>从事与缺失五行相关的活动</li>
            <li>起名时补充缺失的五行属性</li>
          </ul>
        </>
      ),
      wuxingLackTip: '五行缺失是否需要补救，需要根据具体的八字格局来判断。有时候"缺"反而是好事。建议咨询专业命理师进行个性化分析。',
      tip: '提示',
      baziAccurateTitle: '八字算命准确吗？',
      baziAccurateContent: (
        <>
          <p>
            <strong>八字算命</strong>的准确性受多种因素影响：
          </p>
          <ul>
            <li><strong>出生时间准确：</strong>时间不准确直接影响命盘的准确性</li>
            <li><strong>解盘水平：</strong>经验丰富的命理师解读更精准</li>
            <li><strong>系统复杂：</strong>八字系统复杂，需要全面分析</li>
          </ul>
          <p>
            从科学角度看，<strong>八字算命</strong>是融合天文学、哲学、统计学于一体的传统智慧。虽然不能做到100%准确，但可以为我们认识自己、规划人生提供有价值的参考。
          </p>
          <p>
            现代AI<strong>八字排盘</strong>工具结合传统理论和大数据分析，能够提供更加客观、一致的分析结果，是了解八字的有效工具。
          </p>
        </>
      ),
      faqTitle: '八字算命常见问题',
      howToTitle: '如何使用AI八字排盘工具',
      howToDescription: '按照以下步骤获取你的免费八字分析报告',
      ctaTitle: '准备好了解你的命运了吗？',
      ctaDescription: '已有1267+位用户通过我们的AI八字排盘工具发现了命运的秘密',
      ctaButton: '立即免费排盘',
      shareText: '分享',
    };
  }

  // 繁体中文（默认）
  return {
    title: '八字算命 - 專業排盤與運勢分析2026',
    metaDescription: '免費AI八字排盤工具，專業生辰八字算命、五行分析、大運流年預測。已幫助1267位用戶解鎖未來運勢，立即排盤→',
    categoryTitle: '八字算命',
    intro: (
      <>
        <strong>八字算命</strong>是中國古代最神秘的預測學之一，通過人的出生年月日時，推算一生的命運走向。通過<strong>八字排盤</strong>，你可以了解自己的五行結構、大運週期、流年運勢，為事業、財運、愛情、健康等重要決策提供參考。已有1267位用戶通過我們的AI工具解鎖了未來運勢，現在就來試試吧！
      </>
    ),
    toolCard: {
      title: '免費AI八字排盤',
      description: '專業命盤分析，30秒生成完整報告',
      cta: '立即排盤',
    },
    whatIsBazi: '什麼是八字算命？',
    whatIsBaziContent: (
      <>
        <p>
          <strong>八字算命</strong>，又稱<strong>生辰八字</strong>或<strong>四柱預測</strong>，是中國玄學中最具代表性的命理學說之一。它以一個人的出生年、月、日、時為基礎，分別對應年柱、月柱、日柱、時柱四柱，每柱由一個天干和一個地支組成，共八個字，因此稱為「八字」。
        </p>
        <p>
          <strong>八字算命</strong>的核心在於分析八個字之間的生剋制化關係，包括五行的強弱、十神的配置、宮位的含義等，從而推斷一個人一生的性格特徵、事業財運、婚姻愛情、健康狀況、學業前程等各方面的運勢。
        </p>
        <p>
          通過<strong>八字排盤</strong>分析，你可以了解：
        </p>
        <ul>
          <li>你的核心性格特質和行為模式</li>
          <li>適合的職業方向和發展時機</li>
          <li>財運來源和財富積累能力</li>
          <li>婚姻緣分和最佳結婚時機</li>
          <li>健康運勢和潛在疾病風險</li>
          <li>學業表現和考試運程</li>
          <li>人際關係和貴人運勢</li>
        </ul>
        <p>
          <strong>八字算命</strong>不僅可以幫助你更好地認識自己，還能為未來的人生規劃提供指導，讓你在關鍵時刻做出更明智的決策。
        </p>
      </>
    ),
    baziHistory: '八字算命的歷史起源',
    baziHistoryContent: (
      <>
        <p>
          <strong>八字算命</strong>的歷史可以追溯到中國古代的天文觀測和哲學思想。早在商周時期，先賢們就開始用<strong>天干地支</strong>來紀年、紀月、紀日、紀時。到了漢代，陰陽五行學說被系統地引入命理學。
        </p>
        <p>
          唐朝時期，著名命理學家李虛中正式創立了<strong>八字算命</strong>的方法，以人的出生年、月、日、時推算命運。到了宋代，徐子平大師進一步完善了八字理論，建立了<strong>子平法</strong>，強調日主的強弱和格局的成敗，成為現代<strong>八字算命</strong>的基礎。
        </p>
        <p>
          如今，<strong>八字算命</strong>已成為中華文化中最受推崇的命理學說之一，廣泛應用於個人命運分析、婚姻配對、寶寶起名、開業擇日、投資決策等各個領域。
        </p>
      </>
    ),
    tianganDizhiTitle: '天干地支對照表',
    tianganDizhiIntro: '<strong>天干地支</strong>是八字算命的基礎。十天干和十二地支按照一定的規則組合，形成了六十甲子循環。了解天干地支的含義，是學習八字算命的第一步。',
    tiangan: '天干',
    tianganName: '干名',
    dizhi: '地支',
    dizhiName: '支名',
    shengxiao: '生肖',
    wuxingTitle: '五行分析',
    wuxingIntro: '<strong>五行</strong>（金、木、水、火、土）是八字算命的核心理論。每個人的八字中都包含這五種元素，只是強弱不同。五行的平衡與否直接影響一個人的性格和運勢。',
    wuxingList: [
      {
        name: '金',
        symbol: '🔪',
        description: '代表決斷、財富、正義',
        color: 'text-gray-600',
        chongsheng: '水',
        beichongsheng: '火',
      },
      {
        name: '木',
        symbol: '🌳',
        description: '代表成長、教育、仁慈',
        color: 'text-green-600',
        chongsheng: '火',
        beichongsheng: '金',
      },
      {
        name: '水',
        symbol: '💧',
        description: '代表智慧、流動、溝通',
        color: 'text-blue-600',
        chongsheng: '木',
        beichongsheng: '土',
      },
      {
        name: '火',
        symbol: '🔥',
        description: '代表熱情、名聲、禮儀',
        color: 'text-red-600',
        chongsheng: '土',
        beichongsheng: '水',
      },
      {
        name: '土',
        symbol: '🏔️',
        description: '代表穩重、信任、包容',
        color: 'text-yellow-600',
        chongsheng: '金',
        beichongsheng: '木',
      },
    ],
    wuxingRelation: '五行生剋關係',
    xiangsheng: '相生',
    xiangshengDesc: '金生水、水生木、木生火、火生土、土生金',
    xiangke: '相剋',
    xiangkeDesc: '金剋木、木剋土、土剋水、水剋火、火剋金',
    chongsheng: '所生',
    beichongsheng: '被生',
    baziSeeWhat: '八字算命可以看出什麼？',
    baziSeeWhatList: [
      {
        title: '性格特徵',
        description: '分析你的核心性格、優勢劣勢、行為模式，幫助你更好地認識自己。',
      },
      {
        title: '事業運勢',
        description: '判斷適合的職業方向、事業發展關鍵期、潛在的職場挑戰。',
      },
      {
        title: '財運分析',
        description: '了解你的財運類型、發財時機、適合的投資方向。',
      },
      {
        title: '愛情婚姻',
        description: '分析愛情運勢、適合的伴侶類型、最佳結婚時機。',
      },
      {
        title: '健康運勢',
        description: '根據五行平衡判斷潛在健康風險，提示需要保養的身體部位。',
      },
    ],
    baziHowToDo: '八字算命怎麼做？',
    baziHowToDoList: [
      {
        title: '準備出生信息',
        description: '準確記錄你的出生年月日時，包括農曆或公曆的具體時間。',
      },
      {
        title: '轉換農曆',
        description: '如果是公曆出生日期，需要轉換為農曆，並確定對應的天干地支。',
      },
      {
        title: '排四柱',
        description: '按照年柱、月柱、日柱、時柱的順序排列，得到完整的八字命盤。',
      },
      {
        title: '分析五行',
        description: '計算八字中各五行的數量和強弱，確定五行的平衡狀態。',
      },
      {
        title: '確定日主',
        description: '找出日主（日干），分析其強弱以及與其他元素的關係。',
      },
      {
        title: '分析十神',
        description: '根據日主與其他天干的關係，分析正財、偏財、正官、七殺等十神配置。',
      },
      {
        title: '查看大運流年',
        description: '分析大運週期和流年運勢，預測未來幾年的整體運勢走向。',
      },
    ],
    wuxingLackTitle: '生辰八字缺什麼怎麼辦？',
    wuxingLackContent: (
      <>
        <p>
          <strong>五行缺什麼</strong>是指八字中某個或某些元素的缺失或極弱。比如，如果你的八字命盤中完全沒有「金」這個元素，就稱為<strong>「缺金」</strong>。
        </p>
        <p>
          常見的五行缺失情況包括：
        </p>
        <ul>
          <li><strong>缺金：</strong>可能影響決斷力、財運、呼吸系統健康</li>
          <li><strong>缺木：</strong>可能影響創造力、學業、肝膽健康</li>
          <li><strong>缺水：</strong>可能影響智慧、溝通能力、腎臟健康</li>
          <li><strong>缺火：</strong>可能影響熱情、領導力、心臟健康</li>
          <li><strong>缺土：</strong>可能影響穩定性、誠信、脾胃健康</li>
        </ul>
        <p>
          <strong>化解方法：</strong>可以通過以下方式補充缺失的五行：
        </p>
        <ul>
          <li>佩戴對應顏色的飾品（金-白色金色、木-綠色、水-藍色黑色、火-紅色紫色、土-黃色棕色）</li>
          <li>選擇五行相生的方位發展</li>
          <li>使用風水擺件和水晶</li>
          <li>從事與缺失五行相關的活動</li>
          <li>起名時補充缺失的五行屬性</li>
        </ul>
      </>
    ),
    wuxingLackTip: '五行缺失是否需要補救，需要根據具體的八字格局來判斷。有時候「缺」反而是好事。建議諮詢專業命理師進行個性化分析。',
    tip: '提示',
    baziAccurateTitle: '八字算命準確嗎？',
    baziAccurateContent: (
      <>
        <p>
          <strong>八字算命</strong>的準確性受多種因素影響：
        </p>
        <ul>
          <li><strong>出生時間準確：</strong>時間不準確會直接影響命盤的準確性</li>
          <li><strong>解盤水平：</strong>經驗豐富的命理師解讀更精準</li>
          <li><strong>系統複雜：</strong>八字系統複雜，需要全面分析</li>
        </ul>
        <p>
          從科學角度看，<strong>八字算命</strong>是融合天文學、哲學、統計學於一體的傳統智慧。雖然不能做到100%準確，但可以為我們認識自己、規劃人生提供有價值的參考。
        </p>
        <p>
          現代AI<strong>八字排盤</strong>工具結合傳統理論和大數據分析，能夠提供更加客觀、一致的分析結果，是了解八字的有效工具。
        </p>
      </>
    ),
    faqTitle: '八字算命常見問題',
    howToTitle: '如何使用AI八字排盤工具',
    howToDescription: '按照以下步驟獲取你的免費八字分析報告',
    ctaTitle: '準備好了解你的命運了嗎？',
    ctaDescription: '已有1267+位用戶通過我們的AI八字排盤工具發現了命運的秘密',
    ctaButton: '立即免費排盤',
    shareText: '分享',
  };
}

function getFAQsByLanguage(lang: Language) {
  if (lang === 'en') {
    return [
      {
        question: 'Is online Bazi fortune telling accurate?',
        answer: 'AI Bazi calculators use traditional algorithms combined with modern data analysis to provide consistent and objective results. While not 100% accurate, they offer valuable insights for self-discovery and life planning.',
      },
      {
        question: 'Do I need exact birth time for Bazi analysis?',
        answer: 'Yes, accurate birth time (hour and minute) is crucial for precise Bazi analysis. If you\'re unsure about your birth time, try to find out from family members or birth records.',
      },
      {
        question: 'What if I lack certain Five Elements in my Bazi?',
        answer: 'Lacking Five Elements doesn\'t necessarily mean bad luck. Sometimes "lacking" elements can be beneficial depending on your Bazi structure. It\'s best to get a personalized analysis.',
      },
      {
        question: 'Can Bazi predict my future?',
        answer: 'Bazi reveals trends and potentials in your life path based on birth information. It provides guidance rather than absolute predictions, helping you make informed decisions.',
      },
      {
        question: 'How often should I check my Bazi fortune?',
        answer: 'It\'s recommended to check your comprehensive Bazi analysis once, and review your annual fortune (Liunian) at the beginning of each year for planning purposes.',
      },
    ];
  }

  if (lang === 'zh-CN') {
    return [
      {
        question: '网上八字算命准确吗？',
        answer: 'AI八字排盘工具使用传统算法结合现代数据分析，能够提供客观、一致的分析结果。虽然不能做到100%准确，但可以作为自我了解和人生规划的有价值参考。',
      },
      {
        question: '八字算命需要准确的出生时间吗？',
        answer: '是的，准确的出生时间（包括小时和分钟）对八字分析至关重要。如果你不确定出生时间，建议向家人查询或查看出生证明。',
      },
      {
        question: '五行缺什么怎么办？',
        answer: '五行缺失不一定需要补救。有时候"缺"反而是好事，需要根据具体的八字格局来判断。建议咨询专业命理师进行个性化分析。',
      },
      {
        question: '八字算命能预测未来吗？',
        answer: '八字分析是根据出生信息揭示人生轨迹的趋势和可能性。它提供的是指导性建议而非绝对的预测，帮助你做出更明智的人生决策。',
      },
      {
        question: '多久算一次八字比较合适？',
        answer: '建议做一次完整的八字分析，之后每年年初查看当年的流年运势，为年度规划提供参考。',
      },
    ];
  }

  return [
    {
      question: '網上八字算命準確嗎？',
      answer: 'AI八字排盤工具使用傳統算法結合現代數據分析，能夠提供客觀、一致的分析結果。雖然不能做到100%準確，但可以作為自我了解和人生規劃的有價值參考。',
    },
    {
      question: '八字算命需要準確的出生時間嗎？',
      answer: '是的，準確的出生時間（包括小時和分鐘）對八字分析至關重要。如果你不確定出生時間，建議向家人查詢或查看出生證明。',
    },
    {
      question: '五行缺什麼怎麼辦？',
      answer: '五行缺失不一定需要補救。有時候「缺」反而是好事，需要根據具體的八字格局來判斷。建議諮詢專業命理師進行個性化分析。',
    },
    {
      question: '八字算命能預測未來嗎？',
      answer: '八字分析是根據出生信息揭示人生軌跡的趨勢和可能性。它提供的是指導性建議而非絕對的預測，幫助你做出更明智的人生決策。',
    },
    {
      question: '多久算一次八字比較合適？',
      answer: '建議做一次完整的八字分析，之後每年年初查看當年的流年運勢，為年度規劃提供參考。',
    },
  ];
}

function getHowToStepsByLanguage(lang: Language) {
  if (lang === 'en') {
    return [
      {
        name: 'Enter Birth Information',
        text: 'Input your birth date, time, and gender into the calculator',
      },
      {
        name: 'Generate Chart',
        text: 'The AI system will automatically generate your Bazi chart',
      },
      {
        name: 'View Analysis',
        text: 'Review detailed analysis of personality, career, wealth, love, and health',
      },
      {
        name: 'Save Report',
        text: 'Download or save your Bazi analysis report for future reference',
      },
    ];
  }

  if (lang === 'zh-CN') {
    return [
      {
        name: '输入出生信息',
        text: '在计算器中输入出生日期、时间和性别',
      },
      {
        name: '生成命盘',
        text: 'AI系统会自动生成你的八字命盘',
      },
      {
        name: '查看分析',
        text: '查看详细的性格、事业、财运、爱情、健康分析',
      },
      {
        name: '保存报告',
        text: '下载或保存你的八字分析报告供日后参考',
      },
    ];
  }

  return [
    {
      name: '輸入出生資料',
      text: '在計算器中輸入出生日期、時間和性別',
    },
    {
      name: '生成命盤',
      text: 'AI系統會自動生成你的八字命盤',
    },
    {
      name: '查看分析',
      text: '查看詳細的性格、事業、財運、愛情、健康分析',
    },
    {
      name: '保存報告',
      text: '下載或保存你的八字分析報告供日後參考',
    },
  ];
}

function getInternalLinksByLanguage(lang: Language) {
  if (lang === 'en') {
    return [
      {
        title: 'Bazi Marriage Compatibility',
        description: 'Test your marriage compatibility with free Bazi matching',
        href: '/bazi/hehun',
      },
      {
        title: 'Five Elements Analysis',
        description: 'What Five Elements do you lack? Professional analysis and remedies',
        href: '/bazi/wuxing',
      },
      {
        title: 'Bazi Career Fortune',
        description: 'What career suits you? Career fortune analysis from Bazi',
        href: '/bazi/career',
      },
      {
        title: 'Bazi Wealth Luck',
        description: 'When will you get rich? Complete wealth fortune analysis',
        href: '/bazi/wealth',
      },
      {
        title: 'Bazi Love Marriage',
        description: 'Marriage fortune from Bazi, when will you meet your soulmate',
        href: '/bazi/love',
      },
      {
        title: 'Bazi Health Fortune',
        description: 'Health analysis from Bazi, prevent disease risks early',
        href: '/bazi/health',
      },
      {
        title: 'Zodiac Compatibility',
        description: '12 zodiac signs compatibility test',
        href: '/shengxiao/peidui',
      },
      {
        title: 'Dream Interpretation',
        description: 'AI dream analysis - what does your dream mean?',
        href: '/jiemeng',
      },
    ];
  }

  if (lang === 'zh-CN') {
    return [
      {
        title: '八字合婚算命',
        description: '八字合婚免费测试，查看你们的婚姻匹配度',
        href: '/bazi/hehun',
      },
      {
        title: '生辰八字缺什么',
        description: '五行缺什么？专业五行分析与开运建议',
        href: '/bazi/wuxing',
      },
      {
        title: '八字事业运',
        description: '从八字看事业运势，适合什么职业一测便知',
        href: '/bazi/career',
      },
      {
        title: '八字财运分析',
        description: '你什么时候发财？八字财运大解析',
        href: '/bazi/wealth',
      },
      {
        title: '八字爱情婚姻',
        description: '八字看婚姻运，何时能遇到真命天子',
        href: '/bazi/love',
      },
      {
        title: '八字健康运分析',
        description: '从八字看健康，提前预防疾病风险',
        href: '/bazi/health',
      },
      {
        title: '生肖配对算命',
        description: '12生肖配对查询，缘分指数一测便知',
        href: '/shengxiao/peidui',
      },
      {
        title: '周公解梦大全',
        description: 'AI智能解梦，梦见什么代表什么？一查便知',
        href: '/jiemeng',
      },
    ];
  }

  return [
    {
      title: '八字合婚算命',
      description: '八字合婚免費測試，查看你們的婚姻匹配度',
      href: '/bazi/hehun',
    },
    {
      title: '生辰八字缺什麼',
      description: '五行缺什麼？專業五行分析與開運建議',
      href: '/bazi/wuxing',
    },
    {
      title: '八字事業運',
      description: '從八字看事業運勢，適合什麼職業一測便知',
      href: '/bazi/career',
    },
    {
      title: '八字財運分析',
      description: '你什麼時候發財？八字財運大解析',
      href: '/bazi/wealth',
    },
    {
      title: '八字愛情婚姻',
      description: '八字看婚姻運，何時能遇到真命天子',
      href: '/bazi/love',
    },
    {
      title: '八字健康運分析',
      description: '從八字看健康，提前預防疾病風險',
      href: '/bazi/health',
    },
    {
      title: '生肖配對算命',
      description: '12生肖配對查詢，緣分指數一測便知',
      href: '/shengxiao/peidui',
    },
    {
      title: '周公解夢大全',
      description: 'AI智能解夢，夢見什麼代表什麼？一查便知',
      href: '/jiemeng',
    },
  ];
}

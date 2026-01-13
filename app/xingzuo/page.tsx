import { Metadata } from 'next';
import Link from 'next/link';
import { Language } from '@/types';
import { generateSeoMetadata, generateArticleJsonLd, generateFAQJsonLd } from '@/components/SeoHead';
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
      title: '星座運勢 - 2026年12星座全年運勢解析 | 命理學習',
      description: '2026年12星座運勢完整解析，包含愛情、事業、財運、健康全方位預測。每日星座運勢、星座配對測試，立即查看你的星座運勢→',
      keywords: ['星座運勢', '12星座', '星座配對', '每日星座運勢', '星座愛情', '星座事業', '星座財運', '星座性格'],
      canonical: 'https://minglixuexi.com/xingzuo',
    },
    'zh-CN': {
      title: '星座运势 - 2026年12星座全年运势解析 | 命理学习',
      description: '2026年12星座运势完整解析，包含爱情、事业、财运、健康全方位预测。每日星座运势、星座配对测试，立即查看你的星座运势→',
      keywords: ['星座运势', '12星座', '星座配对', '每日星座运势', '星座爱情', '星座事业', '星座财运', '星座性格'],
      canonical: 'https://minglixuexi.com/xingzuo',
    },
    'en': {
      title: 'Horoscope 2026 - Complete 12 Zodiac Signs Fortune Analysis | Mingli Learning',
      description: 'Complete 2026 horoscope analysis for 12 zodiac signs, covering love, career, wealth, and health. Daily horoscope, zodiac compatibility test, check your fortune now→',
      keywords: ['horoscope 2026', '12 zodiac signs', 'zodiac compatibility', 'daily horoscope', 'zodiac love', 'zodiac career', 'zodiac wealth', 'zodiac personality'],
      canonical: 'https://minglixuexi.com/xingzuo',
    },
  };

  const config = seoConfig[lang];

  return generateSeoMetadata({
    title: config.title,
    description: config.description,
    keywords: config.keywords,
    canonical: config.canonical,
    alternateLanguages: {
      'zh-TW': 'https://minglixuexi.com/xingzuo',
      'zh-CN': 'https://minglixuexi.com/xingzuo?lang=zh-CN',
      'en': 'https://minglixuexi.com/xingzuo?lang=en',
    },
  }, lang);
}

// ==================== 12星座数据 ====================

const ZODIAC_SIGNS = [
  { id: 'baiyang', name: { 'zh-TW': '白羊座', 'zh-CN': '白羊座', en: 'Aries' }, date: '3/21-4/19', element: 'fire', icon: '♈' },
  { id: 'jinniu', name: { 'zh-TW': '金牛座', 'zh-CN': '金牛座', en: 'Taurus' }, date: '4/20-5/20', element: 'earth', icon: '♉' },
  { id: 'shuangzi', name: { 'zh-TW': '雙子座', 'zh-CN': '双子座', en: 'Gemini' }, date: '5/21-6/21', element: 'air', icon: '♊' },
  { id: 'juxie', name: { 'zh-TW': '巨蟹座', 'zh-CN': '巨蟹座', en: 'Cancer' }, date: '6/22-7/22', element: 'water', icon: '♋' },
  { id: 'shizi', name: { 'zh-TW': '獅子座', 'zh-CN': '狮子座', en: 'Leo' }, date: '7/23-8/22', element: 'fire', icon: '♌' },
  { id: 'chunv', name: { 'zh-TW': '處女座', 'zh-CN': '处女座', en: 'Virgo' }, date: '8/23-9/22', element: 'earth', icon: '♍' },
  { id: 'tiancheng', name: { 'zh-TW': '天秤座', 'zh-CN': '天秤座', en: 'Libra' }, date: '9/23-10/23', element: 'air', icon: '♎' },
  { id: 'tianxie', name: { 'zh-TW': '天蠍座', 'zh-CN': '天蝎座', en: 'Scorpio' }, date: '10/24-11/22', element: 'water', icon: '♏' },
  { id: 'sheshou', name: { 'zh-TW': '射手座', 'zh-CN': '射手座', en: 'Sagittarius' }, date: '11/23-12/21', element: 'fire', icon: '♐' },
  { id: 'mojie', name: { 'zh-TW': '摩羯座', 'zh-CN': '摩羯座', en: 'Capricorn' }, date: '12/22-1/19', element: 'earth', icon: '♑' },
  { id: 'shuiping', name: { 'zh-TW': '水瓶座', 'zh-CN': '水瓶座', en: 'Aquarius' }, date: '1/20-2/18', element: 'air', icon: '♒' },
  { id: 'shuangyu', name: { 'zh-TW': '雙魚座', 'zh-CN': '双鱼座', en: 'Pisces' }, date: '2/19-3/20', element: 'water', icon: '♓' },
];

// ==================== 页面内容 ====================

interface XingzuoPageProps {
  params: {
    lang: Language;
  };
}

export default function XingzuoPage({ params }: XingzuoPageProps) {
  const { lang = 'zh-TW' } = params;

  // 多语言内容
  const content = getContentByLanguage(lang);
  const faqs = getFAQsByLanguage(lang);
  const internalLinks = getInternalLinksByLanguage(lang);

  // 结构化数据
  const articleJsonLd = generateArticleJsonLd({
    title: content.title,
    description: content.metaDescription,
    publishDate: '2025-01-01',
    modifiedDate: '2026-01-13',
    authorName: '命理學習專業團隊',
    url: 'https://minglixuexi.com/xingzuo',
  }, lang);

  const faqJsonLd = generateFAQJsonLd(faqs);

  // 面包屑
  const breadcrumbItems = [
    ...generateHomeBreadcrumb(lang),
    { name: content.categoryTitle, href: '/xingzuo' },
  ];

  // 元素颜色映射
  const elementColors = {
    fire: 'from-red-500 to-orange-500',
    earth: 'from-amber-600 to-yellow-600',
    air: 'from-sky-400 to-cyan-400',
    water: 'from-blue-500 to-indigo-500',
  };

  return (
    <>
      {/* 结构化数据 */}
      {articleJsonLd}
      {faqJsonLd}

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

        {/* 12星座网格 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{content.zodiacGridTitle}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {ZODIAC_SIGNS.map((sign) => (
              <Link
                key={sign.id}
                href={`/xingzuo/${sign.id}`}
                className="group relative bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${elementColors[sign.element]} opacity-0 group-hover:opacity-10 transition-opacity`} />
                <div className="p-4 text-center">
                  <div className="text-4xl mb-2">{sign.icon}</div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                    {sign.name[lang]}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{sign.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 12星座对照表 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.zodiacTableTitle}</h2>
          <p className="text-gray-700 mb-4">{content.zodiacTableIntro}</p>

          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-300 rounded-lg">
              <thead className="bg-purple-50">
                <tr>
                  <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">{content.tableSign}</th>
                  <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">{content.tableDate}</th>
                  <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">{content.tableElement}</th>
                  <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">{content.tableTraits}</th>
                </tr>
              </thead>
              <tbody>
                {ZODIAC_SIGNS.map((sign, index) => (
                  <tr key={sign.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      <span className="mr-2">{sign.icon}</span>
                      {sign.name[lang]}
                    </td>
                    <td className="px-4 py-3 text-gray-700">{sign.date}</td>
                    <td className="px-4 py-3 text-gray-700">
                      <span className={`px-2 py-1 rounded text-xs ${
                        sign.element === 'fire' ? 'bg-red-100 text-red-700' :
                        sign.element === 'earth' ? 'bg-amber-100 text-amber-700' :
                        sign.element === 'air' ? 'bg-sky-100 text-sky-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {content.elements[sign.element]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 text-sm">{content.traits[index]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 星座运势详解 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.fortuneDetailTitle}</h2>
          <div className="space-y-6 text-gray-700 leading-relaxed">
            {content.fortuneDetailContent}
          </div>
        </section>

        {/* 星座配对 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.compatibilityTitle}</h2>
          <p className="text-gray-700 mb-4">{content.compatibilityIntro}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-bold text-red-900 mb-2">{content.bestMatch}</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>♈ {content.elements.fire} + ♑ {content.elements.earth}: 100%</li>
                <li>♉ {content.elements.earth} + ♍ {content.elements.earth}: 98%</li>
                <li>♊ {content.elements.air} + ♎ {content.elements.air}: 95%</li>
              </ul>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-bold text-blue-900 mb-2">{content.worstMatch}</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>♈ {content.elements.fire} + ♋ {content.elements.water}: 40%</li>
                <li>♉ {content.elements.earth} + ♏ {content.elements.water}: 45%</li>
                <li>♊ {content.elements.air} + ♓ {content.elements.water}: 50%</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 星座运势怎么看 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.howToReadTitle}</h2>
          <ol className="space-y-4 text-gray-700">
            {content.howToReadList.map((item, index) => (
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

        {/* 星座运程影响因素 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.factorsTitle}</h2>
          <ul className="space-y-3 text-gray-700">
            {content.factorsList.map((factor, index) => (
              <li key={index} className="flex items-start">
                <span className="text-purple-600 mr-2">•</span>
                <span><strong>{factor.name}:</strong> {factor.description}</span>
              </li>
            ))}
          </ul>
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
            href="/xingzuo"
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
  zodiacGridTitle: string;
  zodiacTableTitle: string;
  zodiacTableIntro: string;
  tableSign: string;
  tableDate: string;
  tableElement: string;
  tableTraits: string;
  elements: Record<string, string>;
  traits: string[];
  fortuneDetailTitle: string;
  fortuneDetailContent: React.ReactNode;
  compatibilityTitle: string;
  compatibilityIntro: string;
  bestMatch: string;
  worstMatch: string;
  howToReadTitle: string;
  howToReadList: Array<{ title: string; description: string }>;
  factorsTitle: string;
  factorsList: Array<{ name: string; description: string }>;
  faqTitle: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
  shareText: string;
}

function getContentByLanguage(lang: Language): Content {
  if (lang === 'en') {
    return {
      title: 'Horoscope 2026 - Complete 12 Zodiac Signs Fortune Analysis',
      metaDescription: 'Complete 2026 horoscope analysis for 12 zodiac signs, covering love, career, wealth, and health.',
      categoryTitle: 'Horoscope',
      intro: (
        <>
          <strong>Horoscope 2026</strong> brings complete fortune analysis for all 12 zodiac signs. Whether you want to know about love, career, wealth, or health, our professional astrologers provide detailed <strong>horoscope predictions</strong> to help you navigate through 2026. Click on your zodiac sign to discover your annual fortune!
        </>
      ),
      zodiacGridTitle: '12 Zodiac Signs 2026',
      zodiacTableTitle: '12 Zodiac Signs Reference Table',
      zodiacTableIntro: 'Learn the dates, elements, and key traits of each zodiac sign',
      tableSign: 'Zodiac Sign',
      tableDate: 'Date Range',
      tableElement: 'Element',
      tableTraits: 'Key Traits',
      elements: {
        fire: 'Fire',
        earth: 'Earth',
        air: 'Air',
        water: 'Water',
      },
      traits: [
        'Courageous, energetic, pioneering',
        'Reliable, patient, practical',
        'Adaptable, curious, witty',
        'Emotional, intuitive, protective',
        'Confident, ambitious, generous',
        'Analytical, helpful, perfectionist',
        'Diplomatic, graceful, social',
        'Passionate, resourceful, mysterious',
        'Optimistic, honest, philosophical',
        'Disciplined, responsible, ambitious',
        'Independent, humanitarian, clever',
        'Compassionate, artistic, intuitive',
      ],
      fortuneDetailTitle: 'What Does Horoscope 2026 Reveal?',
      fortuneDetailContent: (
        <>
          <p>
            <strong>Horoscope 2026</strong> analysis covers four major aspects of life:
          </p>
          <ul>
            <li><strong>Love Fortune:</strong> Relationship trends, compatibility, best timing for romance</li>
            <li><strong>Career Fortune:</strong> Professional development, job opportunities, leadership potential</li>
            <li><strong>Wealth Fortune:</strong> Financial prospects, investment timing, income growth</li>
            <li><strong>Health Fortune:</strong> Physical well-being, stress management, self-care advice</li>
          </ul>
          <p>
            Each zodiac sign experiences different planetary influences in 2026. Jupiter brings expansion and luck, Saturn demands discipline and responsibility, while Uranus brings unexpected changes. Understanding these influences helps you make the most of 2026.
          </p>
        </>
      ),
      compatibilityTitle: 'Zodiac Compatibility Analysis',
      compatibilityIntro: 'Check which zodiac signs are most compatible with you. Astrological compatibility is based on element harmony and planetary aspects.',
      bestMatch: 'Best Matches',
      worstMatch: 'Challenging Matches',
      howToReadTitle: 'How to Read Your Horoscope?',
      howToReadList: [
        {
          title: 'Know Your Sun Sign',
          description: 'Your Sun sign is determined by your birth date. It represents your core personality.',
        },
        {
          title: 'Check Your Rising Sign',
          description: 'Your Rising sign affects how others perceive you and your first impressions.',
        },
        {
          title: 'Understand Your Moon Sign',
          description: 'Your Moon sign reveals your emotional nature and inner needs.',
        },
        {
          title: 'Read Daily Horoscope',
          description: 'Check daily updates for immediate guidance and timing insights.',
        },
        {
          title: 'Analyze Yearly Forecast',
          description: 'Review annual predictions to plan major life decisions and goals.',
        },
      ],
      factorsTitle: 'What Affects Your Horoscope?',
      factorsList: [
        {
          name: 'Planetary Positions',
          description: 'The current positions of Sun, Moon, and planets affect your fortune',
        },
        {
          name: 'Houses',
          description: 'Different life areas are ruled by different houses in your birth chart',
        },
        {
          name: 'Aspects',
          description: 'Angles between planets create supportive or challenging energies',
        },
        {
          name: 'Transits',
          description: 'Current planet movements trigger specific areas of your life',
        },
        {
          name: 'Retrogrades',
          description: 'Planetary retrograde periods bring reflection and reassessment',
        },
      ],
      faqTitle: 'Frequently Asked Questions About Horoscope',
      ctaTitle: 'Ready to Discover Your 2026 Fortune?',
      ctaDescription: 'Click your zodiac sign above for complete 2026 horoscope analysis',
      ctaButton: 'View Your Horoscope',
      shareText: 'Share',
    };
  }

  if (lang === 'zh-CN') {
    return {
      title: '星座运势 - 2026年12星座全年运势解析',
      metaDescription: '2026年12星座运势完整解析，包含爱情、事业、财运、健康全方位预测。',
      categoryTitle: '星座运势',
      intro: (
        <>
          <strong>星座运势2026</strong>为您带来完整的12星座年度运势分析。无论您想了解爱情、事业、财运还是健康，我们的专业占星师都提供详细的<strong>星座运势预测</strong>，帮助您更好地规划2026年。点击您的星座，探索2026年的运势密码！
        </>
      ),
      zodiacGridTitle: '12星座2026运势',
      zodiacTableTitle: '12星座对照表',
      zodiacTableIntro: '了解每个星座的日期、元素和关键特质',
      tableSign: '星座',
      tableDate: '日期范围',
      tableElement: '元素',
      tableTraits: '主要特质',
      elements: {
        fire: '火象',
        earth: '土象',
        air: '风象',
        water: '水象',
      },
      traits: [
        '勇敢、热情、开拓',
        '可靠、耐心、务实',
        '适应力强、好奇、机智',
        '情感丰富、直觉强、保护欲',
        '自信、有野心、慷慨',
        '分析力强、乐于助人、完美主义',
        '外交手腕、优雅、社交能力强',
        '热情、资源丰富、神秘',
        '乐观、诚实、哲学思考',
        '自律、负责、有野心',
        '独立、人道主义、聪明',
        '富有同情心、艺术气质、直觉强',
      ],
      fortuneDetailTitle: '2026年星座运势详解',
      fortuneDetailContent: (
        <>
          <p>
            <strong>星座运势2026</strong>分析涵盖人生的四大方面：
          </p>
          <ul>
            <li><strong>爱情运势：</strong>感情趋势、配对分析、最佳恋爱时机</li>
            <li><strong>事业运势：</strong>职业发展、工作机会、领导潜力</li>
            <li><strong>财运运势：</strong>财务前景、投资时机、收入增长</li>
            <li><strong>健康运势：</strong>身体状态、压力管理、自我照顾建议</li>
          </ul>
          <p>
            每个星座在2026年都会受到不同的行星影响。木星带来扩张和好运，土星要求纪律和责任，天王星带来意外的变化。了解这些影响可以帮助你充分利用2026年。
          </p>
        </>
      ),
      compatibilityTitle: '星座配对分析',
      compatibilityIntro: '查看哪些星座与您最配。星座配对基于元素和谐度和行星相位。',
      bestMatch: '最佳配对',
      worstMatch: '挑战配对',
      howToReadTitle: '如何看星座运势？',
      howToReadList: [
        {
          title: '了解太阳星座',
          description: '太阳星座由出生日期决定，代表你的核心性格。',
        },
        {
          title: '查看上升星座',
          description: '上升星座影响他人对你的印象和你的第一印象。',
        },
        {
          title: '理解月亮星座',
          description: '月亮星座揭示你的情感本质和内在需求。',
        },
        {
          title: '阅读每日运势',
          description: '查看每日更新以获得即时指导时机。',
        },
        {
          title: '分析年度预测',
          description: '查看年度预测以规划重大人生决策和目标。',
        },
      ],
      factorsTitle: '什么影响星座运势？',
      factorsList: [
        {
          name: '行星位置',
          description: '太阳、月亮和行星的当前位置影响你的运势',
        },
        {
          name: '宫位',
          description: '不同的人生领域由你星盘中的不同宫位统治',
        },
        {
          name: '相位',
          description: '行星之间的角度产生支持或挑战能量',
        },
        {
          name: '行运',
          description: '当前行星运动触发你生活的特定领域',
        },
        {
          name: '逆行',
          description: '行星逆行期间带来反思和重新评估',
        },
      ],
      faqTitle: '星座运势常见问题',
      ctaTitle: '准备好发现你的2026运势了吗？',
      ctaDescription: '点击上方的星座查看完整的2026运势分析',
      ctaButton: '查看我的运势',
      shareText: '分享',
    };
  }

  // 繁体中文（默认）
  return {
    title: '星座運勢 - 2026年12星座全年運勢解析',
    metaDescription: '2026年12星座運勢完整解析，包含愛情、事業、財運、健康全方位預測。',
    categoryTitle: '星座運勢',
    intro: (
      <>
        <strong>星座運勢2026</strong>為您帶來完整的12星座年度運勢分析。無論您想了解愛情、事業、財運還是健康，我們的專業占星師都提供詳細的<strong>星座運勢預測</strong>，幫助您更好地規劃2026年。點擊您的星座，探索2026年的運勢密碼！已有超過10000位用戶通過我們的運勢分析找到了人生方向，現在就來了解你的星座運勢吧！
      </>
    ),
    zodiacGridTitle: '12星座2026運勢',
    zodiacTableTitle: '12星座對照表',
    zodiacTableIntro: '了解每個星座的日期、元素和關鍵特質',
    tableSign: '星座',
    tableDate: '日期範圍',
    tableElement: '元素',
    tableTraits: '主要特質',
    elements: {
      fire: '火象',
      earth: '土象',
      air: '風象',
      water: '水象',
    },
    traits: [
      '勇敢、熱情、開拓',
      '可靠、耐心、務實',
      '適應力強、好奇、機智',
      '情感豐富、直覺強、保護欲',
      '自信、有野心、慷慨',
      '分析力強、樂於助人、完美主義',
      '外交手腕、優雅、社交能力強',
      '熱情、資源豐富、神秘',
      '樂觀、誠實、哲學思考',
      '自律、負責、有野心',
      '獨立、人道主義、聰明',
      '富有同情心、藝術氣質、直覺強',
    ],
    fortuneDetailTitle: '2026年星座運勢詳解',
    fortuneDetailContent: (
      <>
        <p>
          <strong>星座運勢2026</strong>分析涵蓋人生的四大方面：
        </p>
        <ul>
          <li><strong>愛情運勢：</strong>感情趨勢、配對分析、最佳戀愛時機</li>
          <li><strong>事業運勢：</strong>職業發展、工作機會、領導潛力</li>
          <li><strong>財運運勢：</strong>財務前景、投資時機、收入增長</li>
          <li><strong>健康運勢：</strong>身體狀態、壓力管理、自我照顧建議</li>
        </ul>
        <p>
          每個星座在2026年都會受到不同的行星影響。木星帶來擴張和好運，土星要求紀律和責任，天王星帶來意外的變化。了解這些影響可以幫助你充分利用2026年。
        </p>
      </>
    ),
    compatibilityTitle: '星座配對分析',
    compatibilityIntro: '查看哪些星座與您最配。星座配對基於元素和諧度和行星相位。',
    bestMatch: '最佳配對',
    worstMatch: '挑戰配對',
    howToReadTitle: '如何看星座運勢？',
    howToReadList: [
      {
        title: '了解太陽星座',
        description: '太陽星座由出生日期決定，代表你的核心性格。',
      },
      {
        title: '查看上升星座',
        description: '上升星座影響他人對你的印象和你的第一印象。',
      },
      {
        title: '理解月亮星座',
        description: '月亮星座揭示你的情感本質和內在需求。',
      },
      {
        title: '閱讀每日運勢',
        description: '查看每日更新以獲得即時指導和時機。',
      },
      {
        title: '分析年度預測',
        description: '查看年度預測以規劃重大人生決策和目標。',
      },
    ],
    factorsTitle: '什麼影響星座運勢？',
    factorsList: [
      {
        name: '行星位置',
        description: '太陽、月亮和行星的當前位置影響你的運勢',
      },
      {
        name: '宮位',
        description: '不同的人生領域由你星盤中的不同宮位統治',
      },
      {
        name: '相位',
        description: '行星之間的角度產生支持或挑戰能量',
      },
      {
        name: '行運',
        description: '當前行星運動觸發你生活的特定領域',
      },
      {
        name: '逆行',
        description: '行星逆行期間帶來反思和重新評估',
      },
    ],
    faqTitle: '星座運勢常見問題',
    ctaTitle: '準備好發現你的2026運勢了嗎？',
    ctaDescription: '點擊上方的星座查看完整的2026運勢分析',
    ctaButton: '查看我的運勢',
    shareText: '分享',
  };
}

function getFAQsByLanguage(lang: Language) {
  if (lang === 'en') {
    return [
      {
        question: 'How accurate is horoscope prediction?',
        answer: 'Horoscope predictions are based on astrological calculations and planetary positions. While not scientifically proven, many people find guidance and inspiration in horoscope analysis.',
      },
      {
        question: 'What is the difference between Sun sign and Rising sign?',
        answer: 'Your Sun sign represents your core personality and is determined by your birth date. Your Rising sign (Ascendant) represents your outer personality and first impressions, determined by your birth time and location.',
      },
      {
        question: 'Can horoscope predict my future?',
        answer: 'Horoscope reveals trends and potentials based on planetary positions. It provides guidance for decision-making rather than absolute predictions of future events.',
      },
      {
        question: 'How often should I check my horoscope?',
        answer: 'You can check your daily horoscope for immediate guidance, monthly horoscope for medium-term planning, and yearly horoscope for long-term goals and major life decisions.',
      },
      {
        question: 'What is Mercury retrograde?',
        answer: 'Mercury retrograde occurs when Mercury appears to move backward in its orbit. It\'s associated with communication issues, travel delays, and technology problems. It\'s a time for reflection rather than starting new projects.',
      },
    ];
  }

  if (lang === 'zh-CN') {
    return [
      {
        question: '星座运势预测准确吗？',
        answer: '星座运势预测基于占星学计算和行星位置。虽然没有科学证明，但许多人从运势分析中找到指导和灵感。',
      },
      {
        question: '太阳星座和上升星座有什么区别？',
        answer: '太阳星座代表你的核心性格，由出生日期决定。上升星座（上升点）代表你的外在性格和第一印象，由出生时间和地点决定。',
      },
      {
        question: '星座运势能预测未来吗？',
        answer: '星座运势根据行星位置揭示趋势和可能性。它为决策提供指导，而不是对未来事件的绝对预测。',
      },
      {
        question: '多久查一次星座运势比较好？',
        answer: '你可以查看每日运势获取即时指导，每月运势进行中期规划，每年运势规划长期目标和重大人生决策。',
      },
      {
        question: '什么是水星逆行？',
        answer: '水星逆行是指水星看起来在轨道上向后移动的现象。它与沟通问题、旅行延误和技术问题有关。这是反思而不是开始新项目的时期。',
      },
    ];
  }

  return [
    {
      question: '星座運勢預測準確嗎？',
      answer: '星座運勢預測基於占星學計算和行星位置。雖然沒有科學證明，但許多人從運勢分析中找到指導和靈感。',
    },
    {
      question: '太陽星座和上升星座有什麼區別？',
      answer: '太陽星座代表你的核心性格，由出生日期決定。上升星座（上升點）代表你的外在性格和第一印象，由出生時間和地點決定。',
    },
    {
      question: '星座運勢能預測未來嗎？',
      answer: '星座運勢根據行星位置揭示趨勢和可能性。它為決策提供指導，而不是對未來事件的絕對預測。',
    },
    {
      question: '多久查一次星座運勢比較好？',
      answer: '你可以查看每日運勢獲取即時指導，每月運勢進行中期規劃，每年運勢規劃長期目標和重大人生決策。',
    },
    {
      question: '什麼是水星逆行？',
      answer: '水星逆行是指水星看起來在軌道上向後移動的現象。它與溝通問題、旅行延誤和技術問題有關。這是反思而不是開始新項目的時期。',
    },
  ];
}

function getInternalLinksByLanguage(lang: Language) {
  if (lang === 'en') {
    return [
      {
        title: 'Daily Horoscope',
        description: 'Check your daily fortune for all 12 zodiac signs',
        href: '/daily-horoscope',
      },
      {
        title: 'Zodiac Compatibility Test',
        description: 'Test your compatibility with any zodiac sign',
        href: '/zodiac-compatibility',
      },
      {
        title: 'Rising Sign Calculator',
        description: 'Calculate your rising sign with birth time',
        href: '/rising-sign',
      },
      {
        title: 'Moon Sign Analysis',
        description: 'Discover your emotional nature through moon sign',
        href: '/moon-sign',
      },
      {
        title: 'Love Horoscope 2026',
        description: 'Complete love fortune prediction for 2026',
        href: '/love-horoscope',
      },
      {
        title: 'Career Horoscope',
        description: 'Career development and job opportunities forecast',
        href: '/career-horoscope',
      },
      {
        title: 'Zodiac Personality Analysis',
        description: 'Deep dive into each zodiac sign\'s personality traits',
        href: '/zodiac-personality',
      },
      {
        title: 'Weekly Horoscope',
        description: 'Plan your week with astrological guidance',
        href: '/weekly-horoscope',
      },
    ];
  }

  if (lang === 'zh-CN') {
    return [
      {
        title: '每日星座运势',
        description: '查看12星座今日运势更新',
        href: '/daily-horoscope',
      },
      {
        title: '星座配对测试',
        description: '测试你与任何星座的配对指数',
        href: '/zodiac-compatibility',
      },
      {
        title: '上升星座查询',
        description: '根据出生时间计算你的上升星座',
        href: '/rising-sign',
      },
      {
        title: '月亮星座分析',
        description: '通过月亮星座了解你的情感本质',
        href: '/moon-sign',
      },
      {
        title: '星座爱情运势2026',
        description: '2026年完整爱情运势预测',
        href: '/love-horoscope',
      },
      {
        title: '星座事业运',
        description: '职业发展和工作机会预测',
        href: '/career-horoscope',
      },
      {
        title: '星座性格分析',
        description: '深入分析每个星座的性格特质',
        href: '/zodiac-personality',
      },
      {
        title: '每周星座运势',
        description: '用占星学指导规划你的一周',
        href: '/weekly-horoscope',
      },
    ];
  }

  return [
    {
      title: '每日星座運勢',
      description: '查看12星座今日運勢更新',
      href: '/daily-horoscope',
    },
    {
      title: '星座配對測試',
      description: '測試你與任何星座的配對指數',
      href: '/zodiac-compatibility',
    },
    {
      title: '上升星座查詢',
      description: '根據出生時間計算你的上升星座',
      href: '/rising-sign',
    },
    {
      title: '月亮星座分析',
      description: '通過月亮星座了解你的情感本質',
      href: '/moon-sign',
    },
    {
      title: '星座愛情運勢2026',
      description: '2026年完整愛情運勢預測',
      href: '/love-horoscope',
    },
    {
      title: '星座事業運',
      description: '職業發展和工作機會預測',
      href: '/career-horoscope',
    },
    {
      title: '星座性格分析',
      description: '深入分析每個星座的性格特質',
      href: '/zodiac-personality',
    },
    {
      title: '每週星座運勢',
      description: '用占星學指導規劃你的一週',
      href: '/weekly-horoscope',
    },
  ];
}

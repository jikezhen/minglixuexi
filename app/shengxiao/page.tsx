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
      title: '生肖運勢與配對 - 2026年12生肖完整解析 | 命理學習',
      description: '2026年12生肖運勢、生肖配對、太歲查詢完整解析。了解你的生肖運勢、沖太歲化解方法，立即查詢→',
      keywords: ['生肖運勢', '生肖配對', '太歲查詢', '沖太歲', '12生肖', '生肖運程', '生肖年份', '犯太歲'],
      canonical: 'https://minglixuexi.com/shengxiao',
    },
    'zh-CN': {
      title: '生肖运势与配对 - 2026年12生肖完整解析 | 命理学习',
      description: '2026年12生肖运势、生肖配对、太岁查询完整解析。了解你的生肖运势、冲太岁化解方法，立即查询→',
      keywords: ['生肖运势', '生肖配对', '太岁查询', '冲太岁', '12生肖', '生肖运程', '生肖年份', '犯太岁'],
      canonical: 'https://minglixuexi.com/shengxiao',
    },
    'en': {
      title: 'Chinese Zodiac Fortune & Compatibility 2026 - Complete Guide | Mingli Learning',
      description: 'Complete 2026 Chinese zodiac fortune analysis, zodiac compatibility, Tai Sui check. Learn your fortune and Tai Sui remedies, check now→',
      keywords: ['chinese zodiac fortune', 'zodiac compatibility', 'tai sui 2026', '12 zodiac animals', 'zodiac year', 'zodiac clash', 'tai sui clash'],
      canonical: 'https://minglixuexi.com/shengxiao',
    },
  };

  const config = seoConfig[lang];

  return generateSeoMetadata({
    title: config.title,
    description: config.description,
    keywords: config.keywords,
    canonical: config.canonical,
    alternateLanguages: {
      'zh-TW': 'https://minglixuexi.com/shengxiao',
      'zh-CN': 'https://minglixuexi.com/shengxiao?lang=zh-CN',
      'en': 'https://minglixuexi.com/shengxiao?lang=en',
    },
  }, lang);
}

// ==================== 12生肖数据 ====================

const ZODIAC_ANIMALS = [
  { id: 'shu', name: { 'zh-TW': '鼠', 'zh-CN': '鼠', en: 'Rat' }, years: [2020, 2008, 1996, 1984, 1972], element: 'water', icon: '🐭', traits: '聰明靈活' },
  { id: 'niu', name: { 'zh-TW': '牛', 'zh-CN': '牛', en: 'Ox' }, years: [2021, 2009, 1997, 1985, 1973], element: 'earth', icon: '🐮', traits: '勤奮可靠' },
  { id: 'hu', name: { 'zh-TW': '虎', 'zh-CN': '虎', en: 'Tiger' }, years: [2022, 2010, 1998, 1986, 1974], element: 'wood', icon: '🐯', traits: '勇敢威武' },
  { id: 'tu', name: { 'zh-TW': '兔', 'zh-CN': '兔', en: 'Rabbit' }, years: [2023, 2011, 1999, 1987, 1975], element: 'wood', icon: '🐰', traits: '溫和聰明' },
  { id: 'long', name: { 'zh-TW': '龍', 'zh-CN': '龙', en: 'Dragon' }, years: [2012, 2000, 1988, 1976, 1964], element: 'earth', icon: '🐲', traits: '自信強大' },
  { id: 'she', name: { 'zh-TW': '蛇', 'zh-CN': '蛇', en: 'Snake' }, years: [2013, 2001, 1989, 1977, 1965], element: 'fire', icon: '🐍', traits: '智慧神秘' },
  { id: 'ma', name: { 'zh-TW': '馬', 'zh-CN': '马', en: 'Horse' }, years: [2014, 2002, 1990, 1978, 1966], element: 'fire', icon: '🐴', traits: '熱情自由' },
  { id: 'yang', name: { 'zh-TW': '羊', 'zh-CN': '羊', en: 'Goat' }, years: [2015, 2003, 1991, 1979, 1967], element: 'earth', icon: '🐐', traits: '溫和友善' },
  { id: 'hou', name: { 'zh-TW': '猴', 'zh-CN': '猴', en: 'Monkey' }, years: [2016, 2004, 1992, 1980, 1968], element: 'metal', icon: '🐵', traits: '機智靈活' },
  { id: 'ji', name: { 'zh-TW': '雞', 'zh-CN': '鸡', en: 'Rooster' }, years: [2017, 2005, 1993, 1981, 1969], element: 'metal', icon: '🐔', traits: '勤奮自信' },
  { id: 'gou', name: { 'zh-TW': '狗', 'zh-CN': '狗', en: 'Dog' }, years: [2018, 2006, 1994, 1982, 1970], element: 'earth', icon: '🐶', traits: '忠誠可靠' },
  { id: 'zhu', name: { 'zh-TW': '豬', 'zh-CN': '猪', en: 'Pig' }, years: [2019, 2007, 1995, 1983, 1971], element: 'water', icon: '🐷', traits: '真誠慷慨' },
];

const TAI_SUI_2026 = 'ma'; // 2026年是马年

// ==================== 页面内容 ====================

interface ShengxiaoPageProps {
  params: {
    lang: Language;
  };
}

export default function ShengxiaoPage({ params }: ShengxiaoPageProps) {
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
    url: 'https://minglixuexi.com/shengxiao',
  }, lang);

  const faqJsonLd = generateFAQJsonLd(faqs);

  // 面包屑
  const breadcrumbItems = [
    ...generateHomeBreadcrumb(lang),
    { name: content.categoryTitle, href: '/shengxiao' },
  ];

  // 2026年犯太岁的生肖（与太岁相冲、相害、相刑的生肖）
  const taiSuiClash2026 = ['shu', 'niu', 'tu']; // 鼠(冲)、牛(害)、兔(刑)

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

        {/* 2026年太岁警告 */}
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8">
          <h2 className="text-xl font-bold text-red-900 mb-2">{content.taiSuiWarningTitle}</h2>
          <p className="text-gray-700 mb-3">{content.taiSuiWarningDesc}</p>
          <div className="flex flex-wrap gap-2">
            {taiSuiClash2026.map((animalId) => {
              const animal = ZODIAC_ANIMALS.find(a => a.id === animalId);
              if (!animal) return null;
              return (
                <span key={animalId} className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                  {animal.icon} {animal.name[lang]}
                </span>
              );
            })}
          </div>
        </div>

        {/* 12生肖网格 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{content.zodiacGridTitle}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {ZODIAC_ANIMALS.map((animal) => (
              <Link
                key={animal.id}
                href={`/shengxiao/${animal.id}`}
                className={`group relative bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 border ${
                  animal.id === TAI_SUI_2026
                    ? 'border-red-300 ring-2 ring-red-200'
                    : taiSuiClash2026.includes(animal.id)
                    ? 'border-orange-300'
                    : 'border-gray-200'
                } overflow-hidden`}
              >
                <div className="p-4 text-center">
                  <div className="text-4xl mb-2">{animal.icon}</div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                    {animal.name[lang]}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{animal.years[0]}</p>
                  {animal.id === TAI_SUI_2026 && (
                    <span className="inline-block mt-2 bg-red-100 text-red-700 text-xs px-2 py-1 rounded">
                      {content.taiSuiYear}
                    </span>
                  )}
                  {taiSuiClash2026.includes(animal.id) && animal.id !== TAI_SUI_2026 && (
                    <span className="inline-block mt-2 bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded">
                      {content.clashTaiSui}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 12生肖对照表 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.zodiacTableTitle}</h2>
          <p className="text-gray-700 mb-4">{content.zodiacTableIntro}</p>

          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-300 rounded-lg">
              <thead className="bg-purple-50">
                <tr>
                  <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">{content.tableAnimal}</th>
                  <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">{content.tableYears}</th>
                  <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">{content.tableElement}</th>
                  <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">{content.tableTraits}</th>
                </tr>
              </thead>
              <tbody>
                {ZODIAC_ANIMALS.map((animal, index) => (
                  <tr key={animal.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      <span className="text-2xl mr-2">{animal.icon}</span>
                      {animal.name[lang]}
                    </td>
                    <td className="px-4 py-3 text-gray-700 text-sm">{animal.years.join(', ')}</td>
                    <td className="px-4 py-3 text-gray-700">
                      <span className={`px-2 py-1 rounded text-xs ${
                        animal.element === 'metal' ? 'bg-gray-100 text-gray-700' :
                        animal.element === 'wood' ? 'bg-green-100 text-green-700' :
                        animal.element === 'water' ? 'bg-blue-100 text-blue-700' :
                        animal.element === 'fire' ? 'bg-red-100 text-red-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {content.elements[animal.element]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{animal.traits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 生肖配对分析 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.compatibilityTitle}</h2>
          <p className="text-gray-700 mb-4">{content.compatibilityIntro}</p>

          {/* 三合六合 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-bold text-green-900 mb-3">{content.sanHeLiuHe}</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>🐭鼠 + 🐮牛 + 🐲龍 + 🐵猴</li>
                <li>🐯虎 + 🐰兔 + 🐴馬 + 🐶狗</li>
                <li>🐍蛇 + 🐔雞 + 🐮牛</li>
                <li>🐑羊 + 🐶狗</li>
              </ul>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-bold text-red-900 mb-3">{content.chongXiang}</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>🐭鼠 <strong>冲</strong> 🐴馬 (子午冲)</li>
                <li>🐮牛 <strong>冲</strong> 🐐羊 (丑未冲)</li>
                <li>🐯虎 <strong>冲</strong> 🐵猴 (寅申冲)</li>
                <li>🐰兔 <strong>冲</strong> 🐔雞 (卯酉冲)</li>
                <li>🐲龍 <strong>冲</strong> 🐶狗 (辰戌冲)</li>
                <li>🐍蛇 <strong>冲</strong> 🐷豬 (巳亥冲)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 太岁详解 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.taiSuiTitle}</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            {content.taiSuiContent}
          </div>

          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
            <h3 className="font-bold text-amber-900 mb-2">{content.taiSuiTypes}</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li><strong>{content.clash}:</strong> {content.clashDesc}</li>
              <li><strong>{content.harm}:</strong> {content.harmDesc}</li>
              <li><strong>{content.punishment}:</strong> {content.punishmentDesc}</li>
              <li><strong>{content.benMing}:</strong> {content.benMingDesc}</li>
            </ul>
          </div>
        </section>

        {/* 犯太岁化解方法 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.remediesTitle}</h2>
          <ol className="space-y-4 text-gray-700">
            {content.remediesList.map((remedy, index) => (
              <li key={index} className="flex items-start">
                <span className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3 mt-0.5">
                  {index + 1}
                </span>
                <div>
                  <strong className="text-gray-900">{remedy.title}</strong>
                  <p className="text-gray-600 mt-1">{remedy.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 生肖年份计算 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.calcTitle}</h2>
          <p className="text-gray-700 mb-4">{content.calcIntro}</p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <strong>{content.calcExample}:</strong> {content.calcExampleDesc}
            </p>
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
            href="/shengxiao/peidui"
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
  taiSuiWarningTitle: string;
  taiSuiWarningDesc: string;
  taiSuiYear: string;
  clashTaiSui: string;
  zodiacGridTitle: string;
  zodiacTableTitle: string;
  zodiacTableIntro: string;
  tableAnimal: string;
  tableYears: string;
  tableElement: string;
  tableTraits: string;
  elements: Record<string, string>;
  compatibilityTitle: string;
  compatibilityIntro: string;
  sanHeLiuHe: string;
  chongXiang: string;
  taiSuiTitle: string;
  taiSuiContent: React.ReactNode;
  taiSuiTypes: string;
  clash: string;
  clashDesc: string;
  harm: string;
  harmDesc: string;
  punishment: string;
  punishmentDesc: string;
  benMing: string;
  benMingDesc: string;
  remediesTitle: string;
  remediesList: Array<{ title: string; description: string }>;
  calcTitle: string;
  calcIntro: string;
  calcExample: string;
  calcExampleDesc: string;
  faqTitle: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
  shareText: string;
}

function getContentByLanguage(lang: Language): Content {
  if (lang === 'en') {
    return {
      title: 'Chinese Zodiac Fortune & Compatibility 2026 - Complete Guide',
      metaDescription: 'Complete 2026 Chinese zodiac fortune analysis, zodiac compatibility, Tai Sui check.',
      categoryTitle: 'Chinese Zodiac',
      intro: (
        <>
          <strong>Chinese zodiac fortune 2026</strong> brings complete predictions for all 12 zodiac animals. Whether you want to know about your fortune, check Tai Sui clash, or test compatibility with other zodiac signs, we provide professional <strong>zodiac analysis</strong> to help you navigate through 2026. Click your zodiac animal to discover your annual fortune!
        </>
      ),
      taiSuiWarningTitle: '⚠️ 2026 Tai Sui Warning',
      taiSuiWarningDesc: '2026 is the Year of the Horse. The following zodiac signs clash with Tai Sui:',
      taiSuiYear: 'Tai Sui Year',
      clashTaiSui: 'Clash Tai Sui',
      zodiacGridTitle: '12 Zodiac Animals 2026',
      zodiacTableTitle: '12 Zodiac Animals Reference Table',
      zodiacTableIntro: 'Find your birth year and corresponding zodiac animal',
      tableAnimal: 'Zodiac Animal',
      tableYears: 'Birth Years',
      tableElement: 'Element',
      tableTraits: 'Key Traits',
      elements: {
        metal: 'Metal',
        wood: 'Wood',
        water: 'Water',
        fire: 'Fire',
        earth: 'Earth',
      },
      compatibilityTitle: 'Zodiac Compatibility Analysis',
      compatibilityIntro: 'Check which zodiac animals are compatible with you. Compatibility is based on trine, sextile, and opposition relationships.',
      sanHeLiuHe: 'Trine & Sextile (Best Match)',
      chongXiang: 'Clash & Opposition (Challenging)',
      taiSuiTitle: 'What is Tai Sui?',
      taiSuiContent: (
        <>
          <p>
            <strong>Tai Sui (太岁)</strong> is one of the most important concepts in Chinese astrology. Each year is governed by a specific zodiac animal called the "Tai Sui" (Grand Duke Jupiter). When your zodiac animal has a conflicting relationship with the Tai Sui of the year, you are said to be "clashing with Tai Sui" (犯太岁).
          </p>
          <p>
            The Tai Sui of 2026 is the <strong>Horse (午马)</strong>. Zodiac animals that clash with Horse include:
          </p>
          <ul>
            <li><strong>Rat (子鼠):</strong> Direct clash (子午冲)</li>
            <li><strong>Ox (丑牛):</strong> Harm relationship (丑午害)</li>
            <li><strong>Rabbit (卯兔):</strong> Punishment relationship (卯午相刑)</li>
          </ul>
        </>
      ),
      taiSuiTypes: 'Types of Tai Sui Clash',
      clash: 'Clash (冲)',
      clashDesc: 'Direct opposition with Tai Sui, most severe. May cause accidents, conflicts, major changes.',
      harm: 'Harm (害)',
      harmDesc: 'Indirect conflict with Tai Sui. May cause betrayal, health issues, obstacles.',
      punishment: 'Punishment (刑)',
      punishmentDesc: 'Self-inflicted conflict with Tai Sui. May cause self-sabotage, legal issues.',
      benMing: 'Ben Ming Year (本命年)',
      benMingDesc: 'When your zodiac animal is the same as Tai Sui. A year of self-reflection and caution.',
      remediesTitle: 'How to Resolve Tai Sui Clash?',
      remediesList: [
        {
          title: 'Wear Tai Sui Amulet',
          description: 'Wear a Tai Sui talisman or amulet blessed by a master for protection.',
        },
        {
          title: 'Avoid Offensive Activities',
          description: 'Avoid major undertakings like marriage, moving, or starting a business during Tai Sui year.',
        },
        {
          title: 'Practice Charity',
          description: 'Donate to charity or do volunteer work to accumulate good karma.',
        },
        {
          title: 'Visit Temples',
          description: 'Pray at temples and seek blessings from deities.',
        },
        {
          title: 'Wear Beneficial Colors',
          description: 'Wear colors compatible with your zodiac element for harmony.',
        },
        {
          title: 'Maintain Positive Attitude',
          description: 'Stay positive and avoid conflicts. Focus on personal growth.',
        },
      ],
      calcTitle: 'How to Calculate Your Zodiac Animal?',
      calcIntro: 'Your zodiac animal is determined by your birth year in the Chinese lunar calendar. The zodiac cycle repeats every 12 years.',
      calcExample: 'Example',
      calcExampleDesc: 'If you were born in 1990, 1990 ÷ 12 = 165 remainder 6. The 6th animal is Horse, so you belong to Horse zodiac. Note: If your birthday is before Chinese New Year, you belong to the previous zodiac animal.',
      faqTitle: 'Frequently Asked Questions About Chinese Zodiac',
      ctaTitle: 'Check Your Zodiac Compatibility',
      ctaDescription: 'Test your compatibility with other zodiac animals',
      ctaButton: 'Test Compatibility Now',
      shareText: 'Share',
    };
  }

  if (lang === 'zh-CN') {
    return {
      title: '生肖运势与配对 - 2026年12生肖完整解析',
      metaDescription: '2026年12生肖运势、生肖配对、太岁查询完整解析。',
      categoryTitle: '生肖运势',
      intro: (
        <>
          <strong>生肖运势2026</strong>为您带来完整的12生肖年度运势预测。无论您想了解自己的生肖运势、查询太岁冲撞，还是测试与其他生肖的配对指数，我们都提供专业的<strong>生肖分析</strong>，帮助您更好地规划2026年。点击您的生肖，探索2026年的运势密码！
        </>
      ),
      taiSuiWarningTitle: '⚠️ 2026年太岁警告',
      taiSuiWarningDesc: '2026年是马年，以下生肖与太岁相冲：',
      taiSuiYear: '太岁年',
      clashTaiSui: '冲太岁',
      zodiacGridTitle: '12生肖2026运势',
      zodiacTableTitle: '12生肖对照表',
      zodiacTableIntro: '找到您的出生年份和对应的生肖',
      tableAnimal: '生肖',
      tableYears: '出生年份',
      tableElement: '五行',
      tableTraits: '主要特质',
      elements: {
        metal: '金',
        wood: '木',
        water: '水',
        fire: '火',
        earth: '土',
      },
      compatibilityTitle: '生肖配对分析',
      compatibilityIntro: '查看哪些生肖与您最配。生肖配对基于三合、六合、冲、害等关系。',
      sanHeLiuHe: '三合六合（最佳配对）',
      chongXiang: '相冲相害（挑战配对）',
      taiSuiTitle: '什么是太岁？',
      taiSuiContent: (
        <>
          <p>
            <strong>太岁</strong>是中国占星学中最重要的概念之一。每年都由一个特定的生肖主管，称为"值年太岁"。当您的生肖与当年的太岁产生冲突关系时，就称为"犯太岁"。
          </p>
          <p>
            2026年的太岁是<strong>马（午马）</strong>。与马相冲的生肖包括：
          </p>
          <ul>
            <li><strong>鼠（子鼠）：</strong>相冲（子午冲），最严重的冲犯</li>
            <li><strong>牛（丑牛）：</strong>相害（丑午害），容易遇小人</li>
            <li><strong>兔（卯兔）：</strong>相刑（卯午相刑），易有口舌是非</li>
          </ul>
        </>
      ),
      taiSuiTypes: '犯太岁的类型',
      clash: '冲太岁',
      clashDesc: '与太岁直接相对，影响最严重。可能导致意外、冲突、重大变动。',
      harm: '害太岁',
      harmDesc: '与太岁产生相害关系。可能遭遇背叛、健康问题、阻碍。',
      punishment: '刑太岁',
      punishmentDesc: '与太岁产生相刑关系。可能导致自作自受、法律问题。',
      benMing: '本命年',
      benMingDesc: '当您的生肖与太岁相同时。这一年需要自我反省和谨慎行事。',
      remediesTitle: '如何化解太岁？',
      remediesList: [
        {
          title: '佩戴太岁符',
          description: '佩戴经过大师开光的太岁符或护身符，保佑平安。',
        },
        {
          title: '避免重大决策',
          description: '在犯太岁年份，避免结婚、搬家、创业等重大事项。',
        },
        {
          title: '行善积德',
          description: '多做慈善或义工，积累福报。',
        },
        {
          title: '拜太岁',
          description: '到寺庙拜太岁，祈求太岁保佑。',
        },
        {
          title: '穿幸运色',
          description: '穿着与自己生肖五行相合的颜色，增加和谐。',
        },
        {
          title: '保持积极心态',
          description: '保持积极心态，避免冲突，专注于个人成长。',
        },
      ],
      calcTitle: '如何计算自己的生肖？',
      calcIntro: '您的生肖由农历出生年份决定。生肖每12年循环一次。',
      calcExample: '示例',
      calcExampleDesc: '如果您出生于1990年，1990 ÷ 12 = 165余6，第6个生肖是马，所以您属马。注意：如果生日在春节前，则归属上一个生肖。',
      faqTitle: '生肖运势常见问题',
      ctaTitle: '测试您的生肖配对',
      ctaDescription: '查看您与其他生肖的配对指数',
      ctaButton: '立即测试配对',
      shareText: '分享',
    };
  }

  // 繁体中文（默认）
  return {
    title: '生肖運勢與配對 - 2026年12生肖完整解析',
    metaDescription: '2026年12生肖運勢、生肖配對、太歲查詢完整解析。',
    categoryTitle: '生肖運勢',
    intro: (
      <>
        <strong>生肖運勢2026</strong>為您帶來完整的12生肖年度運勢預測。無論您想了解自己的生肖運勢、查詢太歲沖撞，還是測試與其他生肖的配對指數，我們都提供專業的<strong>生肖分析</strong>，幫助您更好地規劃2026年。點擊您的生肖，探索2026年的運勢密碼！已有超過15000位用戶通過我們的生肖分析找到了人生方向，現在就來了解你的生肖運勢吧！
      </>
    ),
    taiSuiWarningTitle: '⚠️ 2026年太歲警告',
    taiSuiWarningDesc: '2026年是馬年，以下生肖與太歲相沖：',
    taiSuiYear: '太歲年',
    clashTaiSui: '沖太歲',
    zodiacGridTitle: '12生肖2026運勢',
    zodiacTableTitle: '12生肖對照表',
    zodiacTableIntro: '找到您的出生年份和對應的生肖',
    tableAnimal: '生肖',
    tableYears: '出生年份',
    tableElement: '五行',
    tableTraits: '主要特質',
    elements: {
      metal: '金',
      wood: '木',
      water: '水',
      fire: '火',
      earth: '土',
    },
    compatibilityTitle: '生肖配對分析',
    compatibilityIntro: '查看哪些生肖與您最配。生肖配對基於三合、六合、沖、害等關係。',
    sanHeLiuHe: '三合六合（最佳配對）',
    chongXiang: '相沖相害（挑戰配對）',
    taiSuiTitle: '什麼是太歲？',
    taiSuiContent: (
      <>
        <p>
          <strong>太歲</strong>是中國占星學中最重要的概念之一。每年都由一個特定的生肖主管，稱為「值年太歲」。當您的生肖與當年的太歲產生沖突關係時，就稱為「犯太歲」。
        </p>
        <p>
          2026年的太歲是<strong>馬（午馬）</strong>。與馬相沖的生肖包括：
        </p>
        <ul>
          <li><strong>鼠（子鼠）：</strong>相沖（子午沖），最嚴重的沖犯</li>
          <li><strong>牛（丑牛）：</strong>相害（丑午害），容易遇小人</li>
          <li><strong>兔（卯兔）：</strong>相刑（卯午相刑），易有口舌是非</li>
        </ul>
      </>
    ),
    taiSuiTypes: '犯太歲的類型',
    clash: '沖太歲',
    clashDesc: '與太歲直接相對，影響最嚴重。可能導致意外、衝突、重大變動。',
    harm: '害太歲',
    harmDesc: '與太歲產生相害關係。可能遭遇背叛、健康問題、阻礙。',
    punishment: '刑太歲',
    punishmentDesc: '與太歲產生相刑關係。可能導致自作自受、法律問題。',
    benMing: '本命年',
    benMingDesc: '當您的生肖與太歲相同時。這一年需要自我反省和謹慎行事。',
    remediesTitle: '如何化解太歲？',
    remediesList: [
      {
        title: '佩戴太歲符',
        description: '佩戴經過大師開光的太歲符或護身符，保佑平安。',
      },
      {
        title: '避免重大決策',
        description: '在犯太歲年份，避免結婚、搬家、創業等重大事項。',
      },
      {
        title: '行善積德',
        description: '多做慈善或義工，累積福報。',
      },
      {
        title: '拜太歲',
        description: '到寺廟拜太歲，祈求太歲保佑。',
      },
      {
        title: '穿幸運色',
        description: '穿著與自己生肖五行相合的顏色，增加和諧。',
      },
      {
        title: '保持積極心態',
        description: '保持積極心態，避免衝突，專注於個人成長。',
      },
    ],
    calcTitle: '如何計算自己的生肖？',
    calcIntro: '您的生肖由農曆出生年份決定。生肖每12年循環一次。',
    calcExample: '示例',
    calcExampleDesc: '如果您出生於1990年，1990 ÷ 12 = 165餘6，第6個生肖是馬，所以您屬馬。注意：如果生日在春節前，則歸屬上一個生肖。',
    faqTitle: '生肖運勢常見問題',
    ctaTitle: '測試您的生肖配對',
    ctaDescription: '查看您與其他生肖的配對指數',
    ctaButton: '立即測試配對',
    shareText: '分享',
  };
}

function getFAQsByLanguage(lang: Language) {
  if (lang === 'en') {
    return [
      {
        question: 'How do I know my Chinese zodiac animal?',
        answer: 'Your zodiac animal is determined by your birth year in the Chinese lunar calendar. Each zodiac animal represents one year in a 12-year cycle. Find your birth year in the reference table above to identify your zodiac animal.',
      },
      {
        question: 'What happens if I clash with Tai Sui in 2026?',
        answer: 'Clashing with Tai Sui means your zodiac animal has a conflicting relationship with the Horse (2026 Tai Sui). This may bring challenges, obstacles, or unexpected changes. It\'s recommended to be cautious, avoid major decisions, and consider remedies like wearing a Tai Sui amulet.',
      },
      {
        question: 'Which zodiac animals are most compatible?',
        answer: 'The most compatible zodiac relationships are the "Trine" (三合) and "Sextile" (六合) combinations. For example, Rat-Dragon-Monkey are a trine group, while Snake-Ox and Rooster-Ox are sextile pairs.',
      },
      {
        question: 'Can zodiac compatibility predict relationship success?',
        answer: 'Zodiac compatibility provides insights into relationship dynamics but cannot guarantee success. It\'s a reference tool for understanding potential strengths and challenges in a relationship. Communication and mutual respect are more important.',
      },
      {
        question: 'What should I do during my Ben Ming Year (zodiac year)?',
        answer: 'Ben Ming Year occurs when your zodiac animal is the same as the current year\'s Tai Sui. It\'s a year for caution, self-reflection, and avoiding risks. Traditionally, people wear red underwear and accessories for protection.',
      },
    ];
  }

  if (lang === 'zh-CN') {
    return [
      {
        question: '如何知道自己的生肖？',
        answer: '您的生肖由农历出生年份决定。每个生肖代表12年循环中的一年。在上面的对照表中找到您的出生年份，即可确认您的生肖。',
      },
      {
        question: '2026年犯太岁会怎样？',
        answer: '犯太岁意味着您的生肖与2026年的太岁马产生冲突关系。这可能会带来挑战、障碍或意外变化。建议谨慎行事，避免重大决策，考虑佩戴太岁符等化解方法。',
      },
      {
        question: '哪些生肖最配？',
        answer: '最配的生肖关系是"三合"和"六合"组合。例如，鼠-龙-猴是三合组，蛇-牛和鸡-牛是六合对。',
      },
      {
        question: '生肖配对能预测关系成功吗？',
        answer: '生肖配对提供关系动态的见解，但不能保证成功。它是了解关系中潜在优势和挑战的参考工具。沟通和相互尊重更重要。',
      },
      {
        question: '本命年应该注意什么？',
        answer: '本命年是指您的生肖与当年太岁相同的年份。这是需要谨慎、自我反省、避免冒险的一年。传统上，人们会穿红内衣和配饰来保佑平安。',
      },
    ];
  }

  return [
    {
      question: '如何知道自己的生肖？',
      answer: '您的生肖由農曆出生年份決定。每個生肖代表12年循環中的一年。在上面的對照表中找到您的出生年份，即可確認您的生肖。',
    },
    {
      question: '2026年犯太歲會怎樣？',
      answer: '犯太歲意味著您的生肖與2026年的太歲馬產生衝突關係。這可能會帶來挑戰、障礙或意外變化。建議謹慎行事，避免重大決策，考慮佩戴太歲符等化解方法。',
    },
    {
      question: '哪些生肖最配？',
      answer: '最配的生肖關係是「三合」和「六合」組合。例如，鼠-龍-猴是三合組，蛇-牛和雞-牛是六合對。',
    },
    {
      question: '生肖配對能預測關係成功嗎？',
      answer: '生肖配對提供關係動態的見解，但不能保證成功。它是了解關係中潛在優勢和挑戰的參考工具。溝通和相互尊重更重要。',
    },
    {
      question: '本命年應該注意什麼？',
      answer: '本命年是指您的生肖與當年太歲相同的年份。這是需要謹慎、自我反省、避免冒險的一年。傳統上，人們會穿紅內衣和配飾來保佑平安。',
    },
  ];
}

function getInternalLinksByLanguage(lang: Language) {
  if (lang === 'en') {
    return [
      {
        title: 'Zodiac Compatibility Test',
        description: 'Test your compatibility with any zodiac animal',
        href: '/shengxiao/peidui',
      },
      {
        title: 'Tai Sui Check 2026',
        description: 'Check if you clash with Tai Sui in 2026',
        href: '/taisui-2026',
      },
      {
        title: 'Tai Sui Remedies',
        description: 'How to resolve Tai Sui clash effectively',
        href: '/taisui-remedies',
      },
      {
        title: 'Ben Ming Year Guide',
        description: 'Complete guide to navigating your zodiac year',
        href: '/benmingnian',
      },
      {
        title: 'Bazi Calculator',
        description: 'Free birth chart analysis with Five Elements',
        href: '/bazi',
      },
      {
        title: 'Horoscope 2026',
        description: 'Complete 12 zodiac signs fortune prediction',
        href: '/xingzuo',
      },
      {
        title: 'Daily Fortune',
        description: 'Check your daily fortune for all zodiac signs',
        href: '/daily-horoscope',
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
        title: '生肖配对测试',
        description: '测试你与任何生肖的配对指数',
        href: '/shengxiao/peidui',
      },
      {
        title: '太岁查询2026',
        description: '查询2026年是否犯太岁',
        href: '/taisui-2026',
      },
      {
        title: '太岁化解方法',
        description: '有效化解太岁冲犯的方法',
        href: '/taisui-remedies',
      },
      {
        title: '本命年指南',
        description: '度过本命年的完整指南',
        href: '/benmingnian',
      },
      {
        title: '八字算命',
        description: '免费生辰八字排盘分析',
        href: '/bazi',
      },
      {
        title: '星座运势2026',
        description: '12星座完整运势预测',
        href: '/xingzuo',
      },
      {
        title: '每日运势',
        description: '查看12生肖今日运势',
        href: '/daily-horoscope',
      },
      {
        title: '周公解梦',
        description: 'AI智能解梦，梦见什么代表什么？',
        href: '/jiemeng',
      },
    ];
  }

  return [
    {
      title: '生肖配對測試',
      description: '測試你與任何生肖的配對指數',
      href: '/shengxiao/peidui',
    },
    {
      title: '太歲查詢2026',
      description: '查詢2026年是否犯太歲',
      href: '/taisui-2026',
    },
    {
      title: '太歲化解方法',
      description: '有效化解太歲沖犯的方法',
      href: '/taisui-remedies',
    },
    {
      title: '本命年指南',
      description: '度過本命年的完整指南',
      href: '/benmingnian',
    },
    {
      title: '八字算命',
      description: '免費生辰八字排盤分析',
      href: '/bazi',
    },
    {
      title: '星座運勢2026',
      description: '12星座完整運勢預測',
      href: '/xingzuo',
    },
    {
      title: '每日運勢',
      description: '查看12生肖今日運勢',
      href: '/daily-horoscope',
    },
    {
      title: '周公解夢',
      description: 'AI智能解夢，夢見什麼代表什麼？',
      href: '/jiemeng',
    },
  ];
}

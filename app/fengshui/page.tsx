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
      title: '風水布局知識 - 居家辦公風水學2026 | 命理學習',
      description: '專業風水布局知識，包含居家風水、辦公風水、財位擺設、化煞方法。已幫助數千用戶改善運勢，立即學習→',
      keywords: ['風水布局', '居家風水', '辦公風水', '財位擺設', '化煞方法', '風水擺件', '風水學', '風水入門'],
      canonical: 'https://minglixuexi.com/fengshui',
    },
    'zh-CN': {
      title: '风水布局知识 - 居家办公风水学2026 | 命理学习',
      description: '专业风水布局知识，包含居家风水、办公风水、财位摆设、化煞方法。已帮助数千用户改善运势，立即学习→',
      keywords: ['风水布局', '居家风水', '办公风水', '财位摆设', '化煞方法', '风水摆件', '风水学', '风水入门'],
      canonical: 'https://minglixuexi.com/fengshui',
    },
    'en': {
      title: 'Feng Shui Layout Knowledge - Home & Office Feng Shui 2026 | Mingli Learning',
      description: 'Professional Feng Shui layout guide, including home Feng Shui, office Feng Shui, wealth position setup, sha killing remedies. Helped thousands improve their fortune, learn now→',
      keywords: ['feng shui layout', 'home feng shui', 'office feng shui', 'wealth position', 'sha killing remedies', 'feng shui items', 'feng shui basics'],
      canonical: 'https://minglixuexi.com/fengshui',
    },
  };

  const config = seoConfig[lang];

  return generateSeoMetadata({
    title: config.title,
    description: config.description,
    keywords: config.keywords,
    canonical: config.canonical,
    alternateLanguages: {
      'zh-TW': 'https://minglixuexi.com/fengshui',
      'zh-CN': 'https://minglixuexi.com/fengshui?lang=zh-CN',
      'en': 'https://minglixuexi.com/fengshui?lang=en',
    },
  }, lang);
}

// ==================== 页面内容 ====================

interface FengshuiPageProps {
  params: {
    lang: Language;
  };
}

export default function FengshuiPage({ params }: FengshuiPageProps) {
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
    url: 'https://minglixuexi.com/fengshui',
  }, lang);

  const faqJsonLd = generateFAQJsonLd(faqs);

  // 面包屑
  const breadcrumbItems = [
    ...generateHomeBreadcrumb(lang),
    { name: content.categoryTitle, href: '/fengshui' },
  ];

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

        {/* 什么是风水 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.whatIsFengshui}</h2>
          <div className="text-gray-700 space-y-4 leading-relaxed">
            {content.whatIsFengshuiContent}
          </div>
        </section>

        {/* 八卦方位图 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.baguaTitle}</h2>
          <p className="text-gray-700 mb-4">{content.baguaIntro}</p>

          <div className="grid grid-cols-3 md:grid-cols-9 gap-2 mb-6">
            {content.baguaData.map((item, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-3 text-center">
                <div className="text-2xl mb-1">{item.trigram}</div>
                <div className="text-sm font-semibold text-gray-900">{item.name}</div>
                <div className="text-xs text-gray-500 mt-1">{item.aspect}</div>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-bold text-blue-900 mb-2">{content.centerTitle}</h3>
            <p className="text-sm text-gray-700">{content.centerDesc}</p>
          </div>
        </section>

        {/* 居家风水布局 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.homeFengshuiTitle}</h2>
          <div className="space-y-6">
            {content.homeFengshuiList.map((item, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <ul className="space-y-2 text-gray-700">
                  {item.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 办公室风水 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.officeFengshuiTitle}</h2>
          <div className="space-y-6">
            {content.officeFengshuiList.map((item, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <ul className="space-y-2 text-gray-700">
                  {item.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 财位摆设 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.wealthPositionTitle}</h2>
          <p className="text-gray-700 mb-4">{content.wealthPositionIntro}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <h3 className="font-bold text-amber-900 mb-3">{content.findingWealthPosition}</h3>
              <ol className="space-y-2 text-sm text-gray-700 list-decimal list-inside">
                {content.findingWealthSteps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-bold text-green-900 mb-3">{content.wealthItems}</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {content.wealthItemList.map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <strong>{content.warning}:</strong> {content.wealthWarning}
            </p>
          </div>
        </section>

        {/* 化煞方法 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.shaRemediesTitle}</h2>
          <p className="text-gray-700 mb-4">{content.shaRemediesIntro}</p>

          <div className="space-y-4">
            {content.shaTypes.map((sha, index) => (
              <div key={index} className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h3 className="font-bold text-red-900 mb-2">{sha.type}</h3>
                <p className="text-sm text-gray-700 mb-2">{sha.description}</p>
                <p className="text-sm text-gray-700">
                  <strong>{content.remedy}:</strong> {sha.remedy}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 风水摆件推荐 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.fengshuiItemsTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {content.fengshuiItems.map((item, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                <div className="text-4xl mb-2">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{item.effect}</p>
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                  {item.placement}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 风水颜色选择 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.colorsTitle}</h2>
          <p className="text-gray-700 mb-4">{content.colorsIntro}</p>

          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-300 rounded-lg">
              <thead className="bg-purple-50">
                <tr>
                  <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">{content.element}</th>
                  <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">{content.color}</th>
                  <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">{content.direction}</th>
                  <th className="px-4 py-3 text-left text-purple-900 font-semibold border-b">{content.usage}</th>
                </tr>
              </thead>
              <tbody>
                {content.colorTable.map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-medium text-gray-900">{row.element}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center space-x-2">
                        <div className={`w-6 h-6 rounded ${row.colorClass}`}></div>
                        <span className="text-gray-700">{row.color}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{row.direction}</td>
                    <td className="px-4 py-3 text-gray-700">{row.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
            href="/bazi"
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
  whatIsFengshui: string;
  whatIsFengshuiContent: React.ReactNode;
  baguaTitle: string;
  baguaIntro: string;
  baguaData: Array<{ trigram: string; name: string; aspect: string }>;
  centerTitle: string;
  centerDesc: string;
  homeFengshuiTitle: string;
  homeFengshuiList: Array<{ title: string; tips: string[] }>;
  officeFengshuiTitle: string;
  officeFengshuiList: Array<{ title: string; tips: string[] }>;
  wealthPositionTitle: string;
  wealthPositionIntro: string;
  findingWealthPosition: string;
  findingWealthSteps: string[];
  wealthItems: string;
  wealthItemList: string[];
  warning: string;
  wealthWarning: string;
  shaRemediesTitle: string;
  shaRemediesIntro: string;
  shaTypes: Array<{ type: string; description: string; remedy: string }>;
  remedy: string;
  fengshuiItemsTitle: string;
  fengshuiItems: Array<{ icon: string; name: string; effect: string; placement: string }>;
  colorsTitle: string;
  colorsIntro: string;
  element: string;
  color: string;
  direction: string;
  usage: string;
  colorTable: Array<{ element: string; color: string; colorClass: string; direction: string; usage: string }>;
  faqTitle: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
  shareText: string;
}

function getContentByLanguage(lang: Language): Content {
  if (lang === 'en') {
    return {
      title: 'Feng Shui Layout Knowledge - Home & Office Feng Shui 2026',
      metaDescription: 'Professional Feng Shui layout guide for home and office.',
      categoryTitle: 'Feng Shui',
      intro: (
        <>
          <strong>Feng Shui layout</strong> is the ancient Chinese art of arranging your environment to harmonize with natural energies. Whether for <strong>home Feng Shui</strong> or <strong>office Feng Shui</strong>, proper layout can improve your wealth, health, and relationships. Our comprehensive guide covers wealth positions, sha killing remedies, and Feng Shui items to help you create an auspicious living space!
        </>
      ),
      whatIsFengshui: 'What is Feng Shui?',
      whatIsFengshuiContent: (
        <>
          <p>
            <strong>Feng Shui (风水)</strong> literally means "wind-water" and is an ancient Chinese philosophical system of harmonizing everyone with the surrounding environment. It is one of the Five Arts of Chinese Metaphysics.
          </p>
          <p>
            The core principle of <strong>Feng Shui</strong> is the manipulation and direction of "Qi" (life force energy) based on the theory of Yin-Yang and Five Elements. By properly arranging your living and working spaces, you can:
          </p>
          <ul>
            <li>Enhance wealth and prosperity</li>
            <li>Improve health and well-being</li>
            <li>Strengthen relationships and marriage</li>
            <li>Boost career and academic success</li>
            <li>Create peace and harmony at home</li>
          </ul>
        </>
      ),
      baguaTitle: 'The Eight Trigrams (Bagua) Map',
      baguaIntro: 'The Bagua is the fundamental tool in Feng Shui, representing eight directions and their corresponding aspects of life.',
      baguaData: [
        { trigram: '☰', name: 'Qian', aspect: 'Father/Northwest' },
        { trigram: '☱', name: 'Dui', aspect: ' youngest Daughter/West' },
        { trigram: '☲', name: 'Li', aspect: 'Middle Daughter/South' },
        { trigram: '☳', name: 'Zhen', aspect: 'Eldest Son/East' },
        { trigram: '☴', name: 'Xun', aspect: 'Eldest Daughter/Southeast' },
        { trigram: '☵', name: 'Kan', aspect: 'Middle Son/North' },
        { trigram: '☶', name: 'Gen', aspect: ' youngest Son/Northeast' },
        { trigram: '☷', name: 'Kun', aspect: 'Mother/Southwest' },
      ],
      centerTitle: 'The Center (Tai Ji)',
      centerDesc: 'The center represents health and harmony. It should be kept open and clutter-free to allow Qi to flow freely throughout your space.',
      homeFengshuiTitle: 'Home Feng Shui Layout Guide',
      homeFengshuiList: [
        {
          title: 'Living Room Feng Shui',
          tips: [
            'Keep the entrance clear and welcoming',
            'Position sofa against a solid wall for support',
            'Use circular or oval tables to promote harmony',
            'Avoid placing sofa under a beam',
            'Ensure good lighting and ventilation',
          ],
        },
        {
          title: 'Bedroom Feng Shui',
          tips: [
            'Position bed against a solid wall, not under window',
            'Avoid bed in direct line with door',
            'Headboard should be solid for support',
            'No mirrors facing the bed',
            'Keep electronics to a minimum',
          ],
        },
        {
          title: 'Kitchen Feng Shui',
          tips: [
            'Stove should not face sink or refrigerator',
            'Keep stove clean and in good working order',
            'Avoid placing stove under beam',
            'Kitchen should be well-lit and ventilated',
            'Represents wealth and nourishment',
          ],
        },
      ],
      officeFengshuiTitle: 'Office Feng Shui Tips',
      officeFengshuiList: [
        {
          title: 'Desk Position',
          tips: [
            'Sit with your back to a solid wall',
            'Have a clear view of the door',
            'Avoid sitting with your back to the door',
            'Keep the area behind your chair clear',
            'Position desk in the "power position"',
          ],
        },
        {
          title: 'Office Layout',
          tips: [
            'Keep workspace organized and clutter-free',
            'Use plants to purify the air',
            'Incorporate water features for wealth',
            'Use proper lighting to reduce eye strain',
            'Display symbols of success and achievement',
          ],
        },
      ],
      wealthPositionTitle: 'Wealth Position Setup',
      wealthPositionIntro: 'The wealth position (财位) is one of the most important areas in Feng Shui. Properly activating your wealth position can enhance your financial luck.',
      findingWealthPosition: 'How to Find Your Wealth Position',
      findingWealthSteps: [
        'Stand at your main entrance facing inward',
        'The far left diagonal corner is your wealth position',
        'For apartments, use the building entrance',
        'For each room, use the room entrance',
      ],
      wealthItems: 'Best Items for Wealth Position',
      wealthItemList: [
        'Aquarium (fish tank) - activates wealth',
        'Money tree or jade plant - brings prosperity',
        'Wealth ship - symbolizes wealth coming in',
        'Crystal or geode - enhances wealth energy',
        'Laughing Buddha - brings joy and abundance',
      ],
      warning: 'Warning',
      wealthWarning: 'Never place toilet, trash can, or heavy objects in the wealth position. Keep this area clean, well-lit, and activated with auspicious items.',
      shaRemediesTitle: 'Sha Killing (煞气) Remedies',
      shaRemediesIntro: 'Sha Qi refers to negative or harmful energy in your environment. Here are common types and their remedies:',
      shaTypes: [
        {
          type: 'Door Clashing Sha (门冲煞)',
          description: 'Front door directly faces back door or large windows',
          remedy: 'Use a screen, partition, or plants to block direct flow',
        },
        {
          type: 'Corner Sha (角煞)',
          description: 'Sharp corners from neighboring buildings point at your home',
          remedy: 'Use Bagua mirror or convex mirror to deflect',
        },
        {
          type: 'Beam Press Sha (横梁压顶)',
          description: 'Overhead beams press down on seating or sleeping areas',
          remedy: 'Use flutes or crystals to lift the energy, or avoid the area',
        },
        {
          type: 'Road Clash Sha (路冲煞)',
          description: 'Your home faces a T-junction or dead-end road',
          remedy: 'Use Bagua mirror, bright lights, or plants as barrier',
        },
      ],
      remedy: 'Remedy',
      fengshuiItemsTitle: 'Recommended Feng Shui Items',
      fengshuiItems: [
        { icon: '🐠', name: 'Aquarium', effect: 'Wealth activation', placement: 'Wealth position' },
        { icon: '🪴', name: 'Money Tree', effect: 'Prosperity', placement: 'Southeast' },
        { icon: '🎋', name: 'Bamboo', effect: 'Growth & resilience', placement: 'East' },
        { icon: '💎', name: 'Crystal', effect: 'Energy enhancement', placement: 'Living room' },
        { icon: '🐢', name: 'Turtle', effect: 'Longevity & stability', placement: 'North' },
        { icon: '🏮', name: 'Red Lantern', effect: 'Protection & energy', placement: 'Entrance' },
        { icon: '🔔', name: 'Wind Chime', effect: 'Qi circulation', placement: 'Windows' },
        { icon: '🖼️', name: 'Bagua Mirror', effect: 'Sha deflection', placement: 'Exterior only' },
      ],
      colorsTitle: 'Feng Shui Color Selection',
      colorsIntro: 'Colors in Feng Shui represent the Five Elements and can be used to enhance or balance energy in different areas.',
      element: 'Element',
      color: 'Color',
      direction: 'Direction',
      usage: 'Usage',
      colorTable: [
        { element: 'Metal', color: 'White, Gold, Silver', colorClass: 'bg-gray-200', direction: 'West, Northwest', usage: 'Clarity, precision' },
        { element: 'Wood', color: 'Green, Brown', colorClass: 'bg-green-200', direction: 'East, Southeast', usage: 'Growth, vitality' },
        { element: 'Water', color: 'Blue, Black', colorClass: 'bg-blue-200', direction: 'North', usage: 'Wisdom, flow' },
        { element: 'Fire', color: 'Red, Orange, Purple', colorClass: 'bg-red-200', direction: 'South', usage: 'Passion, recognition' },
        { element: 'Earth', color: 'Yellow, Beige', colorClass: 'bg-yellow-200', direction: 'Northeast, Southwest', usage: 'Stability, nourishment' },
      ],
      faqTitle: 'Frequently Asked Questions About Feng Shui',
      ctaTitle: 'Ready to Improve Your Feng Shui?',
      ctaDescription: 'Check your Bazi to find personalized Feng Shui recommendations',
      ctaButton: 'Free Bazi Analysis',
      shareText: 'Share',
    };
  }

  if (lang === 'zh-CN') {
    return {
      title: '风水布局知识 - 居家办公风水学2026',
      metaDescription: '专业风水布局知识，包含居家风水、办公风水、财位摆设、化煞方法。',
      categoryTitle: '风水布局',
      intro: (
        <>
          <strong>风水布局</strong>是中国古代环境协调艺术。无论是<strong>居家风水</strong>还是<strong>办公风水</strong>，正确的布局都能改善财运、健康和人际关系。我们的综合指南涵盖财位摆设、化煞方法和风水物品，帮您打造吉祥的生活空间！
        </>
      ),
      whatIsFengshui: '什么是风水？',
      whatIsFengshuiContent: (
        <>
          <p>
            <strong>风水</strong>字面意思是"风和水"，是中国古代关于人与环境和谐相处的哲学体系。它是玄学五术之一。
          </p>
          <p>
            <strong>风水</strong>的核心原理是基于阴阳五行理论，对"气"（生命能量）的引导和调控。通过合理布局居住和工作空间，您可以：
          </p>
          <ul>
            <li>增强财富和繁荣</li>
            <li>改善健康和福祉</li>
            <li>加强关系和婚姻</li>
            <li>提升事业和学业成功</li>
            <li>创造家庭和谐</li>
          </ul>
        </>
      ),
      baguaTitle: '八卦方位图',
      baguaIntro: '八卦是风水的基础工具，代表八个方向及其对应的生活方面。',
      baguaData: [
        { trigram: '☰', name: '乾', aspect: '父亲/西北' },
        { trigram: '☱', name: '兑', aspect: '少女/西' },
        { trigram: '☲', name: '离', aspect: '中女/南' },
        { trigram: '☳', name: '震', aspect: '长男/东' },
        { trigram: '☴', name: '巽', aspect: '长女/东南' },
        { trigram: '☵', name: '坎', aspect: '中男/北' },
        { trigram: '☶', name: '艮', aspect: '少男/东北' },
        { trigram: '☷', name: '坤', aspect: '母亲/西南' },
      ],
      centerTitle: '中宫（太极）',
      centerDesc: '中宫代表健康和和谐。应保持开阔整洁，让气在整个空间自由流动。',
      homeFengshuiTitle: '居家风水布局指南',
      homeFengshuiList: [
        {
          title: '客厅风水',
          tips: [
            '保持入口畅通欢迎',
            '沙发应靠实墙，获得支持',
            '使用圆形或椭圆形桌子促进和谐',
            '避免沙发放在横梁下',
            '确保良好的采光和通风',
          ],
        },
        {
          title: '卧室风水',
          tips: [
            '床应靠实墙，不在窗户下',
            '避免床与门成一直线',
            '床头板应坚实，提供支持',
            '不要让镜子正对床',
            '尽量减少电子产品',
          ],
        },
        {
          title: '厨房风水',
          tips: [
            '炉灶不应面对水槽或冰箱',
            '保持炉灶清洁，功能良好',
            '避免炉灶在横梁下',
            '厨房应采光通风良好',
            '代表财富和滋养',
          ],
        },
      ],
      officeFengshuiTitle: '办公室风水布局',
      officeFengshuiList: [
        {
          title: '办公桌位置',
          tips: [
            '背部靠实墙而坐',
            '能清楚看到门',
            '避免背对门而坐',
            '保持椅子后方空间开阔',
            '将办公桌放在"权力位置"',
          ],
        },
        {
          title: '办公室布局',
          tips: [
            '保持工作区整洁无杂物',
            '使用植物净化空气',
            '加入水景招财',
            '使用适当照明减少眼疲劳',
            '展示成功和成就的象征物',
          ],
        },
      ],
      wealthPositionTitle: '财位摆设',
      wealthPositionIntro: '财位是风水中最重要的区域之一。正确激活财位可以增强财运。',
      findingWealthPosition: '如何找到财位',
      findingWealthSteps: [
        '站在主入口面向屋内',
        '最左对角线角落就是财位',
        '公寓使用建筑入口',
        '每个房间使用房间入口',
      ],
      wealthItems: '最佳财位物品',
      wealthItemList: [
        '鱼缸 - 激活财运',
        '发财树或玉树 - 带来繁荣',
        '财运船 - 象征财富进门',
        '水晶或晶洞 - 增强财富能量',
        '笑佛 - 带来快乐和富足',
      ],
      warning: '警告',
      wealthWarning: '永远不要在财位放置厕所、垃圾桶或重物。保持该区域清洁、采光良好，并用吉祥物品激活。',
      shaRemediesTitle: '化煞方法',
      shaRemediesIntro: '煞气是指环境中的负面或有害能量。以下是常见类型及其化解方法：',
      shaTypes: [
        {
          type: '门冲煞',
          description: '前门直接对后门或大窗户',
          remedy: '使用屏风、隔断或植物阻挡直冲气流',
        },
        {
          type: '角煞',
          description: '邻近建筑的尖角指向您的家',
          remedy: '使用八卦镜或凸面镜反射',
        },
        {
          type: '横梁压顶',
          description: '头顶横梁压在座位或睡眠区',
          remedy: '使用笛子或水晶提升能量，或避开该区域',
        },
        {
          type: '路冲煞',
          description: '您的家面对T字路口或死胡同',
          remedy: '使用八卦镜、明亮灯光或植物作为屏障',
        },
      ],
      remedy: '化解方法',
      fengshuiItemsTitle: '推荐风水物品',
      fengshuiItems: [
        { icon: '🐠', name: '鱼缸', effect: '激活财运', placement: '财位' },
        { icon: '🪴', name: '发财树', effect: '繁荣', placement: '东南' },
        { icon: '🎋', name: '富贵竹', effect: '成长与韧性', placement: '东方' },
        { icon: '💎', name: '水晶', effect: '能量增强', placement: '客厅' },
        { icon: '🐢', name: '龟', effect: '长寿与稳定', placement: '北方' },
        { icon: '🏮', name: '红灯笼', effect: '保护与能量', placement: '入口' },
        { icon: '🔔', name: '风铃', effect: '气流动', placement: '窗户' },
        { icon: '🖼️', name: '八卦镜', effect: '反射煞气', placement: '仅室外' },
      ],
      colorsTitle: '风水颜色选择',
      colorsIntro: '风水的颜色代表五行，可用于增强或平衡不同区域的能量。',
      element: '五行',
      color: '颜色',
      direction: '方位',
      usage: '用途',
      colorTable: [
        { element: '金', color: '白色、金色、银色', colorClass: 'bg-gray-200', direction: '西、西北', usage: '清晰、精准' },
        { element: '木', color: '绿色、棕色', colorClass: 'bg-green-200', direction: '东、东南', usage: '成长、活力' },
        { element: '水', color: '蓝色、黑色', colorClass: 'bg-blue-200', direction: '北', usage: '智慧、流动' },
        { element: '火', color: '红色、橙色、紫色', colorClass: 'bg-red-200', direction: '南', usage: '热情、名声' },
        { element: '土', color: '黄色、米色', colorClass: 'bg-yellow-200', direction: '东北、西南', usage: '稳定、滋养' },
      ],
      faqTitle: '风水布局常见问题',
      ctaTitle: '准备改善您的风水了吗？',
      ctaDescription: '查看您的八字获取个性化风水建议',
      ctaButton: '免费八字分析',
      shareText: '分享',
    };
  }

  // 繁体中文（默认）
  return {
    title: '風水布局知識 - 居家辦公風水學2026',
    metaDescription: '專業風水布局知識，包含居家風水、辦公風水、財位擺設、化煞方法。',
    categoryTitle: '風水布局',
    intro: (
      <>
        <strong>風水布局</strong>是中國古代環境協調藝術。無論是<strong>居家風水</strong>還是<strong>辦公風水</strong>，正確的布局都能改善財運、健康和人際關係。我們的綜合指南涵蓋財位擺設、化煞方法和風水物品，幫您打造吉祥的生活空間！已有數千用戶通過我們的風水指南改善了運勢，現在就來學習風水知識吧！
      </>
    ),
    whatIsFengshui: '什麼是風水？',
    whatIsFengshuiContent: (
      <>
        <p>
          <strong>風水</strong>字面意思是「風和水」，是中國古代關於人與環境和諧相處的哲學體系。它是玄學五術之一，源於先民對居住環境的觀察和總結。
        </p>
        <p>
          <strong>風水</strong>的核心原理是基於陰陽五行理論，對「氣」（生命能量）的引導和調控。通過合理布局居住和工作空間，您可以：
        </p>
        <ul>
          <li>增強財運和事業運</li>
          <li>改善健康和身心福祉</li>
          <li>加強人際關係和婚姻</li>
          <li>提升學業和考試運</li>
          <li>創造家庭和諧與幸福</li>
        </ul>
        <p>
          風水不是迷信，而是中國古代建築學、環境學和心理學的結合。通過<strong>風水布局</strong>的優化，可以讓環境與人的能量場產生共鳴，從而達到趨吉避凶的效果。
        </p>
      </>
    ),
    baguaTitle: '八卦方位圖',
    baguaIntro: '八卦是風水的基礎工具，代表八個方向及其對應的生活方面。了解八卦可以幫助您更好地進行風水布局。',
    baguaData: [
      { trigram: '☰', name: '乾', aspect: '父親/西北方/事業運' },
      { trigram: '☱', name: '兌', aspect: '少女/西方/財運' },
      { trigram: '☲', name: '離', aspect: '中女/南方/名聲運' },
      { trigram: '☳', name: '震', aspect: '長男/東方/成長運' },
      { trigram: '☴', name: '巽', aspect: '長女/東南方/財富運' },
      { trigram: '☵', name: '坎', aspect: '中男/北方/事業與智慧' },
      { trigram: '☶', name: '艮', aspect: '少男/東北方/知識與穩定' },
      { trigram: '☷', name: '坤', aspect: '母親/西南方/家庭與健康' },
    ],
    centerTitle: '中宮（太極）',
    centerDesc: '中宮代表健康和家庭和諧，是整個風水布局的核心。應保持開闊整潔，避免堆放雜物，讓氣在整个空間內自由流動。中宮也是連接各個方位的樞紐。',
    homeFengshuiTitle: '居家風水布局指南',
    homeFengshuiList: [
      {
        title: '客廳風水',
        tips: [
          '保持入口暢通歡迎，避免雜物堆放',
          '沙發應靠實牆，獲得支持和安全感',
          '使用圓形或橢圓形桌子促進人際和諧',
          '避免沙發放在橫樑下，造成壓力',
          '確保良好的采光和通風，氣流暢通',
          '電視機不應正對沙發，避免爭吵',
        ],
      },
      {
        title: '臥室風水',
        tips: [
          '床應靠實牆，不在窗戶下，提供安全感',
          '避免床與門成一直線，避免直沖',
          '床頭板應堅實，提供支持和穩定',
          '不要讓鏡子正對床，影響睡眠質量',
          '盡量減少電子產品，避免電磁波',
          '避免床位在橫樑下，造成健康問題',
        ],
      },
      {
        title: '廚房風水',
        tips: [
          '爐灶不應面對水槽或冰箱，水火相沖',
          '保持爐灶清潔，功能良好，代表財運',
          '避免爐灶在橫樑下，影響健康',
          '廚房應采光通風良好，氣場清潔',
          '廚房代表財庫和健康，需保持整潔',
          '米缸應保持充滿，象徵財富充足',
        ],
      },
      {
        title: '書房風水',
        tips: [
          '書桌應背靠實牆，避免背對門',
          '書桌前方應有足夠空間，象徵前景光明',
          '避免座位在橫樑下，造成壓力',
          '書房應保持整潔，避免雜物干擾思緒',
          '使用植物增加生氣，提升專注力',
        ],
      },
    ],
    officeFengshuiTitle: '辦公室風水布局',
    officeFengshuiList: [
      {
        title: '辦公桌位置',
        tips: [
          '背部靠實牆而坐，獲得支持',
          '能清楚看到門，掌握進出動態',
          '避免背對門而坐，容易受驚嚇',
          '保持椅子後方空間開闊，無後顧之憂',
          '將辦公桌放在「權力位置」，背山面水',
          '避免座位在橫樑或吊燈正下方',
        ],
      },
      {
        title: '辦公室布局',
        tips: [
          '保持工作區整潔無雜物，思緒清晰',
          '使用植物淨化空氣，增加生氣',
          '加入水景招財，如小魚缸或噴泉',
          '使用適當照明減少眼疲劳，提升效率',
          '展示成功和成就的象徵物，激勵自己',
          '避免尖角對沖座位，造成人際衝突',
        ],
      },
      {
        title: '開業風水',
        tips: [
          '選擇吉日吉時開業，提升成功率',
          '門口應開闊明亮，招財進寶',
          '收銀台應在財位，增強財運',
          '使用招財物品如招財蝦、聚寶盆',
          '公司牌匾應清晰明亮，提升名聲',
        ],
      },
    ],
    wealthPositionTitle: '財位擺設指南',
    wealthPositionIntro: '財位（明財位）是風水中最重要的區域之一，正確激活財位可以增強財運，帶來財富和好運。每個房屋都有其特定的財位。',
    findingWealthPosition: '如何找到財位？',
    findingWealthSteps: [
      '站在主入口面向屋內',
      '最左對角線角落就是財位（明財位）',
      '公寓使用建築入口，不是單元門',
      '每個房間都有各自的財位',
      '財位應保持整潔、采光良好',
    ],
    wealthItems: '最佳財位物品',
    wealthItemList: [
      '魚缸（魚數量建議單數）- 激活財運',
      '發財樹或玉樹 - 帶來繁榮和成長',
      '財運船（船頭向內）- 象徵財富進門',
      '水晶或晶洞 - 增強財富能量',
      '笑佛或聚寶盆 - 帶來快樂和富足',
      '銅錢或五帝錢 - 增強財氣',
      '財神爺像 - 供奉財神',
    ],
    warning: '注意',
    wealthWarning: '永遠不要在財位放置廁所、垃圾桶或重物。保持該區域清潔、采光良好，並用吉祥物品激活。財位不宜堆放雜物或空置，應放置活躍的招財物品。',
    shaRemediesTitle: '化煞方法大全',
    shaRemediesIntro: '煞氣是指環境中的負面或有害能量，會影響健康和運勢。以下是常見類型及其化解方法：',
    shaTypes: [
      {
        type: '門沖煞（大門對沖）',
        description: '前門直接對後門或大窗戶，氣流直進直出',
        remedy: '使用屏風、隔斷或植物阻擋直沖氣流',
      },
      {
        type: '角煞（尖角沖射）',
        description: '鄰近建築的尖角指向您的家',
        remedy: '使用八卦鏡或凸面鏡反射，或放置植物',
      },
      {
        type: '橫樑壓頂',
        description: '頭頂橫樑壓在座位或睡眠區',
        remedy: '使用風鈴、笛子或水晶提升能量，或避開該區域',
      },
      {
        type: '路沖煞',
        description: '您的家面對T字路口或死胡同',
        remedy: '使用八卦鏡、明亮燈光或植物作為屏障',
      },
      {
        type: '天斬煞',
        description: '兩棟高樓之間的狹窄空隙正對您的家',
        remedy: '使用凸面鏡反射，或放置銅獅子',
      },
      {
        type: '反弓煞',
        description: '道路或河流呈弧形彎曲，背對您的家',
        remedy: '使用石獅子或泰山石敢當化解',
      },
    ],
    remedy: '化解方法',
    fengshuiItemsTitle: '推薦風水物品',
    fengshuiItems: [
      { icon: '🐠', name: '魚缸', effect: '激活財運', placement: '財位' },
      { icon: '🪴', name: '發財樹', effect: '繁榮成長', placement: '東南方' },
      { icon: '🎋', name: '富貴竹', effect: '成長與韌性', placement: '東方' },
      { icon: '💎', name: '水晶', effect: '能量增強', placement: '客廳' },
      { icon: '🐢', name: '龜', effect: '長壽與穩定', placement: '北方' },
      { icon: '🏮', name: '紅燈籠', effect: '保護與能量', placement: '入口' },
      { icon: '🔔', name: '風鈴', effect: '氣流動', placement: '窗戶' },
      { icon: '🖼️', name: '八卦鏡', effect: '反射煞氣', placement: '僅室外' },
    ],
    colorsTitle: '風水顏色選擇',
    colorsIntro: '風水的顏色代表五行，可用於增強或平衡不同區域能量。正確的顏色搭配可以提升風水效果。',
    element: '五行',
    color: '顏色',
    direction: '方位',
    usage: '用途',
    colorTable: [
      { element: '金', color: '白色、金色、銀色', colorClass: 'bg-gray-200', direction: '西方、西北方', usage: '清晰、精準、財運' },
      { element: '木', color: '綠色、棕色', colorClass: 'bg-green-200', direction: '東方、東南方', usage: '成長、活力、健康' },
      { element: '水', color: '藍色、黑色', colorClass: 'bg-blue-200', direction: '北方', usage: '智慧、流動、事業' },
      { element: '火', color: '紅色、橙色、紫色', colorClass: 'bg-red-200', direction: '南方', usage: '熱情、名聲、喜慶' },
      { element: '土', color: '黃色、米色', colorClass: 'bg-yellow-200', direction: '東北方、西南方', usage: '穩定、滋養、信任' },
    ],
    faqTitle: '風水布局常見問題',
    ctaTitle: '準備改善您的風水了嗎？',
    ctaDescription: '查看您的八字獲取個性化風水建議',
    ctaButton: '免費八字分析',
    shareText: '分享',
  };
}

function getFAQsByLanguage(lang: Language) {
  if (lang === 'en') {
    return [
      {
        question: 'How do I find my home\'s wealth position?',
        answer: 'Stand at your main entrance facing into your home. The far left diagonal corner is your wealth position (明财位). For apartments, use the building entrance, not your unit door. Keep this area clean, well-lit, and activate with wealth-enhancing items like plants, aquariums, or crystals.',
      },
      {
        question: 'What should I avoid in Feng Shui?',
        answer: 'Avoid having your bed or desk directly under an overhead beam (beam press Sha). Don\'t place your bed in direct line with the door (coffin position). Avoid sharp corners pointing at you (angle Sha). Keep the center of your home open and clutter-free.',
      },
      {
        question: 'Can Feng Shui really improve my luck?',
        answer: 'Feng Shui is about creating a harmonious environment that supports your well-being and goals. While not a magic solution, proper Feng Shui can reduce stress, improve mood, and create a more supportive atmosphere for success.',
      },
      {
        question: 'How many fish should I keep in my Feng Shui aquarium?',
        answer: 'The most auspicious number is 9 fish: 8 gold or red fish (representing wealth) and 1 black fish (representing protection). Other auspicious numbers include 1, 6, and 8. Always use odd numbers for best results.',
      },
      {
        question: 'Where should I place a Bagua mirror?',
        answer: 'Bagua mirrors should ONLY be placed on the EXTERIOR of your home, never inside. They are used to deflect negative energy (Sha Qi) from sharp corners, T-junctions, or other structures pointing at your home.',
      },
    ];
  }

  if (lang === 'zh-CN') {
    return [
      {
        question: '如何找到家里的财位？',
        answer: '站在主入口面向屋内，最左对角线角落就是财位（明财位）。对于公寓，使用建筑入口，不是单元门。保持该区域清洁、采光良好，并用招财物品激活，如植物、鱼缸或水晶。',
      },
      {
        question: '风水应该避免什么？',
        answer: '避免床或办公桌直接在横梁下（横梁压顶）。不要让床与门成一直线（棺材位）。避免尖角指向您（角煞）。保持家的中心开阔整洁。',
      },
      {
        question: '风水真的能改善运势吗？',
        answer: '风水是创造和谐环境，支持您福祉和目标的方法。虽然不是魔法，但正确的风水可以减少压力、改善情绪，为成功创造更有利的氛围。',
      },
      {
        question: '风水鱼缸应该养几条鱼？',
        answer: '最吉利的数字是9条：8条金色或红色鱼（代表财富）和1条黑色鱼（代表保护）。其他吉利数字包括1、6、8。最好使用单数。',
      },
      {
        question: '八卦镜应该放在哪里？',
        answer: '八卦镜只能放在房屋外墙，永远不要放在室内。它们用于反射来自尖角、T字路口或其他指向您家的结构的负面能量（煞气）。',
      },
    ];
  }

  return [
    {
      question: '如何找到家里的財位？',
      answer: '站在主入口面向屋內，最左對角線角落就是財位（明財位）。對於公寓，使用建築入口，不是單元門。保持該區域清潔、采光良好，並用招財物品激活，如植物、魚缸或水晶。',
    },
    {
      question: '風水應該避免什麼？',
      answer: '避免床或辦公桌直接在橫樑下（橫樑壓頂）。不要讓床與門成一直線（棺材位）。避免尖角指向您（角煞）。保持家的中心開闊整潔。',
    },
    {
      question: '風水真的能改善運勢嗎？',
      answer: '風水是創造和諧環境，支持您福祉和目標的方法。雖然不是魔法，但正確的風水可以減少壓力、改善情緒，為成功創造更有利的氛圍。',
    },
    {
      question: '風水魚缸應該養幾條魚？',
      answer: '最吉利的數字是9條：8條金色或紅色魚（代表財富）和1條黑色魚（代表保護）。其他吉利數字包括1、6、8。最好使用單數。',
    },
    {
      question: '八卦鏡應該放在哪裡？',
      answer: '八卦鏡只能放在房屋外牆，永遠不要放在室內。它們用於反射來自尖角、T字路口或其他指向您家的結構的負面能量（煞氣）。',
    },
  ];
}

function getInternalLinksByLanguage(lang: Language) {
  if (lang === 'en') {
    return [
      {
        title: 'Home Feng Shui Guide',
        description: 'Complete guide to home Feng Shui layout',
        href: '/home-feng-shui',
      },
      {
        title: 'Office Feng Shui',
        description: 'Improve your career with office Feng Shui',
        href: '/office-feng-shui',
      },
      {
        title: 'Feng Shui Items',
        description: 'Recommended Feng Shui items and their placement',
        href: '/feng-shui-items',
      },
      {
        title: 'Sha Killing Remedies',
        description: 'How to identify and resolve negative energy',
        href: '/sha-remedies',
      },
      {
        title: 'Wealth Position Guide',
        description: 'Find and activate your wealth position',
        href: '/wealth-position',
      },
      {
        title: 'Feng Shui Colors',
        description: 'Using colors to enhance Feng Shui energy',
        href: '/feng-shui-colors',
      },
      {
        title: 'Feng Shui Plants',
        description: 'Best plants for Feng Shui and placement',
        href: '/feng-shui-plants',
      },
      {
        title: 'Bazi Calculator',
        description: 'Find your personal Feng Shui directions',
        href: '/bazi',
      },
    ];
  }

  if (lang === 'zh-CN') {
    return [
      {
        title: '家居风水指南',
        description: '完整的家居风水布局指南',
        href: '/home-feng-shui',
      },
      {
        title: '办公室风水',
        description: '通过办公室风水提升事业',
        href: '/office-feng-shui',
      },
      {
        title: '风水摆件',
        description: '推荐风水物品及摆放位置',
        href: '/feng-shui-items',
      },
      {
        title: '化煞方法',
        description: '识别和化解负面能量',
        href: '/sha-remedies',
      },
      {
        title: '财位指南',
        description: '找到并激活您的财位',
        href: '/wealth-position',
      },
      {
        title: '风水颜色',
        description: '使用颜色增强风水能量',
        href: '/feng-shui-colors',
      },
      {
        title: '风水植物',
        description: '最佳风水植物及摆放',
        href: '/feng-shui-plants',
      },
      {
        title: '八字算命',
        description: '找出您的个人风水方位',
        href: '/bazi',
      },
    ];
  }

  return [
    {
      title: '家居風水指南',
      description: '完整的家居風水布局指南',
      href: '/home-feng-shui',
    },
    {
      title: '辦公室風水',
      description: '通過辦公室風水提升事業',
      href: '/office-feng-shui',
    },
    {
      title: '風水擺件',
      description: '推薦風水物品及擺放位置',
      href: '/feng-shui-items',
    },
    {
      title: '化煞方法',
      description: '識別和化解負面能量',
      href: '/sha-remedies',
    },
    {
      title: '財位指南',
      description: '找到並激活您的財位',
      href: '/wealth-position',
    },
    {
      title: '風水顏色',
      description: '使用顏色增強風水能量',
      href: '/feng-shui-colors',
    },
    {
      title: '風水植物',
      description: '最佳風水植物及擺放',
      href: '/feng-shui-plants',
    },
    {
      title: '八字算命',
      description: '找出您的個人風水方位',
      href: '/bazi',
    },
  ];
}

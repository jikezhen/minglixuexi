import { Metadata } from 'next';
import { NamingToolClient } from './NamingToolClient';
import {
  generateSeoMetadata,
  generateBreadcrumbJsonLd,
  generateHowToJsonLd,
  generateFAQJsonLd,
} from '@/components/SeoHead';
import { Breadcrumb } from '@/components/Breadcrumb';
import { InternalLinks } from '@/components/InternalLinks';

// ==================== SEO 配置（哥飞标准）====================

const SEO_CONFIG = {
  title: 'AI寶寶起名神器 - 免費姓名學分析起名 | 命理學習',
  description: 'AI智能起名工具，專業姓名學分析。已幫助543位父母取出好名字。立即起名→',
  keywords: [
    '寶寶起名',
    'AI起名',
    '免費起名',
    '姓名學分析',
    '五格剖象',
    '五行起名',
    '生辰八字起名',
    '好名字推薦',
    '公司起名',
    '英文名起名',
    '改名建議',
    '名字測評',
  ],
  canonical: 'https://minglixuexi.com/qiming/calculator',
};

// 生成元数据
export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata({
    title: SEO_CONFIG.title,
    description: SEO_CONFIG.description,
    keywords: SEO_CONFIG.keywords,
    canonical: SEO_CONFIG.canonical,
    ogImage: 'https://minglixuexi.com/og-naming-tool.png',
    ogType: 'website',
  });
}

// 静态生成参数
export async function generateStaticParams() {
  return [{}];
}

// 面包屑数据
const breadcrumbItems = [
  { name: '首頁', item: 'https://minglixuexi.com' },
  { name: '起名工具', item: 'https://minglixuexi.com/qiming' },
  { name: 'AI智能起名' },
];

// HowTo 结构化数据
const howToData = {
  name: '如何使用AI起名工具',
  description: '簡單三步，為寶寶取個好名字',
  steps: [
    {
      name: '輸入姓氏和性別',
      text: '填寫寶寶的姓氏、性別，可選填出生日期以進行八字起名',
    },
    {
      name: '選擇起名偏好',
      text: '選擇名字風格（文雅、現代、傳統等）和特殊要求',
    },
    {
      name: '獲取名字建議',
      text: 'AI將根據姓名學原理，生成10個專業評分的好名字',
    },
  ],
};

// FAQ 结构化数据
const faqData = [
  {
    question: '如何為寶寶取個好名字？',
    answer: '好名字應該具備以下特點：音韻和諧、寓意美好、字形美觀、符合姓名學原理（五格剖象）、配合八字五行。我們的AI起名工具會綜合考慮這些因素，為您生成專業評分的好名字。',
  },
  {
    question: '什麼是五格剖象法？',
    answer: '五格剖象法是日本姓名學家熊崎健翁創立的姓名分析方法，通過計算姓名的天格、地格、人格、外格、總格五個數字，判斷姓名的吉凶。這是目前最科學、最流行的姓名學分析方法之一。',
  },
  {
    question: '需要提供出生日期才能起名嗎？',
    answer: '不一定。我們的起名工具提供兩種模式：基礎起名（只需姓氏和性別）和八字起名（需要出生日期）。八字起名會根據寶寶的生辰八字，分析五行喜忌，推薦補強缺失五行的名字，更加精準。',
  },
  {
    question: '生成的名字可以直接使用嗎？',
    answer: '可以！我們生成的每一個名字都經過專業姓名學分析，確保五格吉凶、音韻搭配、寓意內涵都符合好名字的標準。當然，最終決定權在於您，建議結合家族傳統、個人喜好等因素綜合考慮。',
  },
  {
    question: '起名需要考慮哪些因素？',
    answer: '起名需要考慮：1）姓氏搭配（聲調、字形）；2）音韻和諧（朗朗上口）；3）寓意美好（正面積極）；4）五格剖象（吉凶數字）；5）八字五行（平衡補強）；6）時代潮流（不過時不俗套）；7）避諱禁忌（不與祖先同名）。',
  },
];

export default function NamingToolPage() {
  return (
    <>
      {/* 结构化数据 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: breadcrumbItems.map((item, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: item.name,
              ...(item.item && { item: item.item }),
            })),
          }),
        }}
      />
      {generateHowToJsonLd(howToData)}
      {generateFAQJsonLd(faqData)}

      {/* 页面内容 */}
      <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          {/* 背景装饰 */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-500 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
            {/* 面包屑 */}
            <Breadcrumb items={breadcrumbItems} className="mb-8" />

            {/* 标题区域 */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center px-4 py-2 mb-6 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 rounded-full">
                <span className="text-emerald-300 text-sm font-medium">
                  👶 AI智能起名 · 姓名學專家 · 已服務 543 位父母
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  AI寶寶起名
                </span>
                神器
              </h1>

              <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
                專業姓名學分析，五格剖象評分。為寶寶取個寓意美好、運勢亨通的好名字
              </p>

              {/* 信任指标 */}
              <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>免費生成10個名字</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>五格剖象分析</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>八字五行起名</span>
                </div>
              </div>
            </div>

            {/* 主工具 */}
            <NamingToolClient />

            {/* 内容区块 */}
            <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 什么是好名字 */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-3xl">✨</span>
                  什麼是好名字？
                </h2>
                <p className="text-gray-300 leading-relaxed mb-4">
                  <strong className="text-emerald-400">好名字</strong>應該具備多個維度的優點。首先是<strong className="text-emerald-400">聲音美</strong>，發音清晰、朗朗上口、音韻和諧；其次是<strong className="text-emerald-400">字形美</strong>，結構平衡、書寫美觀、易於辨識；最重要的是<strong className="text-emerald-400">寓意美</strong>，含義美好、積極向上、富有文化內涵。
                </p>
                <p className="text-gray-300 leading-relaxed">
                  從姓名學角度，好名字還需要符合<strong className="text-emerald-400">五格剖象</strong>的吉凶數字，配合孩子的<strong className="text-emerald-400">八字五行</strong>，補強缺失、平衡命局。我們的AI起名工具會綜合考慮所有這些因素，為您生成真正的好名字。
                </p>
              </div>

              {/* 五格剖象说明 */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-3xl">📊</span>
                  五格剖象法
                </h2>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">●</span>
                    <span><strong className="text-white">天格：</strong>代表祖先運、祖輩留下的福氣</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">●</span>
                    <span><strong className="text-white">人格：</strong>代表核心性格、主觀運勢，最重要</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">●</span>
                    <span><strong className="text-white">地格：</strong>代表前運、青少年時期運勢</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">●</span>
                    <span><strong className="text-white">外格：</strong>代表社交運、外部人際關係</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-400 mt-1">●</span>
                    <span><strong className="text-white">總格：</strong>代表總運、中年到晚年的運勢</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* FAQ区块 */}
            <div className="mt-16">
              <h2 className="text-3xl font-bold text-white text-center mb-8">常見問題</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {faqData.map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6"
                  >
                    <h3 className="text-lg font-semibold text-emerald-400 mb-3">{faq.question}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 内部链接 */}
            <div className="mt-16">
              <InternalLinks
                pageType="naming"
                currentKeyword="AI寶寶起名"
                lang="zh-TW"
                count={8}
                layout="grid"
              />
            </div>

            {/* CTA区块 */}
            <div className="mt-16 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                為寶寶取個好名字，影響一生
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                好名字是送給寶寶的第一份禮物。讓我們幫您取個寓意美好、運勢亨通的好名字
              </p>
              <button
                onClick={() => document.querySelector('input')?.focus()}
                className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all shadow-lg hover:shadow-emerald-500/50"
              >
                開始起名
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

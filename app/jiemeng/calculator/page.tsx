import { Metadata } from 'next';
import { DreamInterpreterClient } from './DreamInterpreterClient';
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
  title: 'AI周公解夢大全 - 免費線上解夢工具 | 命理學習',
  description: 'AI周公解夢工具，專業解夢分析，已幫助892位用戝解析夢境含義。輸入夢境內容立即解夢→',
  keywords: [
    '周公解夢',
    'AI解夢',
    '免費解夢',
    '線上解夢',
    '夢境解析',
    '夢的意思',
    '解夢大全',
    '夢見蛇',
    '夢見牙齒掉落',
    '夢見懷孕',
    '夢見死人',
    '夢境預測',
  ],
  canonical: 'https://minglixuexi.com/jiemeng/calculator',
};

// 生成元数据
export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata({
    title: SEO_CONFIG.title,
    description: SEO_CONFIG.description,
    keywords: SEO_CONFIG.keywords,
    canonical: SEO_CONFIG.canonical,
    ogImage: 'https://minglixuexi.com/og-dream-interpretation.png',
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
  { name: '解夢工具', item: 'https://minglixuexi.com/jiemeng' },
  { name: 'AI周公解夢' },
];

// HowTo 结构化数据
const howToData = {
  name: '如何使用AI周公解夢',
  description: '簡單兩步，快速解析您的夢境含義',
  steps: [
    {
      name: '描述您的夢境',
      text: '在文本框中詳細描述您的夢境內容，包括夢中的人物、場景、情緒等',
    },
    {
      name: '獲取解夢結果',
      text: 'AI將根據周公解夢與心理學分析，為您提供專業的夢境解讀',
    },
  ],
};

// FAQ 结构化数据
const faqData = [
  {
    question: '什麼是周公解夢？',
    answer: '周公解夢是流傳千年的中國傳統解夢方法，傳說是周公旦所創。通過分析夢境中的符號和情節，預示吉凶禍福。我們的AI解夢工具結合傳統周公解夢與現代心理學，為您提供更全面的夢境分析。',
  },
  {
    question: '夢境真的能預示未來嗎？',
    answer: '從科學角度來看，夢境是潛意識的反映，可能包含我們對未來的擔憂、期待或直覺。從命理學角度，某些夢境確實可能與未來事件有某種關聯。我們的AI解夢工具會從多個角度分析您的夢境，幫助您理解其可能的含義。',
  },
  {
    question: '為什麼會做噩夢？',
    answer: '噩夢通常與壓力、焦慮、創傷經歷或睡眠品質不佳有關。從命理學角度，噩夢也可能是身體健康出現問題的警示信號，或是近期運勢不佳的表現。建議放鬆心情、改善睡眠環境，必要時諮詢專業人士。',
  },
  {
    question: '經常夢見同一件事是什麼意思？',
    answer: '重複的夢境通常代表您潛意識中未解決的問題或強烈的情绪。從心理學角度，這可能是大腦在試圖處理某個重要議題。從命理學角度，重複夢境可能是某種訊息或警示，值得特別注意。',
  },
  {
    question: '如何記住更多的夢境內容？',
    answer: '提高夢境回憶的方法包括：保持規律的睡眠習慣、在床邊準備夢境日記、醒來後第一時間記錄夢境、練習「清醒夢」技巧等。記錄夢境有助於更好地理解潛意識和運勢變化。',
  },
];

export default function DreamInterpreterPage() {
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
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          {/* 背景装饰 */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 right-10 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-20 left-10 w-72 h-72 bg-pink-500 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
            {/* 面包屑 */}
            <Breadcrumb items={breadcrumbItems} className="mb-8" />

            {/* 标题区域 */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center px-4 py-2 mb-6 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full">
                <span className="text-purple-300 text-sm font-medium">
                  🌙 AI智能解夢 · 心理學+周公解夢 · 已服務 892 人
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                  AI周公解夢
                </span>
                大全
              </h1>

              <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
                專業AI解夢工具，結合周公解夢與心理學分析。描述您的夢境，立即獲取專業解讀
              </p>

              {/* 信任指标 */}
              <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>完全免費解夢</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>雙重分析（心理+命理）</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>匿名保護</span>
                </div>
              </div>
            </div>

            {/* 主计算器 */}
            <DreamInterpreterClient />

            {/* 常见梦境 */}
            <div className="mt-16">
              <h2 className="text-3xl font-bold text-white text-center mb-8">常見夢境解析</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { emoji: '🐍', name: '夢見蛇', meaning: '變化與轉機' },
                  { emoji: '🦷', name: '夢見牙齒掉落', meaning: '焦慮與不安' },
                  { emoji: '🤰', name: '夢見懷孕', meaning: '新生與希望' },
                  { emoji: '💀', name: '夢見死人', meaning: '結束與轉變' },
                  { emoji: '💧', name: '夢見水', meaning: '情緒與財富' },
                  { emoji: '💰', name: '夢見錢', meaning: '財運與價值' },
                  { emoji: '💒', name: '夢見結婚', meaning: '承諾與關係' },
                  { emoji: '🏃', name: '夢見被追', meaning: '壓力與逃避' },
                ].map((dream) => (
                  <button
                    key={dream.name}
                    onClick={() => {
                      const textarea = document.querySelector('textarea') as HTMLTextAreaElement;
                      if (textarea) {
                        textarea.value = `我夢見${dream.name.replace('夢見', '')}，`;
                        textarea.focus();
                      }
                    }}
                    className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-4 text-center hover:bg-white/20 transition-all group"
                  >
                    <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{dream.emoji}</div>
                    <div className="text-white font-medium text-sm mb-1">{dream.name}</div>
                    <div className="text-gray-400 text-xs">{dream.meaning}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 内容区块 */}
            <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 什么是解梦 */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-3xl">📖</span>
                  什麼是周公解夢？
                </h2>
                <p className="text-gray-300 leading-relaxed mb-4">
                  <strong className="text-purple-400">周公解夢</strong>是流傳千年的中國傳統解夢方法，傳說是西周初年的政治家周公旦所創。它通過分析夢境中的各種符號、場景和情節，來預示吉凶禍福，指導人們的生活決策。
                </p>
                <p className="text-gray-300 leading-relaxed">
                  我們的<strong className="text-purple-400">AI解夢工具</strong>不僅基於傳統周公解夢的經典解釋，還結合了現代心理學對夢境的研究，從潛意識投射、情緒狀態、生活壓力等多個角度為您分析夢境，提供更全面、更科學的解讀。
                </p>
              </div>

              {/* 解梦的作用 */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-3xl">💡</span>
                  為什麼要解夢？
                </h2>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1">●</span>
                    <span><strong className="text-white">了解潛意識：</strong>夢境反映內心深處的想法和情感</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1">●</span>
                    <span><strong className="text-white">釋放情緒壓力：</strong>通過解夢釋放被壓抑的焦慮和恐懼</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1">●</span>
                    <span><strong className="text-white">預示運勢變化：</strong>某些夢境可能是運勢轉變的信號</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1">●</span>
                    <span><strong className="text-white">獲得生活啟示：</strong>夢境可能為現實問題提供解決思路</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1">●</span>
                    <span><strong className="text-white">健康警示：</strong>噩夢可能是身體健康的早期警示</span>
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
                    <h3 className="text-lg font-semibold text-purple-400 mb-3">{faq.question}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 内部链接 */}
            <div className="mt-16">
              <InternalLinks
                pageType="dream"
                currentKeyword="AI周公解夢"
                lang="zh-TW"
                count={8}
                layout="grid"
              />
            </div>

            {/* CTA区块 */}
            <div className="mt-16 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                立即解夢，探索您的潛意識
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                每個夢境都有其含義。讓我們幫您解讀，了解潛意識想告訴您的訊息
              </p>
              <button
                onClick={() => document.querySelector('textarea')?.focus()}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-purple-500/50"
              >
                開始解夢
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

import { Metadata } from 'next';
import { BaziCalculatorClient } from './BaziCalculatorClient';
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
  title: '免費AI八字排盤 - 精準生辰八字算命 | 命理學習',
  description: '免費AI八字排盤工具，專業生辰八字算命、五行分析。已幫助1267位用戶解鎖未來運勢，立即排盤→',
  keywords: [
    '免費八字排盤',
    'AI八字算命',
    '生辰八字計算',
    '八字五行分析',
    '免費算命',
    '線上排盤',
    '八字命盤',
    '喜用神查詢',
    '大運分析',
    '流年運勢',
    '台灣算命',
    '香港算命',
  ],
  canonical: 'https://minglixuexi.com/bazi/calculator',
};

// 生成元数据
export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata({
    title: SEO_CONFIG.title,
    description: SEO_CONFIG.description,
    keywords: SEO_CONFIG.keywords,
    canonical: SEO_CONFIG.canonical,
    ogImage: 'https://minglixuexi.com/og-bazi-calculator.png',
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
  { name: '八字工具', item: 'https://minglixuexi.com/bazi' },
  { name: 'AI八字排盤' },
];

// HowTo 结构化数据
const howToData = {
  name: '如何使用AI八字排盤',
  description: '三步完成專業八字排盤，獲取您的命理分析報告',
  image: 'https://minglixuexi.com/images/bazi-calculator-steps.jpg',
  steps: [
    {
      name: '輸入出生資料',
      text: '準確填寫您的出生年月日時分、性別和出生地區',
    },
    {
      name: '點擊免費排盤',
      text: '系統自動計算八字、五行、喜用神等基礎資訊',
    },
    {
      name: '查看運勢分析',
      text: '獲得專業命理解讀，可選擇解鎖詳細運勢分析',
    },
  ],
};

// FAQ 结构化数据
const faqData = [
  {
    question: '什麼是八字排盤？',
    answer: '八字排盤是根據出生年月日時，推算出天干地支組成的命盤，分析五行强弱、喜用神等，從而預測性格、事業、財運、婚姻等各方面運勢的傳統命理學方法。',
  },
  {
    question: 'AI八字排盤準確嗎？',
    answer: '我們的AI八字排盤系統結合傳統命理學與現代AI技術，採用專業演算法精確計算，已幫助超過1267位用戶獲得準確的命理分析。基礎排盤完全免費，可放心使用。',
  },
  {
    question: '免費八字排盤包含什麼內容？',
    answer: '免費八字排盤包含：完整八字命盤（年月日時四柱）、五行强弱分析、喜用神判斷、基礎性格解析、AI初步運勢評估。如需查看詳細的大運流年分析，可選擇付費解鎖。',
  },
  {
    question: '如何提高八字排盤準確度？',
    answer: '為確保八字排盤準確，請提供準確的出生時間（精確到分）和出生地。如果出生時間在早晚時辰交界處，建議核對當時的日出日落時間或使用真太陽時校正。',
  },
  {
    question: '什麼是喜用神？',
    answer: '喜用神是八字命理學中的核心概念，指能夠幫助命主（日主）平衡五行的元素。喜神是指日主喜歡的五行，用神是指能夠幫助日主的五行。了解喜用神可以有針對性地開運趨吉。',
  },
];

export default function BaziCalculatorPage() {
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
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          {/* 背景装饰 */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full filter blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
            {/* 面包屑 */}
            <Breadcrumb items={breadcrumbItems} className="mb-8" />

            {/* 标题区域 */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center px-4 py-2 mb-6 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-full">
                <span className="text-amber-400 text-sm font-medium">
                  ⚡ AI智能 · 30秒出結果 · 已服務 1,267 人
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                免費AI
                <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
                  八字排盤
                </span>
              </h1>

              <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
                專業生辰八字算命，精準五行分析。立即免費排盤，解鎖您的運勢密碼
              </p>

              {/* 信任指标 */}
              <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>完全免費基礎版</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>無需註冊</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>數據加密保護</span>
                </div>
              </div>
            </div>

            {/* 主计算器 */}
            <BaziCalculatorClient />

            {/* 内容区块 */}
            <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 什么是八字排盘 */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-3xl">📜</span>
                  什麼是八字排盤？
                </h2>
                <p className="text-gray-300 leading-relaxed mb-4">
                  <strong className="text-amber-400">八字排盤</strong>是中華傳統命理學的核心方法，根據人的出生年月日時（即「生辰八字」），推算出由天干地支組成的命盤。通過分析五行强弱、十神配置、大運流年等要素，可以預測人的性格特徵、事業發展、財運狀況、婚姻情感等各方面運勢。
                </p>
                <p className="text-gray-300 leading-relaxed">
                  我們的<strong className="text-amber-400">AI八字排盤工具</strong>結合傳統命理學智慧與現代人工智慧技術，只需輸入出生資料，30秒即可獲得專業的命理分析報告，讓您快速了解自己的命理特徵和運勢走向。
                </p>
              </div>

              {/* 八字排盘的作用 */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-3xl">✨</span>
                  八字排盤的作用
                </h2>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">●</span>
                    <span><strong className="text-white">性格分析：</strong>了解自己的優點和短板，發揮優勢補足弱點</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">●</span>
                    <span><strong className="text-white">事業指導：</strong>知道自己適合什麼職業，把握事業機遇</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">●</span>
                    <span><strong className="text-white">財運預測：</strong>了解財運走向，把握投資和創業時機</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">●</span>
                    <span><strong className="text-white">婚姻配對：</strong>找到與自己最匹配的另一半，增進感情</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">●</span>
                    <span><strong className="text-white">健康提醒：</strong>提前了解健康風險，做好預防保健</span>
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
                    <h3 className="text-lg font-semibold text-amber-400 mb-3">{faq.question}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 内部链接 */}
            <div className="mt-16">
              <InternalLinks
                pageType="bazi"
                currentKeyword="免費八字排盤"
                lang="zh-TW"
                count={8}
                layout="grid"
              />
            </div>

            {/* CTA区块 */}
            <div className="mt-16 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                立即解鎖您的完整運勢報告
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                不僅有基礎八字排盤，還包含大運流年分析、事業財運詳解、婚姻情感預測等完整內容
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-500 text-gray-900 font-bold rounded-xl hover:from-amber-600 hover:to-yellow-600 transition-all shadow-lg hover:shadow-amber-500/50">
                  查看完整報告（NT$99）
                </button>
                <button className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20">
                  了解更多詳情
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

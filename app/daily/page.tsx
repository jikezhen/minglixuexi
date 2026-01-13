import { Metadata } from 'next';
import { DailyFortuneClient } from './DailyFortuneClient';
import {
  generateSeoMetadata,
  generateBreadcrumbJsonLd,
  generateFAQJsonLd,
} from '@/components/SeoHead';
import { Breadcrumb } from '@/components/Breadcrumb';
import { InternalLinks } from '@/components/InternalLinks';

// ==================== SEO 配置（哥飞标准）====================

const SEO_CONFIG = {
  title: '每日運勢查詢 - 12星座生肖今日運勢 | 命理學習',
  description: '每日運勢查詢工具，12星座生肖今日運勢分析。事業財運愛情健康全方位。每日更新→',
  keywords: [
    '每日運勢',
    '今日運勢',
    '星座運勢',
    '生肖運勢',
    '12星座',
    '每日星座',
    '今日星座運勢',
    '每日生肖',
    '今日生肖運勢',
    '每日算命',
    '今日運程',
  ],
  canonical: 'https://minglixuexi.com/daily',
};

// 生成元数据
export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata({
    title: SEO_CONFIG.title,
    description: SEO_CONFIG.description,
    keywords: SEO_CONFIG.keywords,
    canonical: SEO_CONFIG.canonical,
    ogImage: 'https://minglixuexi.com/og-daily-fortune.png',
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
  { name: '每日運勢' },
];

// FAQ 结构化数据
const faqData = [
  {
    question: '什麼是每日運勢？',
    answer: '每日運勢是根據西方占星學（星座）和中國傳統命理學（生肖），結合當日天象運行推算出來的每日運程預測。包括事業運、財運、愛情運、健康運、幸運顏色、幸運數字、幸運方位等多個維度的分析。',
  },
  {
    question: '星座運勢準確嗎？',
    answer: '星座運勢是基於占星學原理推算的，準確度因人而異。建議將運勢作為參考，不要過度依賴。真正的運勢還是需要通過自己的努力和選擇來改變。我們的每日運勢旨在為您提供生活參考和心靈指引。',
  },
  {
    question: '如何提高好運？',
    answer: '提高運勢的方法包括：1）保持積極樂觀的心態；2）多做善事，累積福報；3）把握幸運顏色和方位；4）注意健康，保持良好作息；5）努力工作，把握機遇；6）學習成長，提升自己；7）良好的人際關係；8）合理的財務規劃。',
  },
  {
    question: '運勢不好怎麼辦？',
    answer: '運勢不好時不要過度焦慮，可以：1）保持冷靜，避免衝動決策；2）多做善事改善運勢；3）佩戴幸運物品；4）注意安全，小心行事；5）保持良好心態；6）尋求專業建議；7）反思改進；8）耐心等待好時機。記住，運勢是週期性變化的，低谷後必是高峰。',
  },
  {
    question: '什麼是幸運顏色和幸運數字？',
    answer: '幸運顏色是根據五行生剋原理，配合每日天象推算出的有利顏色。穿著或使用該顏色的物品可以增強正能量。幸運數字是當日有利於您的數字，可以用於選號、決策等參考。這些都是傳統命理學的開運方法。',
  },
];

export default function DailyFortunePage() {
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
      {generateFAQJsonLd(faqData)}

      {/* 页面内容 */}
      <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-fuchsia-900">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          {/* 背景装饰 */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-10 w-96 h-96 bg-violet-500 rounded-full filter blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-20 right-10 w-72 h-72 bg-fuchsia-500 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
            {/* 面包屑 */}
            <Breadcrumb items={breadcrumbItems} className="mb-8" />

            {/* 标题区域 */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center px-4 py-2 mb-6 bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 border border-violet-500/30 rounded-full">
                <span className="text-violet-300 text-sm font-medium">
                  ✨ 每日更新 · 12星座+12生肖 · 已服務 2,156 人
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
                  每日運勢
                </span>
                查詢
              </h1>

              <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
                12星座12生肖，今日運勢全面解析。事業財運愛情健康，幸運元素一應俱全
              </p>

              {/* 日期显示 */}
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full">
                <span className="text-2xl">📅</span>
                <span className="text-white font-medium" id="currentDate">
                  {new Date().toLocaleDateString('zh-TW', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    weekday: 'long',
                  })}
                </span>
              </div>
            </div>

            {/* 主工具 */}
            <DailyFortuneClient />

            {/* 快速入口 */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 12星座 */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span>⭐</span> 12星座今日運勢
                </h3>
                <div className="grid grid-cols-4 gap-3">
                  {['白羊', '金牛', '雙子', '巨蟹', '獅子', '處女', '天秤', '天蠍', '射手', '摩羯', '水瓶', '雙魚'].map((sign) => (
                    <button
                      key={sign}
                      onClick={() => {
                        const select = document.querySelector('select') as HTMLSelectElement;
                        if (select) {
                          select.value = `zodiac-${sign}`;
                          select.dispatchEvent(new Event('change', { bubbles: true }));
                        }
                      }}
                      className="px-3 py-2 bg-white/10 rounded-lg text-sm text-gray-300 hover:bg-violet-500/30 hover:text-white transition-all"
                    >
                      {sign}
                    </button>
                  ))}
                </div>
              </div>

              {/* 12生肖 */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span>🐲</span> 12生肖今日運勢
                </h3>
                <div className="grid grid-cols-4 gap-3">
                  {['鼠', '牛', '虎', '兔', '龍', '蛇', '馬', '羊', '猴', '雞', '狗', '豬'].map((zodiac) => (
                    <button
                      key={zodiac}
                      onClick={() => {
                        const select = document.querySelector('select') as HTMLSelectElement;
                        if (select) {
                          select.value = `shengxiao-${zodiac}`;
                          select.dispatchEvent(new Event('change', { bubbles: true }));
                        }
                      }}
                      className="px-3 py-2 bg-white/10 rounded-lg text-sm text-gray-300 hover:bg-fuchsia-500/30 hover:text-white transition-all"
                    >
                      {zodiac}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 内容区块 */}
            <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 什么是每日运势 */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-3xl">📖</span>
                  什麼是每日運勢？
                </h2>
                <p className="text-gray-300 leading-relaxed mb-4">
                  <strong className="text-violet-400">每日運勢</strong>是根據西方占星學和中國傳統命理學，結合當日天象運行推算出來的每日運程預測。我們的每日運勢工具綜合分析<strong className="text-violet-400">12星座</strong>和<strong className="text-violet-400">12生肖</strong>的運勢變化，為您提供全方位的生活參考。
                </p>
                <p className="text-gray-300 leading-relaxed">
                  每個運勢包含<strong className="text-violet-400">事業運</strong>、<strong className="text-violet-400">財運</strong>、<strong className="text-violet-400">愛情運</strong>、<strong className="text-violet-400">健康運</strong>等多個維度，還有<strong className="text-violet-400">幸運顏色</strong>、<strong className="text-violet-400">幸運數字</strong>、<strong className="text-violet-400">幸運方位</strong>等開運元素，幫助您把握機遇，避開不利。
                </p>
              </div>

              {/* 如何提高运势 */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-3xl">💡</span>
                  如何提高好運？
                </h2>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <span className="text-violet-400 mt-1">●</span>
                    <span><strong className="text-white">保持積極心態：</strong>樂觀的心態本身就是最好的運勢</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-violet-400 mt-1">●</span>
                    <span><strong className="text-white">把握幸運元素：</strong>穿著幸運顏色，往幸運方位發展</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-violet-400 mt-1">●</span>
                    <span><strong className="text-white">多做善事：</strong>善有善報，積累福報改善運勢</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-violet-400 mt-1">●</span>
                    <span><strong className="text-white">努力把握機遇：</strong>好運來臨時要勇敢抓住</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-violet-400 mt-1">●</span>
                    <span><strong className="text-white">注意健康：</strong>身體健康是一切運勢的基礎</span>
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
                    <h3 className="text-lg font-semibold text-violet-400 mb-3">{faq.question}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 内部链接 */}
            <div className="mt-16">
              <InternalLinks
                pageType="zodiac"
                currentKeyword="每日運勢"
                lang="zh-TW"
                count={8}
                layout="grid"
              />
            </div>

            {/* CTA区块 */}
            <div className="mt-16 bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 border border-violet-500/30 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                每天來查看您的運勢
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                把握每日機遇，避開不利因素。讓運勢成為您生活的參考指南
              </p>
              <button className="px-8 py-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-bold rounded-xl hover:from-violet-600 hover:to-fuchsia-600 transition-all shadow-lg hover:shadow-violet-500/50">
                收藏本頁
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

import { Metadata } from 'next';
import { TaiSuiClient } from './TaiSuiClient';
import {
  generateSeoMetadata,
  generateBreadcrumbJsonLd,
  generateFAQJsonLd,
} from '@/components/SeoHead';
import { Breadcrumb } from '@/components/Breadcrumb';
import { InternalLinks } from '@/components/InternalLinks';

// ==================== SEO 配置（哥飞标准）====================

const SEO_CONFIG = {
  title: '2026太歲查詢 - 犯太歲生肖化解方法 | 命理學習',
  description: '2026年太歲查詢工具，專業分析犯太歲生肖及化解方法。已幫助678位用戶平安度過太歲年。立即查詢→',
  keywords: [
    '2026太歲',
    '犯太歲',
    '太歲查詢',
    '太歲化解',
    '本命年',
    '沖太歲',
    '刑太歲',
    '害太歲',
    '太歴符',
    '拜太歲',
    '2026哪個生肖犯太歲',
  ],
  canonical: 'https://minglixuexi.com/taisu',
};

// 生成元数据
export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata({
    title: SEO_CONFIG.title,
    description: SEO_CONFIG.description,
    keywords: SEO_CONFIG.keywords,
    canonical: SEO_CONFIG.canonical,
    ogImage: 'https://minglixuexi.com/og-taisui.png',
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
  { name: '太歲查詢' },
];

// FAQ 结构化数据
const faqData = [
  {
    question: '什麼是犯太歲？',
    answer: '犯太歲是指生肖與當年的太歲生肖產生沖剋關係。在中國傳統文化中，太歲是當年的值年神，掌管一年的吉凶禍福。犯太歲的人容易遇到運勢波動、事業不順、財運不佳等情況。常見的犯太歲類型包括：本命年（值太歲）、沖太歲、刑太歲、害太歲、破太歲。',
  },
  {
    question: '2026年哪些生肖犯太歲？',
    answer: '2026年是丙午年（馬年），太歲為午馬。犯太歲的生肖包括：值太歲（馬，本命年）、沖太歲（鼠，子午相沖）、害太歲（牛，丑午相害）、刑太歲（羊，午午相刑）。這四個生肖在2026年需要特別注意運勢變化，做好化解準備。',
  },
  {
    question: '犯太歲會怎麼樣？',
    answer: '犯太歲的人可能會遇到：事業受阻、工作不順、人際關係緊張、財運波動、健康問題、情緒不穩等。但不必過於擔憂，犯太歲不一定是壞事，也可能是轉機。通過正確的化解方法，可以平安度過太歲年，甚至轉危為機。',
  },
  {
    question: '如何化解犯太歲？',
    answer: '化解犯太歷的方法包括：1）拜太歲：年初到太歲廟拜太歲，祈求平安；2）佩戴太歲符：請專業人士開光的太歲符；3）穿紅色內衣：傳統習俗，增加正能量；4）做善事積德：行善積德可以改善運勢；5）保持謙遜：避免衝突，以和為貴；6）注意健康：定期體檢，適當運動。',
  },
  {
    question: '本命年需要注意什麼？',
    answer: '本命年（值太歲）是犯太歷的一種，需要注意：1）穿紅：紅色內衣、紅繩、紅腰帶等；2）佩戴生肖飾品：如玉佩、金飾等；3）避免參加喪事：避免沖撞；4）少做重大決策：投資、創業等需謹慎；5）多行善事：積累福報；6）保持樂觀：心態決定運勢；7）佩戴太歲符：專業開光加持。',
  },
  {
    question: '太歲符怎麼佩戴？',
    answer: '太歲符的佩戴方法：1）請專業人士開光：未開光的太歲符效果不佳；2）佩戴位置：一般戴在胸前或放在隨身包裡；3）保持清潔：避免污穢；4）每年更換：太歲符有效期一年，需要每年更換；5）誠心祈禱：佩戴時要心誠意正；6）妥善保管：不佩戴時放在乾淨高處。建議到正規寺廟或請專業命理師開光。',
  },
];

export default function TaiSuiPage() {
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
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-orange-900 to-amber-900">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          {/* 背景装饰 */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 right-10 w-96 h-96 bg-red-500 rounded-full filter blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-20 left-10 w-72 h-72 bg-orange-500 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
            {/* 面包屑 */}
            <Breadcrumb items={breadcrumbItems} className="mb-8" />

            {/* 标题区域 */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center px-4 py-2 mb-6 bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-full">
                <span className="text-red-300 text-sm font-medium">
                  ⚠️ 2026太歲查詢 · 專業化解方法 · 已服務 678 人
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                <span className="bg-gradient-to-r from-red-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                  2026太歲查詢
                </span>
                <br />
                犯太歲化解指南
              </h1>

              <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
                2026丙午年，哪些生肖犯太歲？如何化解？立即查詢，平安度過太歲年
              </p>

              {/* 信任指标 */}
              <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>完全免費查詢</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>專業化解方法</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>太歲符開光</span>
                </div>
              </div>
            </div>

            {/* 主工具 */}
            <TaiSuiClient />

            {/* 2026年太歲生肖概述 */}
            <div className="mt-16 bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-white text-center mb-8">2026丙午年犯太歲生肖</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-6xl mb-3">🐴</div>
                  <div className="text-xl font-bold text-white mb-2">馬（值太歲）</div>
                  <div className="text-sm text-gray-300">本命年，需特別注意</div>
                  <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 bg-red-500/30 text-red-300 rounded-full text-xs">
                    <span>⚠️</span> 最嚴重
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-6xl mb-3">🐀</div>
                  <div className="text-xl font-bold text-white mb-2">鼠（沖太歲）</div>
                  <div className="text-sm text-gray-300">子午相沖，運勢波動</div>
                  <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 bg-orange-500/30 text-orange-300 rounded-full text-xs">
                    <span>⚡</span> 沖擊大
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-6xl mb-3">🐂</div>
                  <div className="text-xl font-bold text-white mb-2">牛（害太歲）</div>
                  <div className="text-sm text-gray-300">丑午相害，人際需謹慎</div>
                  <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 bg-yellow-500/30 text-yellow-300 rounded-full text-xs">
                    <span>⚠️</span> 需注意
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-6xl mb-3">🐐</div>
                  <div className="text-xl font-bold text-white mb-2">羊（刑太歲）</div>
                  <div className="text-sm text-gray-300">午午相刑，內心糾結</div>
                  <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 bg-yellow-500/30 text-yellow-300 rounded-full text-xs">
                    <span>⚠️</span> 需注意
                  </div>
                </div>
              </div>
            </div>

            {/* 内容区块 */}
            <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 什么是犯太岁 */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-3xl">📜</span>
                  什麼是犯太歲？
                </h2>
                <p className="text-gray-300 leading-relaxed mb-4">
                  <strong className="text-red-400">犯太歲</strong>是中國傳統命理學中的重要概念。太歲是當年的值年神，掌管該年的吉凶禍福。每個太歲都有自己的屬性，當某個生肖與當年太歲產生沖剋關係時，就稱為「犯太歲」。
                </p>
                <p className="text-gray-300 leading-relaxed">
                  犯太歲的類型包括：<strong className="text-red-400">值太歲</strong>（本命年）、<strong className="text-red-400">沖太歲</strong>（與太歲相沖）、<strong className="text-red-400">刑太歲</strong>（與太歲相刑）、<strong className="text-red-400">害太歲</strong>（與太歲相害）、<strong className="text-red-400">破太歲</strong>（與太歲相破）。其中以值太歲和沖太歲最為嚴重。
                </p>
              </div>

              {/* 犯太岁的表现 */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-3xl">⚠️</span>
                  犯太歲的表現
                </h2>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <span className="text-red-400 mt-1">●</span>
                    <span><strong className="text-white">事業受阻：</strong>工作不順，升職困難，易犯小人</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-400 mt-1">●</span>
                    <span><strong className="text-white">財運不佳：</strong>投資失利，錢財流失，破財消災</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-400 mt-1">●</span>
                    <span><strong className="text-white">感情波折：</strong>關係不穩，爭吵增多，容易分手</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-400 mt-1">●</span>
                    <span><strong className="text-white">健康問題：</strong>容易生病，小病不斷，需注意安全</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-400 mt-1">●</span>
                    <span><strong className="text-white">情緒不穩：</strong>內心焦慮，容易煩躁，睡眠不佳</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 化解方法 */}
            <div className="mt-16 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-white text-center mb-8 flex items-center justify-center gap-2">
                <span>🔮</span> 犯太歲化解方法
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { icon: '🙏', title: '拜太歲', desc: '年初到太歲廟拜太歲，祈求一年平安順遂' },
                  { icon: '📿', title: '佩戴太歲符', desc: '請專業人士開光的太歲符，隨身佩戴保平安' },
                  { icon: '👕', title: '穿紅色衣物', desc: '紅色內衣、紅繩、紅腰帶，增加正能量' },
                  { icon: '💝', title: '行善積德', desc: '多做善事，幫助他人，累積福報改善運勢' },
                  { icon: '🧘', title: '保持平和心態', desc: '避免衝突爭吵，以和為貴，心態決定運勢' },
                  { icon: '🏥', title: '注意健康安全', desc: '定期體檢，適當運動，避免危險活動' },
                ].map((method) => (
                  <div key={method.title} className="bg-white/10 rounded-xl p-6">
                    <div className="text-4xl mb-3">{method.icon}</div>
                    <h3 className="text-lg font-bold text-white mb-2">{method.title}</h3>
                    <p className="text-sm text-gray-400">{method.desc}</p>
                  </div>
                ))}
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
                    <h3 className="text-lg font-semibold text-red-400 mb-3">{faq.question}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 内部链接 */}
            <div className="mt-16">
              <InternalLinks
                pageType="taisui"
                currentKeyword="2026太歲查詢"
                lang="zh-TW"
                count={8}
                layout="grid"
              />
            </div>

            {/* CTA区块 */}
            <div className="mt-16 bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                2026年，您犯太歲嗎？
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                立即查詢您的生肖是否犯太歲，了解專業化解方法，平安度過2026年
              </p>
              <button
                onClick={() => document.querySelector('button')?.focus()}
                className="px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold rounded-xl hover:from-red-600 hover:to-orange-600 transition-all shadow-lg hover:shadow-red-500/50"
              >
                免費查詢我的太歲
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

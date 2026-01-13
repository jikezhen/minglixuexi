import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateBreadcrumbJsonLd } from '@/components/SeoHead';
import { ZODIAC_SIGNS } from '@/lib/constants';

// 静态生成配置
export const dynamic = 'force-static';
export const revalidate = 604800; // 每周重新生成

// 生成静态参数
export async function generateStaticParams() {
  return ZODIAC_SIGNS.map((sign) => ({
    sign: sign.id,
  }));
}

// 生成元数据
export async function generateMetadata({ params }: { params: Promise<{ sign: string }> }): Promise<Metadata> {
  const { sign } = await params;
  const zodiac = ZODIAC_SIGNS.find((s) => s.id === sign);

  if (!zodiac) {
    return {
      title: '找不到頁面',
    };
  }

  const title = `${zodiac.name['zh-TW']}年運勢 - 2025生肖運勢解析 | 命理學習`;
  const description = `2025年${zodiac.name['zh-TW']}年運勢完整解析，包括事業、財運、愛情、健康全方位預測。立即查看${zodiac.name['zh-TW']}年運勢，掌握2025年機遇！`;

  return {
    title,
    description,
    keywords: [
      `${zodiac.name['zh-TW']}年運勢`,
      '2025生肖運勢',
      `${zodiac.name['zh-TW']}2025`,
      '生肖算命',
      '免費算命',
    ].join(', '),
    openGraph: {
      title,
      description,
      url: `https://minglixuexi.com/zodiac/${zodiac.id}`,
      siteName: '命理學習',
      locale: 'zh-TW',
      type: 'article',
      images: [
        {
          url: `https://minglixuexi.com/og-zodiac-${zodiac.id}.png`,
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
      images: [`https://minglixuexi.com/og-zodiac-${zodiac.id}.png`],
    },
    alternates: {
      canonical: `https://minglixuexi.com/zodiac/${zodiac.id}`,
      languages: {
        'zh-TW': `https://minglixuexi.com/zodiac/${zodiac.id}`,
        'zh-CN': `https://minglixuexi.com/zodiac/${zodiac.id}?lang=zh-CN`,
        'en': `https://minglixuexi.com/zodiac/${zodiac.id}?lang=en`,
      },
    },
  };
}

export default async function ZodiacSignPage({ params }: { params: Promise<{ sign: string }> }) {
  const { sign } = await params;
  const zodiacSign = ZODIAC_SIGNS.find((s) => s.id === sign);

  if (!zodiacSign) {
    notFound();
  }

  const otherZodiacs = ZODIAC_SIGNS.filter((s) => s.id !== zodiacSign.id);

  // 生成面包屑结构化数据
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: '首頁', item: 'https://minglixuexi.com' },
    { name: '生肖運勢', item: 'https://minglixuexi.com/zodiac' },
    { name: `${zodiacSign.name['zh-TW']}年運勢`, item: `https://minglixuexi.com/zodiac/${zodiacSign.id}` },
  ]);

  return (
    <>
      {breadcrumbJsonLd}

      {/* 页面头部 */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-dark-800 dark:to-dark-900 section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            {/* 生肖图标 */}
            <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 text-6xl mb-6 shadow-medium">
              {zodiacSign.icon}
            </div>

            {/* 标题 */}
            <h1 className="text-h1 md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              2025年{zodiacSign.name['zh-TW']}年運勢
            </h1>

            {/* 描述 */}
            <p className="text-body-xl text-gray-600 dark:text-gray-400 mb-8">
              2025乙巳蛇年，{zodiacSign.name['zh-TW']}年運勢全面解析。事業、財運、愛情、健康，全方位掌握你的2025！
            </p>

            {/* 快速导航 */}
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#career" className="btn-primary">
                事業運
              </a>
              <a href="#wealth" className="btn-secondary">
                財運
              </a>
              <a href="#love" className="btn-secondary">
                愛情運
              </a>
              <a href="#health" className="btn-secondary">
                健康運
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 运势详情 */}
      <section className="section bg-white dark:bg-dark-900">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* 整体运势 */}
            <div className="card p-8">
              <h2 className="text-h2 font-bold text-gray-900 dark:text-white mb-6">
                整體運勢概述
              </h2>
              <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed">
                2025乙巳蛇年對於{zodiacSign.name['zh-TW']}年的人來說，是充滿變化與機遇的一年。整體運勢呈現先抑後揚的態勢，上半年可能會遇到一些挑戰，但下半年將迎來轉機。建議保持冷靜，穩健前行，把握下半年的好機會。
              </p>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">★★★★☆</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">整體運勢</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-600 dark:text-accent-400">★★★★★</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">事業運</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400">★★★★☆</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">財運</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-600 dark:text-pink-400">★★★☆☆</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">愛情運</div>
                </div>
              </div>
            </div>

            {/* 事业运 */}
            <div id="career" className="card p-8">
              <h3 className="text-h3 font-bold text-gray-900 dark:text-white mb-4">
                事業運勢
              </h3>
              <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                {zodiacSign.name['zh-TW']}年的人在2025年的事業運勢相當不錯。工作上會有新的機會出現，特別是在年中時段。建議把握機會，勇於接受挑戰。同事間的合作關係良好，有利於團隊項目。
              </p>
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">開運建議</h4>
              <ul className="list-disc list-inside space-y-2 text-body text-gray-700 dark:text-gray-300">
                <li>適宜：開展新項目、尋求合作、提升技能</li>
                <li>禁忌：過度冒進、與上司衝突、頻繁跳槽</li>
                <li>吉利顏色：藍色、灰色</li>
                <li>吉利數字：3、8</li>
              </ul>
            </div>

            {/* 财运 */}
            <div id="wealth" className="card p-8">
              <h3 className="text-h3 font-bold text-gray-900 dark:text-white mb-4">
                財運分析
              </h3>
              <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                2025年{zodiacSign.name['zh-TW']}年的財運穩中有升。正財穩定，偏財運方面需要謹慎。投資理財宜保守，避免高風險項目。下半年財運較好，可考慮適當投資。
              </p>
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">開運建議</h4>
              <ul className="list-disc list-inside space-y-2 text-body text-gray-700 dark:text-gray-300">
                <li>適宜：保守投資、定期存款、購買穩健基金</li>
                <li>禁忌：高槓桿投資、借錢投資、賭博</li>
                <li>財位：辦公室西北方、家中的東南方</li>
                <li>招財物品：聚寶盆、金蟬、銅錢</li>
              </ul>
            </div>

            {/* 爱情运 */}
            <div id="love" className="card p-8">
              <h3 className="text-h3 font-bold text-gray-900 dark:text-white mb-4">
                愛情運勢
              </h3>
              <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                單身者有機會遇到心儀對象，但需要主動出擊。有伴侶者感情穩定，但需要多加溝通，避免誤會。已婚者家庭和睦，但要關注伴侣的感受。
              </p>
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">開運建議</h4>
              <ul className="list-disc list-inside space-y-2 text-body text-gray-700 dark:text-gray-300">
                <li>適宜：參加社交活動、約會、旅行增進感情</li>
                <li>禁忌：爭吵、冷戰、過度控制對方</li>
                <li>桃花方位：西方</li>
                <li>增強物品：粉晶、紅繩</li>
              </ul>
            </div>

            {/* 健康运 */}
            <div id="health" className="card p-8">
              <h3 className="text-h3 font-bold text-gray-900 dark:text-white mb-4">
                健康運勢
              </h3>
              <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                {zodiacSign.name['zh-TW']}年的人在2025年需要特別注意腸胃和呼吸系統健康。建議保持規律作息，適當運動，飲食清淡。定期體檢很重要，預防勝於治療。
              </p>
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">健康建議</h4>
              <ul className="list-disc list-inside space-y-2 text-body text-gray-700 dark:text-gray-300">
                <li>適宜：瑜伽、慢跑、游泳、早睡早起</li>
                <li>禁忌：熬夜、過度勞累、暴飲暴食</li>
                <li>注意部位：腸胃、肺部、皮膚</li>
                <li>養生食物：綠茶、蜂蜜、蓮子、百合</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 其他生肖 */}
      <section className="section bg-gray-50 dark:bg-dark-800">
        <div className="container-custom">
          <h2 className="text-h2 font-bold text-gray-900 dark:text-white mb-8 text-center">
            查看其他生肖運勢
          </h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {otherZodiacs.map((otherSign) => (
              <Link
                key={otherSign.id}
                href={`/zodiac/${otherSign.id}`}
                className="group flex flex-col items-center p-4 bg-white dark:bg-dark-700 rounded-xl hover:shadow-medium transition-all hover:-translate-y-1"
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
                  {otherSign.icon}
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {otherSign.name['zh-TW']}年
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 相关工具 */}
      <section className="section bg-white dark:bg-dark-900">
        <div className="container-custom">
          <h2 className="text-h2 font-bold text-gray-900 dark:text-white mb-8 text-center">
            相關命理工具
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Link href="/bazi/calculator" className="card card-hover p-6 text-center">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">八字排盤</h3>
              <p className="text-body-sm text-gray-600 dark:text-gray-400">AI智能排盤，精準分析八字命理</p>
            </Link>
            <Link href="/horoscope/daily" className="card card-hover p-6 text-center">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">今日運勢</h3>
              <p className="text-body-sm text-gray-600 dark:text-gray-400">12星座今日運勢免費查詢</p>
            </Link>
            <Link href="/calendar" className="card card-hover p-6 text-center">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">黃曆查詢</h3>
              <p className="text-body-sm text-gray-600 dark:text-gray-400">農曆黃曆每日吉時查詢</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

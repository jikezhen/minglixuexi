import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Language } from '@/types';

/**
 * 内部链接项
 */
export interface InternalLinkItem {
  /** 标题（必须含关键词） */
  title: string;
  /** 描述（含关键词变体） */
  description: string;
  /** 链接地址 */
  href: string;
  /** 缩略图（可选） */
  thumbnail?: string;
  /** 标签（如"热门"、"推荐"） */
  tag?: string;
}

/**
 * 内部链接配置（哥飞推荐）
 */
export interface InternalLinksConfig {
  /** 当前页面类型 */
  pageType: 'bazi' | 'zodiac' | 'fengshui' | 'dream' | 'naming' | 'calendar' | 'taisui' | 'home';
  /** 当前主关键词 */
  currentKeyword: string;
  /** 语言 */
  lang?: Language;
  /** 显示数量（3-8个） */
  count?: number;
  /** 布局方式 */
  layout?: 'grid' | 'list' | 'sidebar';
}

/**
 * 哥飞式内部链接组件（核心SEO要素）
 *
 * 哥飞铁律：每篇新文章必须锚文本外链到3-8篇老文章（用精确关键词做锚文本）
 *
 * 特性：
 * - 根据当前页面类型自动推荐相关页面
 * - 锚文本自然包含关键词
 * - 卡片式设计，移动端友好
 * - 支持繁简英三版本
 * - 可放置于文章底部（扩展阅读）+ 侧边栏（桌面端）
 *
 * @example
 * ```tsx
 * <InternalLinks
 *   pageType="bazi"
 *   currentKeyword="八字算命"
 *   lang="zh-TW"
 *   count={6}
 *   layout="grid"
 * />
 * ```
 */
export function InternalLinks({
  pageType,
  currentKeyword,
  lang = 'zh-TW',
  count = 6,
  layout = 'grid',
}: InternalLinksConfig) {
  // 根据页面类型和语言获取推荐链接
  const relatedLinks = getRelatedLinks(pageType, lang, count);

  if (relatedLinks.length === 0) {
    return null;
  }

  // 获取标题文本
  const titleText = getSectionTitle(lang, layout);

  return (
    <div className={`internal-links ${layout === 'sidebar' ? 'sidebar-internal-links' : ''}`}>
      {/* 标题 */}
      <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center">
        <span className="mr-2">📎</span>
        {titleText}
      </h3>

      {/* 链接列表 */}
      {layout === 'grid' ? (
        <GridLinks links={relatedLinks} lang={lang} />
      ) : layout === 'list' ? (
        <ListLinks links={relatedLinks} lang={lang} />
      ) : (
        <SidebarLinks links={relatedLinks} lang={lang} />
      )}
    </div>
  );
}

/**
 * 网格布局链接（文章底部）
 */
function GridLinks({ links, lang }: { links: InternalLinkItem[]; lang: Language }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {links.map((link, index) => (
        <LinkCard key={index} link={link} lang={lang} />
      ))}
    </div>
  );
}

/**
 * 列表布局链接（简洁版）
 */
function ListLinks({ links, lang }: { links: InternalLinkItem[]; lang: Language }) {
  return (
    <div className="space-y-3">
      {links.map((link, index) => (
        <LinkListItem key={index} link={link} lang={lang} />
      ))}
    </div>
  );
}

/**
 * 侧边栏布局链接（桌面端）
 */
function SidebarLinks({ links, lang }: { links: InternalLinkItem[]; lang: Language }) {
  return (
    <div className="space-y-4">
      {links.map((link, index) => (
        <SidebarLinkCard key={index} link={link} lang={lang} />
      ))}
    </div>
  );
}

/**
 * 链接卡片（网格布局）
 */
function LinkCard({ link, lang }: { link: InternalLinkItem; lang: Language }) {
  return (
    <Link
      href={link.href}
      className="group block bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 overflow-hidden"
    >
      {/* 缩略图 */}
      {link.thumbnail && (
        <div className="relative h-40 w-full bg-gradient-to-br from-purple-100 to-indigo-100">
          <Image
            src={link.thumbnail}
            alt={link.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {/* 标签 */}
          {link.tag && (
            <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
              {link.tag}
            </span>
          )}
        </div>
      )}

      {/* 内容 */}
      <div className="p-4">
        <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
          {link.title}
        </h4>
        <p className="text-sm text-gray-600 line-clamp-2">{link.description}</p>
      </div>
    </Link>
  );
}

/**
 * 链接列表项（简洁版）
 */
function LinkListItem({ link, lang }: { link: InternalLinkItem; lang: Language }) {
  return (
    <Link
      href={link.href}
      className="flex items-start space-x-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all group"
    >
      {/* 缩略图（小） */}
      {link.thumbnail && (
        <div className="relative w-16 h-16 flex-shrink-0 bg-gradient-to-br from-purple-100 to-indigo-100 rounded">
          <Image
            src={link.thumbnail}
            alt={link.title}
            fill
            className="object-cover rounded"
          />
        </div>
      )}

      {/* 内容 */}
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">
          {link.title}
        </h4>
        <p className="text-sm text-gray-600 line-clamp-2">{link.description}</p>
      </div>
    </Link>
  );
}

/**
 * 侧边栏链接卡片
 */
function SidebarLinkCard({ link, lang }: { link: InternalLinkItem; lang: Language }) {
  return (
    <Link
      href={link.href}
      className="group block bg-white rounded-lg shadow-sm hover:shadow-md transition-all p-3 border border-gray-200"
    >
      <h4 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors line-clamp-2 text-sm">
        {link.title}
      </h4>
      <p className="text-xs text-gray-600 line-clamp-2">{link.description}</p>
    </Link>
  );
}

/**
 * 获取区块标题
 */
function getSectionTitle(lang: Language, layout: string): string {
  if (layout === 'sidebar') {
    return lang === 'zh-TW' ? '相關推薦' : lang === 'zh-CN' ? '相关推荐' : 'Related';
  }

  return lang === 'zh-TW'
    ? '延伸閱讀'
    : lang === 'zh-CN'
    ? '延伸阅读'
    : 'Further Reading';
}

/**
 * 获取相关链接（哥飞推荐配置）
 */
function getRelatedLinks(
  pageType: string,
  lang: Language,
  count: number
): InternalLinkItem[] {
  const linksMap = getLinksMap(lang);
  const links = linksMap[pageType] || [];

  return links.slice(0, count);
}

/**
 * 链接映射表（哥飞精选）
 */
function getLinksMap(lang: Language): Record<string, InternalLinkItem[]> {
  const maps: Record<Language, Record<string, InternalLinkItem[]>> = {
    'zh-TW': {
      home: [
        {
          title: '八字算命免費排盤',
          description: 'AI智能八字排盤，30秒獲取專業命盤分析',
          href: '/bazi-calculator',
          thumbnail: '/images/bazi-calculator-thumb.jpg',
          tag: '熱門',
        },
        {
          title: '每日星座運勢',
          description: '12星座今日運勢查詢，事業財運愛情全解析',
          href: '/daily-horoscope',
          thumbnail: '/images/horoscope-thumb.jpg',
          tag: '每日更新',
        },
        {
          title: '生肖配對查詢',
          description: '12生肖配對指數，測試你們的緣分與適配度',
          href: '/zodiac-compatibility',
          thumbnail: '/images/zodiac-compatibility-thumb.jpg',
        },
        {
          title: '周公解夢大全',
          description: 'AI智能解夢，夢見什麼代表什麼？一查便知',
          href: '/dream-interpretation',
          thumbnail: '/images/dream-thumb.jpg',
        },
        {
          title: '免費寶寶起名',
          description: '專業姓名學分析，為寶寶取個好名字',
          href: '/baby-naming',
          thumbnail: '/images/naming-thumb.jpg',
        },
        {
          title: '黃曆擇吉日',
          description: '今日黃曆查詢，吉日吉時一鍵查看',
          href: '/chinese-calendar',
          thumbnail: '/images/calendar-thumb.jpg',
          tag: '實用',
        },
        {
          title: '太歲查詢2026',
          description: '2026年犯太歲生肖查詢，化解太歲方法',
          href: '/taisui-2026',
          thumbnail: '/images/taisui-thumb.jpg',
          tag: '2026',
        },
        {
          title: '風水布局知識',
          description: '家居風水布局教程，招財開運不求人',
          href: '/feng-shui-tips',
          thumbnail: '/images/fengshui-thumb.jpg',
        },
      ],
      bazi: [
        {
          title: '八字合婚算命',
          description: '八字合婚免費測試，查看你們的婚姻匹配度',
          href: '/bazi-marriage',
        },
        {
          title: '八字五行分析',
          description: '五行缺什麼？專業五行分析與開運建議',
          href: '/bazi-five-elements',
        },
        {
          title: '八字事業運',
          description: '從八字看事業運勢，適合什麼職業一測便知',
          href: '/bazi-career',
        },
        {
          title: '八字財運分析',
          description: '你什麼時候發財？八字財運大解析',
          href: '/bazi-wealth',
        },
        {
          title: '八字愛情婚姻',
          description: '八字看婚姻運，何時能遇到真命天子',
          href: '/bazi-love',
        },
        {
          title: '八字健康運分析',
          description: '從八字看健康，提前預防疾病風險',
          href: '/bazi-health',
        },
        {
          title: '紫微斗數排盤',
          description: '紫微斗數免費排盤，專業命理師解讀',
          href: '/ziwei-doushu',
        },
        {
          title: '生肖配對算命',
          description: '12生肖配對查詢，緣分指數一測便知',
          href: '/zodiac-compatibility',
        },
      ],
      zodiac: [
        {
          title: '12星座運勢2026',
          description: '2026年星座運勢完整版，事業財運愛情健康',
          href: '/horoscope-2026',
          tag: '2026',
        },
        {
          title: '星座配對分析',
          description: '12星座配對指數，你們有多合適？',
          href: '/zodiac-compatibility',
        },
        {
          title: '上升星座查詢',
          description: '上升星座怎麼查？輸入出生時間立即查詢',
          href: '/rising-sign',
        },
        {
          title: '星座性格分析',
          description: '12星座完整性格解析，優缺點一網打盡',
          href: '/zodiac-personality',
        },
        {
          title: '星座愛情配對',
          description: '12星座愛情匹配度，誰是你的真命天子',
          href: '/zodiac-love',
        },
        {
          title: '星座職業適配',
          description: '12星座適合什麼工作？發揮你的最大優勢',
          href: '/zodiac-career',
        },
        {
          title: '星座運勢週報',
          description: '每週星座運勢更新，提前規劃你的一周',
          href: '/weekly-horoscope',
          tag: '每週更新',
        },
        {
          title: '月亮星座查詢',
          description: '月亮星座怎麼查？影響你的內在情緒',
          href: '/moon-sign',
        },
      ],
      fengshui: [
        {
          title: '家居風水布局',
          description: '客廳臥室廚房風水布局，招財開運不求人',
          href: '/home-feng-shui',
        },
        {
          title: '辦公室風水',
          description: '辦公桌風水布局，提升事業運和財運',
          href: '/office-feng-shui',
        },
        {
          title: '風水擺件推薦',
          description: '招財風水擺件，家中必備開運寶物',
          href: '/feng-shui-items',
        },
        {
          title: '風水化煞方法',
          description: '家居風水煞氣怎麼化解？專家教學',
          href: '/feng-shui-cures',
        },
        {
          title: '風水魚缸擺放',
          description: '風水魚缸正確擺放位置，催財避邪',
          href: '/feng-shui-aquarium',
        },
        {
          title: '風水植物推薦',
          description: '風水開運植物，招財進寶綠化環境',
          href: '/feng-shui-plants',
        },
        {
          title: '風水顏色選擇',
          description: '家居風水顏色搭配，五五行色彩開運法',
          href: '/feng-shui-colors',
        },
        {
          title: '風水鏡子擺放',
          description: '風水鏡子擺放禁忌，錯誤擺放招災',
          href: '/feng-shui-mirrors',
        },
      ],
      dream: [
        {
          title: '夢見蛇代表什麼',
          description: '周公解夢：夢見蛇是好是壞？完整解析',
          href: '/dream-snake',
        },
        {
          title: '夢見牙齒掉落',
          description: '夢見掉牙齒是什麼意思？周公解夢解析',
          href: '/dream-teeth',
        },
        {
          title: '夢見懷孕',
          description: '夢見懷孕代表什麼？好運還是壞運？',
          href: '/dream-pregnant',
        },
        {
          title: '夢見死人',
          description: '夢見死人好不好？周公解夢詳細解釋',
          href: '/dream-death',
        },
        {
          title: '夢見水',
          description: '夢見水是什麼意思？周公解夢大全',
          href: '/dream-water',
        },
        {
          title: '夢見錢',
          description: '夢見撿到錢或掉錢？財運夢境解析',
          href: '/dream-money',
        },
        {
          title: '夢見結婚',
          description: '夢見自己結婚是什麼意思？愛情運解析',
          href: '/dream-wedding',
        },
        {
          title: '夢見被追殺',
          description: '夢見被追殺代表什麼？壓力夢境解析',
          href: '/dream-chased',
        },
      ],
      naming: [
        {
          title: '寶寶起名免費',
          description: '專業姓名學分析，為寶寶取個好名字',
          href: '/baby-naming',
          tag: '熱門',
        },
        {
          title: '姓名學測試',
          description: '免費姓名學測試，你的名字好運嗎？',
          href: '/name-test',
        },
        {
          title: '公司起名大全',
          description: '公司起名免費工具，打造旺財好名稱',
          href: '/company-naming',
        },
        {
          title: '英文名起名',
          description: '英文名字起名工具，專業英文名測試',
          href: '/english-naming',
        },
        {
          title: '改名注意事項',
          description: '改名能改運嗎？專業改名建議',
          href: '/name-change',
        },
        {
          title: '五行起名法',
          description: '寶寶五行缺什麼？專業五行起名',
          href: '/five-elements-naming',
        },
        {
          title: '起名禁忌大全',
          description: '起名有哪些禁忌？避免這些名字',
          href: '/naming-taboos',
        },
        {
          title: '生辰八字起名',
          description: '結合八字起名，量身定制好名字',
          href: '/bazi-naming',
        },
      ],
      calendar: [
        {
          title: '今日黃曆查詢',
          description: '今日黃曆宜忌，吉日吉時一鍵查看',
          href: '/chinese-calendar',
          tag: '每日更新',
        },
        {
          title: '2026年黃曆',
          description: '2026年完整黃曆，吉日查詢工具',
          href: '/calendar-2026',
          tag: '2026',
        },
        {
          title: '結婚吉日查詢',
          description: '2026年結婚吉日，黃曆擇日完整版',
          href: '/wedding-dates',
        },
        {
          title: '入宅吉日查詢',
          description: '2026年入宅吉日，搬家黃道吉日',
          href: '/moving-dates',
        },
        {
          title: '動土吉日查詢',
          description: '2026年動土吉日，裝修開工好日子',
          href: '/construction-dates',
        },
        {
          title: '簽合同吉日',
          description: '2026年簽約吉日，商務合作好日子',
          href: '/contract-dates',
        },
        {
          title: '出行吉日查詢',
          description: '2026年出行吉日，旅遊好日子',
          href: '/travel-dates',
        },
        {
          title: '開業吉日查詢',
          description: '2026年開業吉日，公司開張好日子',
          href: '/opening-dates',
        },
      ],
      taisui: [
        {
          title: '2026年犯太歲生肖',
          description: '2026年哪些生肖犯太歲？完整解析',
          href: '/taisui-2026',
          tag: '2026',
        },
        {
          title: '犯太歲怎麼化解',
          description: '2026年犯太歲化解方法，平安順遂',
          href: '/taisui-cures',
        },
        {
          title: '太歲符佩戴禁忌',
          description: '太歲符怎麼佩戴？注意這些禁忌',
          href: '/taisui-talisman',
        },
        {
          title: '拜太歲流程',
          description: '2026年拜太歲正確流程，祈福平安',
          href: '/taisui-worship',
        },
        {
          title: '太歲生肖查詢',
          description: '你屬什麼？2026年是否犯太歲？',
          href: '/taisui-check',
        },
        {
          title: '本命年注意事項',
          description: '2026年本命年生肖，注意這些禁忌',
          href: '/benmingnian',
        },
        {
          title: '刑太歲沖太歲',
          description: '什麼是刑太歲沖太歲？影響有多大',
          href: '/taisui-types',
        },
        {
          title: '太歲運勢查詢',
          description: '2026年太歲運勢，整體運勢早知道',
          href: '/taisui-fortune',
        },
      ],
    },
    'zh-CN': {
      // 简体版本（类似繁体，使用简体字）
      home: [
        {
          title: '八字算命免费排盘',
          description: 'AI智能八字排盘，30秒获取专业命盘分析',
          href: '/bazi-calculator',
          tag: '热门',
        },
        {
          title: '每日星座运势',
          description: '12星座今日运势查询，事业财运爱情全解析',
          href: '/daily-horoscope',
          tag: '每日更新',
        },
        {
          title: '生肖配对查询',
          description: '12生肖配对指数，测试你们的缘分与适配度',
          href: '/zodiac-compatibility',
        },
        {
          title: '周公解梦大全',
          description: 'AI智能解梦，梦见什么代表什么？一查便知',
          href: '/dream-interpretation',
        },
        {
          title: '免费宝宝起名',
          description: '专业姓名学分析，为宝宝取个好名字',
          href: '/baby-naming',
        },
        {
          title: '黄历择吉日',
          description: '今日黄历查询，吉日吉时一键查看',
          href: '/chinese-calendar',
          tag: '实用',
        },
        {
          title: '太岁查询2026',
          description: '2026年犯太岁生肖查询，化解太岁方法',
          href: '/taisui-2026',
          tag: '2026',
        },
        {
          title: '风水布局知识',
          description: '家居风水布局教程，招财开运不求人',
          href: '/feng-shui-tips',
        },
      ],
      // 其他页面类型类似...
      bazi: [],
      zodiac: [],
      fengshui: [],
      dream: [],
      naming: [],
      calendar: [],
      taisui: [],
    },
    'en': {
      home: [
        {
          title: 'Free Bazi Calculator',
          description: 'AI-powered Bazi chart analysis in 30 seconds',
          href: '/bazi-calculator',
          tag: 'Popular',
        },
        {
          title: 'Daily Horoscope',
          description: '12 zodiac signs daily fortune for career, wealth, and love',
          href: '/daily-horoscope',
          tag: 'Daily',
        },
        {
          title: 'Zodiac Compatibility',
          description: 'Test your compatibility with 12 zodiac signs',
          href: '/zodiac-compatibility',
        },
        {
          title: 'Dream Interpretation',
          description: 'AI dream analysis - what does your dream mean?',
          href: '/dream-interpretation',
        },
        {
          title: 'Baby Naming',
          description: 'Professional numerology analysis for baby names',
          href: '/baby-naming',
        },
        {
          title: 'Chinese Calendar',
          description: 'Daily Chinese almanac for auspicious dates',
          href: '/chinese-calendar',
          tag: 'Useful',
        },
        {
          title: 'Tai Sui 2026',
          description: 'Check your zodiac sign for Tai Sui clash in 2026',
          href: '/taisui-2026',
          tag: '2026',
        },
        {
          title: 'Feng Shui Tips',
          description: 'Home Feng Shui layout guide for wealth and luck',
          href: '/feng-shui-tips',
        },
      ],
      // 其他页面类型类似...
      bazi: [],
      zodiac: [],
      fengshui: [],
      dream: [],
      naming: [],
      calendar: [],
      taisui: [],
    },
  };

  return maps[lang];
}

/**
 * 静态内部链接组件（用于静态页面）
 */
export function StaticInternalLinks({
  links,
  lang = 'zh-TW',
  layout = 'grid',
}: {
  links: InternalLinkItem[];
  lang?: Language;
  layout?: 'grid' | 'list' | 'sidebar';
}) {
  const titleText = getSectionTitle(lang, layout);

  return (
    <div className={`internal-links my-8 ${layout === 'sidebar' ? 'sidebar-internal-links' : ''}`}>
      <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center">
        <span className="mr-2">📎</span>
        {titleText}
      </h3>

      {layout === 'grid' ? (
        <GridLinks links={links} lang={lang} />
      ) : layout === 'list' ? (
        <ListLinks links={links} lang={lang} />
      ) : (
        <SidebarLinks links={links} lang={lang} />
      )}
    </div>
  );
}

/**
 * 内部链接容器（哥飞式布局）
 */
interface InternalLinksWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function InternalLinksWrapper({
  children,
  className = '',
}: InternalLinksWrapperProps) {
  return (
    <div
      className={`bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 border border-gray-200 ${className}`}
    >
      {children}
    </div>
  );
}

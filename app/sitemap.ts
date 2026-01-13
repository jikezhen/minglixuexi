import { MetadataRoute } from 'next';
import { Language } from '@/types';

/**
 * 哥飞式动态Sitemap.xml生成器
 *
 * 特性：
 * - 自动生成包含：首页、所有工具页、所有分类页、所有内容页
 * - 支持繁简英三版本分别生成（sitemap-zh-tw.xml、sitemap-zh-cn.xml、sitemap-en.xml）
 * - 优先级设置遵循哥飞推荐：
 *   - 首页：1.0，changefreq: 'daily'
 *   - 工具页：0.9，changefreq: 'weekly'
 *   - 分类页：0.8，changefreq: 'weekly'
 *   - 内容页：0.7，changefreq: 'monthly'
 *   - 每日运势：0.9，changefreq: 'daily'
 * - 所有URL包含lang参数
 * - 自动提交到Google Search Console（代码注释说明）
 */

// ==================== 配置 ====================

const SITE_URL = 'https://minglixuexi.com';

/**
 * Sitemap条目接口
 */
interface SitemapEntry {
  url: string;
  lastModified?: Date | string;
  changeFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'always' | 'hourly';
  priority?: number;
}

/**
 * 多语言Sitemap条目接口
 */
interface MultiLangSitemapEntry {
  url: string;
  lastModified?: Date | string;
  changeFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'always' | 'hourly';
  priority?: number;
  alternates?: {
    languages: Record<string, string>;
  };
}

// ==================== 静态页面配置（哥飞推荐优先级）====================

/**
 * 首页配置（哥飞铁律：priority 1.0, daily）
 */
const homePages: SitemapEntry[] = [
  {
    url: SITE_URL,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 1,
  },
];

/**
 * 工具页配置（哥飞铁律：priority 0.9, weekly）
 */
const toolPages: SitemapEntry[] = [
  // 八字工具
  { url: `${SITE_URL}/bazi-calculator`, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${SITE_URL}/bazi-marriage`, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${SITE_URL}/bazi-career`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/bazi-wealth`, changeFrequency: 'weekly', priority: 0.8 },

  // 星座工具
  { url: `${SITE_URL}/daily-horoscope`, changeFrequency: 'daily', priority: 0.9 },
  { url: `${SITE_URL}/horoscope-2026`, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${SITE_URL}/zodiac-compatibility`, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${SITE_URL}/rising-sign`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/moon-sign`, changeFrequency: 'weekly', priority: 0.8 },

  // 生肖工具
  { url: `${SITE_URL}/zodiac-compatibility`, changeFrequency: 'weekly', priority: 0.9 },

  // 风水工具
  { url: `${SITE_URL}/home-feng-shui`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/office-feng-shui`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/feng-shui-tips`, changeFrequency: 'weekly', priority: 0.8 },

  // 解梦工具
  { url: `${SITE_URL}/dream-interpretation`, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${SITE_URL}/dream-snake`, changeFrequency: 'monthly', priority: 0.7 },
  { url: `${SITE_URL}/dream-teeth`, changeFrequency: 'monthly', priority: 0.7 },
  { url: `${SITE_URL}/dream-pregnant`, changeFrequency: 'monthly', priority: 0.7 },

  // 起名工具
  { url: `${SITE_URL}/baby-naming`, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${SITE_URL}/name-test`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/company-naming`, changeFrequency: 'weekly', priority: 0.8 },

  // 黄历工具
  { url: `${SITE_URL}/chinese-calendar`, changeFrequency: 'daily', priority: 0.9 },
  { url: `${SITE_URL}/calendar-2026`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/wedding-dates`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/moving-dates`, changeFrequency: 'weekly', priority: 0.8 },

  // 太岁工具
  { url: `${SITE_URL}/taisui-2026`, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${SITE_URL}/taisui-cures`, changeFrequency: 'weekly', priority: 0.8 },
];

/**
 * 分类页配置（哥飞铁律：priority 0.8, weekly）
 */
const categoryPages: SitemapEntry[] = [
  { url: `${SITE_URL}/bazi`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/horoscope`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/zodiac`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/fengshui`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/dream`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/naming`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/calendar`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${SITE_URL}/taisui`, changeFrequency: 'weekly', priority: 0.8 },
];

/**
 * 生肖列表（12生肖）
 */
const zodiacSigns = [
  'rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake',
  'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig'
];

/**
 * 星座列表（12星座）
 */
const horoscopeSigns = [
  'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
  'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'
];

/**
 * 生肖页面生成（哥飞铁律：priority 0.7, weekly）
 */
const generateZodiacPages = (): SitemapEntry[] => {
  return zodiacSigns.map((sign) => ({
    url: `${SITE_URL}/zodiac/${sign}`,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
    lastModified: new Date(),
  }));
};

/**
 * 星座页面生成（哥飞铁律：priority 0.7, daily）
 */
const generateHoroscopePages = (): SitemapEntry[] => {
  return horoscopeSigns.map((sign) => ({
    url: `${SITE_URL}/horoscope/${sign}`,
    changeFrequency: 'daily' as const,
    priority: 0.7,
    lastModified: new Date(),
  }));
};

/**
 * 每日运势页面生成（哥飞铁律：priority 0.9, daily）
 */
const generateDailyPages = (): SitemapEntry[] => {
  const pages: SitemapEntry[] = [];

  // 今日运势
  pages.push({
    url: `${SITE_URL}/daily`,
    changeFrequency: 'daily',
    priority: 0.9,
    lastModified: new Date(),
  });

  // 12生肖每日运势
  zodiacSigns.forEach((sign) => {
    pages.push({
      url: `${SITE_URL}/daily/zodiac/${sign}`,
      changeFrequency: 'daily',
      priority: 0.8,
      lastModified: new Date(),
    });
  });

  // 12星座每日运势
  horoscopeSigns.forEach((sign) => {
    pages.push({
      url: `${SITE_URL}/daily/horoscope/${sign}`,
      changeFrequency: 'daily',
      priority: 0.8,
      lastModified: new Date(),
    });
  });

  return pages;
};

/**
 * 内容页面生成（哥飞铁律：priority 0.7, monthly）
 * 实际应用中应从数据库或CMS获取
 */
const generateArticlePages = async (): Promise<SitemapEntry[]> => {
  // TODO: 从数据库或CMS获取文章列表
  // 示例文章（实际应从数据库读取）
  const articles = [
    { slug: 'bazi-basics-guide', lastModified: new Date('2026-01-10') },
    { slug: '2026-zodiac-fortune', lastModified: new Date('2026-01-08') },
    { slug: 'fengshui-bedroom-tips', lastModified: new Date('2026-01-05') },
    { slug: 'dream-meaning-snake', lastModified: new Date('2026-01-03') },
    { slug: 'naming-principles', lastModified: new Date('2026-01-01') },
  ];

  return articles.map((article) => ({
    url: `${SITE_URL}/articles/${article.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
    lastModified: article.lastModified,
  }));
};

// ==================== 多语言支持 ====================

/**
 * 添加语言参数到URL
 */
function addLangParam(url: string, lang: Language): string {
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}lang=${lang}`;
}

/**
 * 生成多语言Sitemap条目（带hreflang标签）
 */
function generateMultiLangEntry(
  baseUrl: string,
  config: {
    lastModified?: Date;
    changeFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly';
    priority?: number;
  }
): MultiLangSitemapEntry {
  const { lastModified = new Date(), changeFrequency = 'weekly', priority = 0.8 } = config;

  return {
    url: baseUrl, // 默认繁体中文（zh-TW）
    lastModified,
    changeFrequency,
    priority,
    alternates: {
      languages: {
        zh: baseUrl, // 默认
        'zh-TW': baseUrl,
        'zh-CN': addLangParam(baseUrl, 'zh-CN'),
        'en': addLangParam(baseUrl, 'en'),
      },
    },
  };
}

/**
 * 生成完整的多语言Sitemap（Next.js标准格式）
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // 收集所有页面
  const allPages: SitemapEntry[] = [
    ...homePages,
    ...toolPages,
    ...categoryPages,
    ...generateZodiacPages(),
    ...generateHoroscopePages(),
    ...generateDailyPages(),
    ...(await generateArticlePages()),
  ];

  // 转换为Next.js Sitemap格式（带多语言支持）
  const sitemapEntries: MetadataRoute.Sitemap = allPages.map((page) => {
    const { url, lastModified, changeFrequency, priority } = page;

    return {
      url: url,
      lastModified: lastModified || new Date(),
      changeFrequency: changeFrequency || 'weekly',
      priority: priority || 0.8,
      alternates: {
        languages: {
          zh: url, // 默认繁体中文
          'zh-TW': url,
          'zh-CN': addLangParam(url, 'zh-CN'),
          'en': addLangParam(url, 'en'),
        },
      },
    } as MetadataRoute.Sitemap[number];
  });

  return sitemapEntries;
}

// ==================== 分语言Sitemap生成（可选）====================

/**
 * 生成繁体中文Sitemap（sitemap-zh-tw.xml）
 * 使用路由：app/sitemap-zh-tw.xml/route.ts
 */
export function sitemapZhTW(): MetadataRoute.Sitemap {
  const allPages: SitemapEntry[] = [
    ...homePages,
    ...toolPages,
    ...categoryPages,
    ...generateZodiacPages(),
    ...generateHoroscopePages(),
    ...generateDailyPages(),
  ];

  return allPages.map((page) => ({
    ...page,
    url: page.url,
  }));
}

/**
 * 生成简体中文Sitemap（sitemap-zh-cn.xml）
 * 使用路由：app/sitemap-zh-cn.xml/route.ts
 */
export function sitemapZhCN(): MetadataRoute.Sitemap {
  const allPages: SitemapEntry[] = [
    ...homePages,
    ...toolPages,
    ...categoryPages,
    ...generateZodiacPages(),
    ...generateHoroscopePages(),
    ...generateDailyPages(),
  ];

  return allPages.map((page) => ({
    ...page,
    url: addLangParam(page.url, 'zh-CN'),
  }));
}

/**
 * 生成英文Sitemap（sitemap-en.xml）
 * 使用路由：app/sitemap-en.xml/route.ts
 */
export function sitemapEn(): MetadataRoute.Sitemap {
  const allPages: SitemapEntry[] = [
    ...homePages,
    ...toolPages,
    ...categoryPages,
    ...generateZodiacPages(),
    ...generateHoroscopePages(),
    ...generateDailyPages(),
  ];

  return allPages.map((page) => ({
    ...page,
    url: addLangParam(page.url, 'en'),
  }));
}

// ==================== Google Search Console自动提交说明 ====================

/**
 * Google Search Console API自动提交Sitemap
 *
 * 步骤：
 * 1. 在Google Cloud Console创建项目，启用Search Console API
 * 2. 创建服务账号，下载JSON密钥文件
 * 3. 在Search Console中添加网站属性并授权服务账号
 * 4. 使用以下代码提交Sitemap
 *
 * 示例代码（需要安装googleapis库）：
 * ```typescript
 * import { google } from 'googleapis';
 *
 * async function submitSitemapToGoogle() {
 *   const jwtClient = new google.auth.JWT(
 *     process.env.GOOGLE_CLIENT_EMAIL,
 *     null,
 *     process.env.GOOGLE_PRIVATE_KEY,
 *     ['https://www.googleapis.com/auth/webmasters']
 *   );
 *
 *   const searchconsole = google.webmasters({ version: 'v3', auth: jwtClient });
 *
 *   // 提交Sitemap
 *   await searchconsole.sitemaps.submit({
 *     siteUrl: 'https://minglixuexi.com/',
 *     feedpath: '/sitemap.xml',
 *   });
 *
 *   // 提交多语言Sitemap
 *   await searchconsole.sitemaps.submit({
 *     siteUrl: 'https://minglixuexi.com/',
 *     feedpath: '/sitemap-zh-tw.xml',
 *   });
 *
 *   await searchconsole.sitemaps.submit({
 *     siteUrl: 'https://minglixuexi.com/',
 *     feedpath: '/sitemap-zh-cn.xml',
 *   });
 *
 *   await searchconsole.sitemaps.submit({
 *     siteUrl: 'https://minglixuexi.com/',
 *     feedpath: '/sitemap-en.xml',
 *   });
 * }
 *
 * // 在构建后或每日定时执行
 * submitSitemapToGoogle();
 * ```
 *
 * 或者使用HTTP请求（更简单）：
 * ```bash
 * # Ping Google（提交Sitemap）
 * curl "http://www.google.com/ping?sitemap=https://minglixuexi.com/sitemap.xml"
 * curl "http://www.google.com/ping?sitemap=https://minglixuexi.com/sitemap-zh-tw.xml"
 * curl "http://www.google.com/ping?sitemap=https://minglixuexi.com/sitemap-zh-cn.xml"
 * curl "http://www.google.com/ping?sitemap=https://minglixuexi.com/sitemap-en.xml"
 * ```
 *
 * 建议在Next.js的revalidate钩子或CI/CD流程中执行提交
 */

// ==================== Sitemap优化建议（哥飞式）====================

/**
 * 哥飞式Sitemap优化建议：
 *
 * 1. **URL数量控制**：
 *    - 单个Sitemap文件最多50,000个URL
 *    - 如果超过，拆分为多个Sitemap文件（sitemap-1.xml, sitemap-2.xml...）
 *    - 使用Sitemap Index文件汇总所有子Sitemap
 *
 * 2. **优先级设置**：
 *    - 首页：1.0
 *    - 重要工具页：0.9
 *    - 分类页：0.8
 *    - 内容页：0.7
 *    - 标签/归档页：0.5
 *
 * 3. **更新频率**：
 *    - 每日更新内容：daily
 *    - 工具页：weekly
 *    - 文章页：monthly
 *    - 静态页：yearly
 *
 * 4. **图片Sitemap**：
 *    - 为重要图片创建单独的image-sitemap.xml
 *    - 包含图片标题、描述、地理位置等信息
 *
 * 5. **视频Sitemap**：
 *    - 为视频内容创建video-sitemap.xml
 *    - 包含视频时长、缩略图、播放页URL等
 *
 * 6. **新闻Sitemap**（如有新闻内容）：
 *    - 创建news-sitemap.xml
 *    - 仅包含最近48小时内的新闻
 *
 * 7. **移动端Sitemap**（已废弃，Google现已自动识别移动友好页面）
 *
 * 8. **提交频率**：
 *    - 新站：每周提交一次
 *    - 成熟站：每月提交一次
 *    - 大量更新时：每日提交
 */

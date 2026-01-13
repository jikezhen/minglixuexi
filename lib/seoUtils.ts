/**
 * 哥飞式SEO工具函数库
 * 遵循哥飞SEO铁律：Title 55-60字符、Description 140-155字符、关键词前置
 */

export type Language = 'zh-TW' | 'zh-CN' | 'en';

export interface SeoConfig {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonicalUrl?: string;
  lang: Language;
}

/**
 * 生成符合哥飞标准的Title（55-60字符，前6字含关键词）
 * @param keyword 主关键词
 * @param suffix 后缀词（可选）
 * @param lang 语言
 * @returns 优化后的Title
 */
export function generateTitle(
  keyword: string,
  suffix: string = '',
  lang: Language = 'zh-TW'
): string {
  const siteName = 'minglixuexi.com';
  let title = '';

  switch (lang) {
    case 'zh-TW':
      // 繁体：主关键词 + 结果/痛点 + 2026 + 网站名
      title = suffix
        ? `${keyword} - ${suffix} | ${siteName}`
        : `${keyword} | ${siteName}`;
      break;
    case 'zh-CN':
      // 简体
      title = suffix
        ? `${keyword} - ${suffix} | ${siteName}`
        : `${keyword} | ${siteName}`;
      break;
    case 'en':
      // 英文
      title = suffix
        ? `${keyword} - ${suffix} | ${siteName}`
        : `${keyword} | ${siteName}`;
      break;
  }

  // 确保前6个字符出现主关键词
  if (!title.substring(0, 6).includes(keyword.substring(0, 2))) {
    title = `${keyword}${title}`;
  }

  // 限制长度（55-60字符最佳）
  const maxLength = 60;
  if (title.length > maxLength) {
    // 保留关键词和网站名，截断中间部分
    const parts = title.split(' - ');
    if (parts.length >= 3) {
      title = `${parts[0]} - ${parts[1]} | ${siteName}`;
    }
    if (title.length > maxLength) {
      title = title.substring(0, maxLength - 3) + '...';
    }
  }

  return title;
}

/**
 * 生成符合哥飞标准的Description（140-155字符，2次关键词+CTA）
 * @param keyword 主关键词
 * @param cta 行动号召（可选）
 * @param lang 语言
 * @returns 优化后的Description
 */
export function generateDescription(
  keyword: string,
  cta: string = '',
  lang: Language = 'zh-TW'
): string {
  let desc = '';

  switch (lang) {
    case 'zh-TW':
      desc = `提供專業${keyword}服務，手把手教你如何${keyword}。已幫助1267位用戶獲得準確預測，立即免費試用→`;
      if (cta) {
        desc = desc.replace('立即免費試用→', cta);
      }
      break;
    case 'zh-CN':
      desc = `提供专业${keyword}服务，手把手教你如何${keyword}。已帮助1267位用户获得准确预测，立即免费试用→`;
      if (cta) {
        desc = desc.replace('立即免费试用→', cta);
      }
      break;
    case 'en':
      desc = `Professional ${keyword} services. Step-by-step guide to ${keyword}. Helped 1267 users get accurate predictions. Try it free now→`;
      if (cta) {
        desc = desc.replace('Try it free now→', cta);
      }
      break;
  }

  // 确保包含2次关键词
  const keywordCount = (desc.match(new RegExp(keyword, 'gi')) || []).length;
  if (keywordCount < 2) {
    desc = `${keyword}${desc}`;
  }

  // 限制长度（140-155字符最佳）
  const maxLength = 155;
  const minLength = 140;
  if (desc.length > maxLength) {
    desc = desc.substring(0, maxLength - 3) + '...';
  } else if (desc.length < minLength) {
    // 补充内容至最小长度
    const padding = lang.startsWith('zh')
      ? '，專業可靠，立即體驗！'
      : ', professional and reliable. Experience now!';
    desc = desc + padding;
  }

  return desc;
}

/**
 * 生成关键词列表（主关键词+LSI相关词）
 * @param baseKeywords 基础关键词
 * @param lang 语言
 * @returns 逗号分隔的关键词字符串
 */
export function generateKeywords(
  baseKeywords: string[],
  lang: Language = 'zh-TW'
): string {
  const lsiKeywords: Record<Language, string[]> = {
    'zh-TW': [
      '八字算命', '星座運勢', '生肖配對', '風水布局', '周公解夢',
      '起名大全', '黃歷擇吉', '太歲查詢', '免費算命', 'AI算命',
      '紫微斗數', '塔羅牌', '面相學', '手相學', '姓名學',
      '開運方法', '桃花運勢', '財運分析', '事業運', '健康運'
    ],
    'zh-CN': [
      '八字算命', '星座运势', '生肖配对', '风水布局', '周公解梦',
      '起名大全', '黄历择吉', '太岁查询', '免费算命', 'AI算命',
      '紫微斗数', '塔罗牌', '面相学', '手相学', '姓名学',
      '开运方法', '桃花运势', '财运分析', '事业运', '健康运'
    ],
    'en': [
      'bazi fortune telling', 'zodiac horoscope', 'zodiac compatibility',
      'feng shui', 'dream interpretation', 'baby naming', 'chinese calendar',
      'tai sui', 'free fortune telling', 'AI fortune telling', 'zi wei dou shu',
      'tarot reading', 'face reading', 'palm reading', 'numerology',
      'luck enhancement', 'love fortune', 'wealth fortune', 'career fortune'
    ]
  };

  // 合并主关键词和LSI关键词
  const allKeywords = [...new Set([...baseKeywords, ...lsiKeywords[lang]])];
  return allKeywords.join(', ');
}

/**
 * 验证URL是否符合哥飞标准（全小写+中划线，含关键词，最多4层）
 * @param url 要验证的URL
 * @param keyword 主关键词
 * @returns 是否符合标准
 */
export function validateUrl(url: string, keyword?: string): boolean {
  // 检查是否全小写
  const hasUpperCase = /[A-Z]/.test(url);
  if (hasUpperCase) {
    return false;
  }

  // 检查是否使用中划线（非下划线或空格）
  const hasInvalidSeparator = /[_\s]/.test(url);
  if (hasInvalidSeparator) {
    return false;
  }

  // 检查URL层级（最多4层）
  const pathParts = url.split('/').filter(Boolean);
  if (pathParts.length > 4) {
    return false;
  }

  // 检查是否包含关键词（如果提供）
  if (keyword) {
    const normalizedKeyword = keyword.toLowerCase().replace(/\s+/g, '-');
    const hasKeyword = url.includes(normalizedKeyword);
    if (!hasKeyword) {
      return false;
    }
  }

  return true;
}

/**
 * 生成规范URL（Canonical URL）
 * @param baseUrl 基础URL
 * @param path 路径
 * @param lang 语言
 * @returns 完整的规范URL
 */
export function generateCanonicalUrl(
  baseUrl: string,
  path: string,
  lang: Language
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  let canonical = `${baseUrl}${normalizedPath}`;

  // 添加语言参数
  const separator = canonical.includes('?') ? '&' : '?';
  canonical = `${canonical}${separator}lang=${lang}`;

  return canonical;
}

/**
 * 生成面包屑数据
 * @param items 面包屑项数组
 * @param lang 语言
 * @returns BreadcrumbList结构化数据
 */
export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function generateBreadcrumbSchema(
  items: BreadcrumbItem[],
  lang: Language
): any {
  const itemListElement = items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement
  };
}

/**
 * 生成Article结构化数据
 * @param title 文章标题
 * @param publishDate 发布日期
 * @param modifiedDate 修改日期
 * @param author 作者
 * @param description 描述
 * @param url 文章URL
 * @param imageUrl 图片URL
 * @returns Article结构化数据
 */
export function generateArticleSchema({
  title,
  publishDate,
  modifiedDate,
  author,
  description,
  url,
  imageUrl
}: {
  title: string;
  publishDate: string;
  modifiedDate?: string;
  author: string;
  description: string;
  url: string;
  imageUrl?: string;
}): any {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    image: imageUrl || [],
    datePublished: publishDate,
    dateModified: modifiedDate || publishDate,
    author: {
      '@type': 'Person',
      name: author
    },
    publisher: {
      '@type': 'Organization',
      name: '命理學習',
      logo: {
        '@type': 'ImageObject',
        url: 'https://minglixuexi.com/logo.png'
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url
    }
  };
}

/**
 * 生成FAQPage结构化数据
 * @param faqs FAQ数组
 * @returns FAQPage结构化数据
 */
export interface FAQItem {
  question: string;
  answer: string;
}

export function generateFAQSchema(faqs: FAQItem[]): any {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

/**
 * 生成HowTo结构化数据
 * @param name 步骤名称
 * @param description 描述
 * @param steps 步骤数组
 * @param imageUrl 图片URL
 * @returns HowTo结构化数据
 */
export interface HowToStep {
  name: string;
  text: string;
  image?: string;
}

export function generateHowToSchema({
  name,
  description,
  steps,
  imageUrl
}: {
  name: string;
  description: string;
  steps: HowToStep[];
  imageUrl?: string;
}): any {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    image: imageUrl,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
      image: step.image
    }))
  };
}

/**
 * 生成WebSite结构化数据
 * @param baseUrl 基础URL
 * @param lang 语言
 * @returns WebSite结构化数据
 */
export function generateWebSiteSchema(baseUrl: string, lang: Language): any {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: baseUrl,
    name: '命理學習',
    description: `專業${lang === 'en' ? 'fortune telling' : '算命'}平台，提供八字算命、星座運勢、風水布局、AI解夢起名服務`,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/search?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };
}

/**
 * 生成Organization结构化数据
 * @param baseUrl 基础URL
 * @returns Organization结构化数据
 */
export function generateOrganizationSchema(baseUrl: string): any {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: '命理學習',
    url: baseUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}/logo.png`,
      width: 200,
      height: 200
    },
    description: '專業命理學習平台，提供八字算命、星座運勢、風水布局、AI解夢起名服務',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'contact@minglixuexi.com'
    },
    sameAs: [
      'https://www.facebook.com/minglixuexi',
      'https://www.instagram.com/minglixuexi',
      'https://www.youtube.com/@minglixuexi'
    ]
  };
}

/**
 * 首页SEO配置（哥飞式优化）
 */
export const HOME_SEO_CONFIG: Record<Language, SeoConfig> = {
  'zh-TW': {
    title: '命理學習 - 專業八字算命、星座運勢、風水布局、AI解夢起名 | minglixuexi.com',
    description: '提供免費AI八字排盤、每日星座生肖運勢、周公解夢、寶寶起名建議、黃歷擇吉、風水知識，是台灣香港最受歡迎的命理學習平台。立即算命，解鎖未來運勢！',
    keywords: [
      '八字算命', '星座運勢', '生肖配對', '風水布局', '周公解夢',
      '起名大全', '黃歷擇吉', '太歲查詢', '免費算命', 'AI算命'
    ],
    lang: 'zh-TW'
  },
  'zh-CN': {
    title: '命理学习 - 专业八字算命、星座运势、风水布局、AI解梦起名 | minglixuexi.com',
    description: '提供免费AI八字排盘、每日星座生肖运势、周公解梦、宝宝起名建议、黄历择吉、风水知识，是台湾香港最受欢迎的命理学习平台。立即算命，解锁未来运势！',
    keywords: [
      '八字算命', '星座运势', '生肖配对', '风水布局', '周公解梦',
      '起名大全', '黄历择吉', '太岁查询', '免费算命', 'AI算命'
    ],
    lang: 'zh-CN'
  },
  'en': {
    title: 'Mingli Learning - Professional Bazi Fortune Telling, Zodiac Horoscope, Feng Shui | minglixuexi.com',
    description: 'Free AI Bazi calculator, daily zodiac horoscope, dream interpretation, baby naming, Chinese calendar, and Feng Shui knowledge. The most popular fortune telling platform in Taiwan and Hong Kong. Start your fortune telling now!',
    keywords: [
      'bazi fortune telling', 'zodiac horoscope', 'feng shui',
      'dream interpretation', 'baby naming', 'chinese calendar',
      'free fortune telling', 'AI fortune telling'
    ],
    lang: 'en'
  }
};

/**
 * 高量关键词列表（哥飞精选）
 */
export const HIGH_VOLUME_KEYWORDS: Record<Language, string[]> = {
  'zh-TW': [
    '八字算命', '星座運勢', '生肖配對', '風水', '解夢', '周公解夢',
    '起名', '黃歷', '太歲', '紫微斗數', '塔羅牌', '面相', '手相',
    '姓名學', '開運', '桃花', '財運', '事業', '健康'
  ],
  'zh-CN': [
    '八字算命', '星座运势', '生肖配对', '风水', '解梦', '周公解梦',
    '起名', '黄历', '太岁', '紫微斗数', '塔罗牌', '面相', '手相',
    '姓名学', '开运', '桃花', '财运', '事业', '健康'
  ],
  'en': [
    'bazi fortune telling', 'zodiac horoscope', 'zodiac compatibility',
    'feng shui', 'dream interpretation', 'zhougong dream interpretation',
    'baby naming', 'chinese calendar', 'tai sui', 'zi wei dou shu',
    'tarot reading', 'face reading', 'palm reading', 'numerology',
    'luck enhancement', 'love fortune', 'wealth fortune', 'career'
  ]
};

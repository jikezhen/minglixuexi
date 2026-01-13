import React from 'react';
import { Metadata } from 'next';
import { Language, SeoMetadata, JsonLdProps } from '@/types';
import {
  generateTitle as utilGenerateTitle,
  generateDescription as utilGenerateDescription,
  generateKeywords,
  generateCanonicalUrl,
  HOME_SEO_CONFIG,
} from '@/lib/seoUtils';

// ==================== 哥飞式SEO核心函数 ====================

/**
 * 哥飞式Title生成（55-60字符，前6字含关键词）
 * 格式：主关键词 + 结果/痛点 + 年份/数字 + 情感词
 */
export function generateTitle(
  keyword: string,
  suffix?: string,
  lang: Language = 'zh-TW'
): string {
  return utilGenerateTitle(keyword, suffix, lang);
}

/**
 * 哥飞式Description生成（140-155字符，2次关键词+CTA）
 * 格式："手把手教你……已帮助1267位用户月赚xxxx，立即阅读→"
 */
export function generateDescription(
  keyword: string,
  cta?: string,
  lang: Language = 'zh-TW'
): string {
  return utilGenerateDescription(keyword, cta, lang);
}

/**
 * 生成关键词列表（主关键词+LSI相关词）
 */
export function generateKeywordList(
  baseKeywords: string[],
  lang: Language = 'zh-TW'
): string {
  return generateKeywords(baseKeywords, lang);
}

// ==================== 元数据生成 ====================

/**
 * 哥飞SEO优化：生成符合最佳实践的元数据
 */
export function generateSeoMetadata(
  seo: SeoMetadata,
  lang: Language = 'zh-TW'
): Metadata {
  const {
    title,
    description,
    keywords,
    ogImage,
    ogType = 'website',
    canonical,
    noindex = false,
    nofollow = false,
    alternateLanguages,
  } = seo;

  // 默认OG图（1200x630px）
  const defaultOgImage = 'https://minglixuexi.com/og-template.png';
  const finalOgImage = ogImage || defaultOgImage;

  // 确保Title符合哥飞标准（55-60字符，关键词前置）
  const optimizedTitle = optimizeTitle(title);

  // 确保Description符合哥飞标准（140-155字符，2次关键词+CTA）
  const optimizedDescription = optimizeDescription(description, keywords?.[0]);

  // 生成元数据
  const metadata: Metadata = {
    title: optimizedTitle,
    description: optimizedDescription,
    keywords: keywords?.join(', '),
    // 机器人指令（哥飞推荐）
    robots: {
      index: !noindex,
      follow: !nofollow,
      googleBot: {
        index: !noindex,
        follow: !nofollow,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    // 规范链接（哥飞铁律：每页必须有）
    ...(canonical && {
      alternates: {
        canonical,
        languages: alternateLanguages,
      },
    }),
    // Open Graph（哥飞铁律：完整OG标签）
    openGraph: {
      type: ogType,
      locale: lang,
      alternateLocale: lang === 'zh-TW' ? 'zh-CN' : 'zh-TW',
      title: optimizedTitle,
      description: optimizedDescription,
      siteName: '命理學習',
      images: [
        {
          url: finalOgImage,
          width: 1200,
          height: 630,
          alt: optimizedTitle,
        },
      ],
    },
    // Twitter Card（哥飞推荐）
    twitter: {
      card: 'summary_large_image',
      title: optimizedTitle,
      description: optimizedDescription,
      images: [finalOgImage],
      creator: '@minglixuexi',
      site: '@minglixuexi',
    },
    // 图标
    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon-16x16.png',
      apple: '/apple-touch-icon.png',
    },
    // 应用元数据
    applicationName: '命理學習',
    category: '命理 風水 八字 星座',
    // 其他
    metadataBase: new URL('https://minglixuexi.com'),
    // 验证（可选，用于Google Search Console等）
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    },
  };

  return metadata;
}

/**
 * 哥飞SEO：优化Title（55-60字符，关键词前置）
 */
export function optimizeTitle(title: string, keyword?: string): string {
  // 移除多余空格
  let cleaned = title.trim().replace(/\s+/g, ' ');

  // 确保关键词在前6个字中出现
  if (keyword && !cleaned.substring(0, 6).includes(keyword)) {
    cleaned = `${keyword} - ${cleaned}`;
  }

  // 限制长度为55-60字符
  const maxLength = 60;
  const minLength = 55;
  if (cleaned.length > maxLength) {
    // 保留关键词，截断尾部
    const parts = cleaned.split(' | ');
    if (parts.length > 1) {
      const mainTitle = parts[0];
      const siteName = parts[parts.length - 1];
      if (mainTitle.length > maxLength - siteName.length - 3) {
        cleaned = `${mainTitle.substring(0, maxLength - siteName.length - 6)}... | ${siteName}`;
      }
    }
    if (cleaned.length > maxLength) {
      cleaned = cleaned.substring(0, maxLength - 3) + '...';
    }
  }

  return cleaned;
}

/**
 * 哥飞SEO：优化Meta Description（140-155字符，含2次关键词+1个CTA）
 */
export function optimizeDescription(
  description: string,
  keyword?: string,
  cta?: string
): string {
  let cleaned = description.trim().replace(/\s+/g, ' ');

  // 确保关键词出现2次
  if (keyword) {
    const keywordCount = (cleaned.match(new RegExp(keyword, 'gi')) || []).length;
    if (keywordCount < 2) {
      // 在开头添加关键词
      cleaned = `${keyword}，${cleaned}`;
      if (keywordCount < 1) {
        // 在结尾再添加一次
        cleaned += `，了解更多${keyword}資訊`;
      }
    }
  }

  // 确保有CTA（行动号召）
  const defaultCta = cta || '立即試用';
  const hasCta = /立即|馬上|現在|試用|閱讀|查看/.test(cleaned);
  if (!hasCta) {
    cleaned += ` ${defaultCta}→`;
  }

  // 限制长度为140-155字符
  const maxLength = 155;
  const minLength = 140;
  if (cleaned.length > maxLength) {
    cleaned = cleaned.substring(0, maxLength - 3) + '...';
  } else if (cleaned.length < minLength) {
    // 补充内容至最小长度
    cleaned += '，專業可靠，免費體驗！';
  }

  return cleaned;
}

/**
 * 生成规范URL
 */
export function generateCanonicalUrlWithPath(
  path: string,
  lang: Language = 'zh-TW'
): string {
  return generateCanonicalUrl('https://minglixuexi.com', path, lang);
}

// ==================== 结构化数据（JSON-LD）生成 ====================

/**
 * 生成基础结构化数据（JSON-LD）
 */
export function generateJsonLd(props: JsonLdProps) {
  const { type, data, id } = props;

  const baseJsonLd = {
    '@context': 'https://schema.org',
    '@type': type,
    ...(id && { '@id': id }),
    ...data,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(baseJsonLd),
      }}
    />
  );
}

/**
 * 生成WebSite结构化数据（哥飞铁律）
 */
export function generateWebSiteJsonLd(lang: Language = 'zh-TW') {
  const siteName = lang === 'zh-TW' ? '命理學習' : lang === 'zh-CN' ? '命理学习' : 'Mingli Learning';
  const siteDescription = lang === 'zh-TW'
    ? '提供專業八字算命、星座運勢、風水布局、AI解夢起名等命理服務'
    : lang === 'zh-CN'
    ? '提供专业八字算命、星座运势、风水布局、AI解梦起名等命理服务'
    : 'Professional Bazi fortune telling, horoscope, feng shui, AI dream interpretation and naming services';

  return generateJsonLd({
    type: 'WebSite',
    id: 'https://minglixuexi.com/#website',
    data: {
      name: siteName,
      alternateName: ['Mingli Learning', '命理学习', '命理學習'],
      url: 'https://minglixuexi.com',
      description: siteDescription,
      inLanguage: [lang, 'zh-TW', 'zh-CN', 'en'],
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: 'https://minglixuexi.com/search?q={search_term_string}',
        },
        'query-input': {
          '@type': 'PropertyValueSpecification',
          valueRequired: true,
          valueName: 'search_term_string',
        },
      },
      publisher: {
        '@type': 'Organization',
        '@id': 'https://minglixuexi.com/#organization',
      },
    },
  });
}

/**
 * 生成Organization结构化数据（哥飞铁律）
 */
export function generateOrganizationJsonLd(lang: Language = 'zh-TW') {
  const siteName = lang === 'zh-TW' ? '命理學習' : lang === 'zh-CN' ? '命理学习' : 'Mingli Learning';
  const siteDescription = lang === 'zh-TW'
    ? '台灣香港最受歡迎的命理學習平台，提供專業八字算命、星座運勢、風水布局、AI解夢起名等服務'
    : lang === 'zh-CN'
    ? '台湾香港最受欢迎的命理学习平台，提供专业八字算命、星座运势、风水布局、AI解梦起名等服务'
    : 'The most popular fortune telling learning platform in Taiwan and Hong Kong, providing professional Bazi, horoscope, feng shui, AI dream interpretation and naming services';

  return generateJsonLd({
    type: 'Organization',
    id: 'https://minglixuexi.com/#organization',
    data: {
      name: siteName,
      url: 'https://minglixuexi.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://minglixuexi.com/logo.png',
        width: 512,
        height: 512,
      },
      description: siteDescription,
      sameAs: [
        'https://www.facebook.com/minglixuexi',
        'https://www.instagram.com/minglixuexi',
        'https://www.youtube.com/@minglixuexi',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: 'contact@minglixuexi.com',
        availableLanguage: ['zh-TW', 'zh-CN', 'en'],
      },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'TW',
      },
    },
  });
}

/**
 * 生成面包屑结构化数据（哥飞铁律）
 */
export function generateBreadcrumbJsonLd(
  items: Array<{ name: string; item: string }>,
  lang: Language = 'zh-TW'
) {
  const breadcrumbList = items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    ...(item.item && { item: item.item }),
  }));

  return generateJsonLd({
    type: 'BreadcrumbList',
    data: {
      itemListElement: breadcrumbList,
    },
  });
}

/**
 * 生成Article结构化数据（哥飞铁律）
 */
export function generateArticleJsonLd(
  article: {
    title: string;
    description: string;
    publishDate: string;
    modifiedDate?: string;
    authorName: string;
    authorUrl?: string;
    image?: string;
    url: string;
  },
  lang: Language = 'zh-TW'
) {
  return generateJsonLd({
    type: 'Article',
    id: article.url,
    data: {
      headline: article.title,
      description: article.description,
      image: article.image || 'https://minglixuexi.com/og-template.png',
      datePublished: article.publishDate,
      ...(article.modifiedDate && { dateModified: article.modifiedDate }),
      author: {
        '@type': 'Person',
        name: article.authorName,
        ...(article.authorUrl && { url: article.authorUrl }),
      },
      publisher: {
        '@type': 'Organization',
        '@id': 'https://minglixuexi.com/#organization',
        name: lang === 'zh-TW' ? '命理學習' : 'Mingli Learning',
        logo: {
          '@type': 'ImageObject',
          url: 'https://minglixuexi.com/logo.png',
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': article.url,
      },
      inLanguage: lang,
    },
  });
}

/**
 * 生成FAQPage结构化数据（哥飞铁律）
 */
export function generateFAQJsonLd(faqs: Array<{ question: string; answer: string }>) {
  const faqList = faqs.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  }));

  return generateJsonLd({
    type: 'FAQPage',
    data: {
      mainEntity: faqList,
    },
  });
}

/**
 * 生成HowTo结构化数据（哥飞铁律）
 */
export function generateHowToJsonLd(
  howTo: {
    name: string;
    description: string;
    image?: string;
    estimatedCost?: {
      currency: string;
      value: string;
    };
    steps: Array<{
      name: string;
      text: string;
      image?: string;
    }>;
  }
) {
  const steps = howTo.steps.map((step, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: step.name,
    text: step.text,
    ...(step.image && { image: step.image }),
  }));

  return generateJsonLd({
    type: 'HowTo',
    data: {
      name: howTo.name,
      description: howTo.description,
      ...(howTo.image && { image: howTo.image }),
      ...(howTo.estimatedCost && {
        estimatedCost: {
          '@type': 'MonetaryAmount',
          currency: howTo.estimatedCost.currency,
          value: howTo.estimatedCost.value,
        },
      }),
      step: steps,
    },
  });
}

/**
 * 生成VideoObject结构化数据（哥飞推荐）
 */
export function generateVideoJsonLd(
  video: {
    name: string;
    description: string;
    thumbnailUrl: string;
    uploadDate: string;
    duration?: string;
    embedUrl?: string;
    url?: string;
  }
) {
  return generateJsonLd({
    type: 'VideoObject',
    data: {
      name: video.name,
      description: video.description,
      thumbnailUrl: video.thumbnailUrl,
      uploadDate: video.uploadDate,
      ...(video.duration && { duration: video.duration }),
      ...(video.embedUrl && { embedUrl: video.embedUrl }),
      ...(video.url && { contentUrl: video.url }),
    },
  });
}

// ==================== SeoHead 组件 ====================

interface SeoHeadProps {
  seo: SeoMetadata;
  lang?: Language;
  jsonLd?: JsonLdProps[];
  includeWebSiteSchema?: boolean;
  includeOrganizationSchema?: boolean;
}

/**
 * SeoHead 组件（哥飞式SEO完整实现）
 *
 * 使用示例：
 * ```tsx
 * <SeoHead
 *   seo={{
 *     title: "八字算命 - 專業排盤與運勢分析2026 | 命理學習",
 *     description: "提供專業八字算命服務，手把手教你如何八字算命...",
 *     keywords: ["八字算命", "八字排盤", "運勢分析"],
 *     canonical: "https://minglixuexi.com/bazi-calculator",
 *   }}
 *   lang="zh-TW"
 *   jsonLd={[
 *     generateArticleJsonLd({...}),
 *     generateFAQJsonLd([...])
 *   ]}
 *   includeWebSiteSchema={true}
 *   includeOrganizationSchema={true}
 * />
 * ```
 */
export function SeoHead({
  seo,
  lang = 'zh-TW',
  jsonLd = [],
  includeWebSiteSchema = false,
  includeOrganizationSchema = false,
}: SeoHeadProps) {
  return (
    <>
      {/* 基础结构化数据（按需添加） */}
      {includeWebSiteSchema && generateWebSiteJsonLd(lang)}
      {includeOrganizationSchema && generateOrganizationJsonLd(lang)}

      {/* 自定义结构化数据 */}
      {jsonLd.map((props, index) => (
        <React.Fragment key={index}>{generateJsonLd(props)}</React.Fragment>
      ))}
    </>
  );
}

// ==================== 首页SEO配置导出 ====================

export { HOME_SEO_CONFIG };

// ==================== SEO检查清单工具 ====================

/**
 * 哥飞SEO检查清单
 * 用于验证页面是否符合哥飞SEO标准
 */
export interface SeoChecklistResult {
  passed: boolean;
  checks: {
    titleLength: boolean;
    titleKeyword: boolean;
    descriptionLength: boolean;
    descriptionKeywordCount: boolean;
    descriptionCta: boolean;
    urlStructure: boolean;
    h1Match: boolean;
    keywordDensity: boolean;
    internalLinks: boolean;
    structuredData: boolean;
    ogImage: boolean;
    canonical: boolean;
  };
  warnings: string[];
}

/**
 * 检查页面是否符合哥飞SEO标准
 */
export function checkSeoStandards(params: {
  title: string;
  description: string;
  url: string;
  h1?: string;
  content?: string;
  internalLinkCount?: number;
  hasStructuredData?: boolean;
  hasOgImage?: boolean;
  hasCanonical?: boolean;
  keyword?: string;
}): SeoChecklistResult {
  const {
    title,
    description,
    url,
    h1,
    content,
    internalLinkCount = 0,
    hasStructuredData = false,
    hasOgImage = false,
    hasCanonical = false,
    keyword,
  } = params;

  const checks: SeoChecklistResult['checks'] = {
    titleLength: title.length >= 55 && title.length <= 60,
    titleKeyword: keyword ? title.substring(0, 6).includes(keyword) : true,
    descriptionLength: description.length >= 140 && description.length <= 155,
    descriptionKeywordCount: keyword
      ? (description.match(new RegExp(keyword, 'gi')) || []).length >= 2
      : true,
    descriptionCta: /立即|馬上|現在|試用|閱讀|查看/.test(description),
    urlStructure: /^[a-z0-9-]+$/.test(url.replace(/https?:\/\//, '')),
    h1Match: h1 ? h1 === title || h1.includes(title.split(' - ')[0]) : true,
    keywordDensity: keyword && content
      ? calculateKeywordDensity(content, keyword) >= 3 &&
        calculateKeywordDensity(content, keyword) <= 5
      : true,
    internalLinks: internalLinkCount >= 8,
    structuredData: hasStructuredData,
    ogImage: hasOgImage,
    canonical: hasCanonical,
  };

  const warnings: string[] = [];

  if (!checks.titleLength) {
    warnings.push(`Title长度应为55-60字符，当前${title.length}字符`);
  }
  if (!checks.titleKeyword && keyword) {
    warnings.push(`Title前6个字必须包含主关键词"${keyword}"`);
  }
  if (!checks.descriptionLength) {
    warnings.push(`Description长度应为140-155字符，当前${description.length}字符`);
  }
  if (!checks.descriptionKeywordCount && keyword) {
    warnings.push(`Description必须包含2次关键词"${keyword}"`);
  }
  if (!checks.descriptionCta) {
    warnings.push('Description必须包含行动号召（CTA）');
  }
  if (!checks.urlStructure) {
    warnings.push('URL必须全小写，使用中划线，不含空格或下划线');
  }
  if (!checks.h1Match) {
    warnings.push('H1应与Title一致或极度接近');
  }
  if (!checks.keywordDensity && keyword && content) {
    warnings.push(`关键词密度应为3-5%，当前${calculateKeywordDensity(content, keyword).toFixed(1)}%`);
  }
  if (!checks.internalLinks) {
    warnings.push('页面应包含至少8个内部链接');
  }
  if (!checks.structuredData) {
    warnings.push('页面应包含结构化数据（JSON-LD）');
  }
  if (!checks.ogImage) {
    warnings.push('页面应包含OG图片（1200x630px）');
  }
  if (!checks.canonical) {
    warnings.push('页面应包含Canonical链接');
  }

  const passed = Object.values(checks).every(Boolean);

  return { passed, checks, warnings };
}

/**
 * 计算关键词密度
 */
function calculateKeywordDensity(content: string, keyword: string): number {
  const contentLength = content.length;
  const keywordCount = (content.match(new RegExp(keyword, 'gi')) || []).length;
  const keywordLength = keyword.length;

  return (keywordCount * keywordLength) / contentLength;
}

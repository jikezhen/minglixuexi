import React from 'react';
import Link from 'next/link';
import { Language } from '@/types';
import { generateBreadcrumbJsonLd } from './SeoHead';

/**
 * 面包屑项
 */
export interface BreadcrumbItem {
  /** 显示文本（必须含关键词） */
  name: string;
  /** 链接地址（规范链接） */
  href: string;
}

/**
 * 哥飞式面包屑组件
 *
 * 特性：
 * - 自动生成面包屑导航 + 对应的BreadcrumbList JSON-LD
 * - 支持繁简英三版本文案
 * - 移动端友好，支持点击跳转
 * - 使用Tailwind样式
 *
 * @example
 * ```tsx
 * <Breadcrumb
 *   items={[
 *     { name: '首頁', href: '/' },
 *     { name: '八字算命', href: '/bazi' },
 *     { name: '八字排盤', href: '/bazi/calculator' }
 *   ]}
 *   lang="zh-TW"
 * />
 * ```
 */
interface BreadcrumbProps {
  /** 面包屑项数组 */
  items: BreadcrumbItem[];
  /** 语言 */
  lang?: Language;
  /** 自定义样式类名 */
  className?: string;
  /** 是否显示结构化数据（默认true） */
  includeSchema?: boolean;
}

/**
 * 哥飞式面包屑组件实现
 */
export function Breadcrumb({
  items,
  lang = 'zh-TW',
  className = '',
  includeSchema = true,
}: BreadcrumbProps) {
  // 生成结构化数据
  const schemaItems = items.map(item => ({
    name: item.name,
    item: `https://minglixuexi.com${item.href}`,
  }));

  // 面包屑导航
  const breadcrumbNav = (
    <nav
      className={`flex items-center space-x-2 text-sm ${className}`}
      aria-label="Breadcrumb"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const separator = lang === 'en' ? '>' : '＞';

        return (
          <React.Fragment key={index}>
            {index > 0 && (
              <span className="text-gray-400" aria-hidden="true">
                {separator}
              </span>
            )}

            {isLast ? (
              // 最后一项：当前页面，不可点击
              <span className="text-gray-700 font-medium truncate max-w-[200px] sm:max-w-xs">
                {item.name}
              </span>
            ) : (
              // 非最后一项：可点击
              <Link
                href={item.href}
                className="text-blue-600 hover:text-blue-800 hover:underline transition-colors truncate max-w-[150px] sm:max-w-xs"
              >
                {item.name}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );

  return (
    <>
      {includeSchema && generateBreadcrumbJsonLd(schemaItems, lang)}
      {breadcrumbNav}
    </>
  );
}

/**
 * 预定义的面包屑配置（哥飞推荐）
 */
export const BREADCRUMB_PRESETS: Record<
  Language,
  {
    home: string;
    separator: string;
  }
> = {
  'zh-TW': {
    home: '首頁',
    separator: '＞',
  },
  'zh-CN': {
    home: '首页',
    separator: '＞',
  },
  'en': {
    home: 'Home',
    separator: '>',
  },
};

/**
 * 快速生成首页面包屑
 */
export function generateHomeBreadcrumb(lang: Language = 'zh-TW'): BreadcrumbItem[] {
  const homeText = BREADCRUMB_PRESETS[lang].home;

  return [{ name: homeText, href: '/' }];
}

/**
 * 快速生成工具页面包屑（哥飞推荐结构）
 *
 * @param category 工具分类（如"八字算命"、"星座運勢"）
 * @param tool 工具名称（如"八字排盤"、"星座查詢"）
 * @param lang 语言
 * @returns 面包屑数组
 */
export function generateToolBreadcrumb(
  category: string,
  tool: string,
  lang: Language = 'zh-TW'
): BreadcrumbItem[] {
  const homeText = BREADCRUMB_PRESETS[lang].home;

  // 生成分类URL（转换为kebab-case）
  const categorySlug = category
    .toLowerCase()
    .replace(/[\s\u4e00-\u9fa5]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  // 生成工具URL
  const toolSlug = tool
    .toLowerCase()
    .replace(/[\s\u4e00-\u9fa5]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  return [
    { name: homeText, href: '/' },
    { name: category, href: `/${categorySlug}` },
    { name: tool, href: `/${categorySlug}/${toolSlug}` },
  ];
}

/**
 * 快速生成文章面包屑（哥飞推荐结构）
 *
 * @param category 文章分类
 * @param articleTitle 文章标题
 * @param lang 语言
 * @returns 面包屑数组
 */
export function generateArticleBreadcrumb(
  category: string,
  articleTitle: string,
  lang: Language = 'zh-TW'
): BreadcrumbItem[] {
  const homeText = BREADCRUMB_PRESETS[lang].home;

  // 生成分类URL
  const categorySlug = category
    .toLowerCase()
    .replace(/[\s\u4e00-\u9fa5]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  // 生成文章URL（简化版，实际可能包含ID）
  const articleSlug = articleTitle
    .toLowerCase()
    .replace(/[\s\u4e00-\u9fa5]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .substring(0, 50);

  return [
    { name: homeText, href: '/' },
    { name: category, href: `/articles/${categorySlug}` },
    { name: articleTitle, href: `/articles/${categorySlug}/${articleSlug}` },
  ];
}

/**
 * 面包屑容器（哥飞式布局）
 * 包含样式优化，移动端友好
 */
interface BreadcrumbWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function BreadcrumbWrapper({
  children,
  className = '',
}: BreadcrumbWrapperProps) {
  return (
    <div className={`w-full py-3 px-4 bg-gray-50 border-b border-gray-200 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  );
}

/**
 * 面包屑容器（文章页专用，带背景图）
 */
interface ArticleBreadcrumbWrapperProps {
  children: React.ReactNode;
  backgroundImage?: string;
  title?: string;
  className?: string;
}

export function ArticleBreadcrumbWrapper({
  children,
  backgroundImage,
  title,
  className = '',
}: ArticleBreadcrumbWrapperProps) {
  return (
    <div
      className={`relative py-8 px-4 bg-gradient-to-r from-purple-900 to-indigo-900 text-white ${className}`}
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      {/* 背景遮罩 */}
      {backgroundImage && (
        <div className="absolute inset-0 bg-black bg-opacity-50" />
      )}

      {/* 内容 */}
      <div className="relative max-w-7xl mx-auto">
        {/* 面包屑 */}
        <div className="mb-4">
          {children}
        </div>

        {/* 标题 */}
        {title && (
          <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
        )}
      </div>
    </div>
  );
}

/**
 * 面包屑容器（工具页专用，简洁版）
 */
interface ToolBreadcrumbWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function ToolBreadcrumbWrapper({
  children,
  className = '',
}: ToolBreadcrumbWrapperProps) {
  return (
    <div className={`w-full py-4 px-4 bg-white border-b border-gray-200 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  );
}

// ==================== 示例用法 ====================

/**
 * 示例1：首页（无面包屑）
 */
export function HomeBreadcrumbExample() {
  return null;
}

/**
 * 示例2：工具页（八字算命 > 八字排盤）
 */
export function ToolPageBreadcrumbExample() {
  return (
    <ToolBreadcrumbWrapper>
      <Breadcrumb
        items={generateToolBreadcrumb('八字算命', '八字排盤', 'zh-TW')}
        lang="zh-TW"
      />
    </ToolBreadcrumbWrapper>
  );
}

/**
 * 示例3：文章页（首頁 > 八字算命 > 如何看懂自己的八字命盤）
 */
export function ArticlePageBreadcrumbExample() {
  return (
    <ArticleBreadcrumbWrapper title="如何看懂自己的八字命盤">
      <Breadcrumb
        items={generateArticleBreadcrumb(
          '八字算命',
          '如何看懂自己的八字命盤',
          'zh-TW'
        )}
        lang="zh-TW"
      />
    </ArticleBreadcrumbWrapper>
  );
}

/**
 * 示例4：英文版面包屑
 */
export function EnglishBreadcrumbExample() {
  return (
    <BreadcrumbWrapper>
      <Breadcrumb
        items={[
          { name: 'Home', href: '/' },
          { name: 'Bazi Fortune Telling', href: '/bazi-fortune-telling' },
          { name: 'Bazi Calculator', href: '/bazi-fortune-telling/bazi-calculator' },
        ]}
        lang="en"
      />
    </BreadcrumbWrapper>
  );
}

/**
 * 面包屑Hook（自动生成当前页面面包屑）
 */
export function useBreadcrumb(
  type: 'home' | 'tool' | 'article' | 'category',
  params: {
    category?: string;
    tool?: string;
    articleTitle?: string;
  },
  lang: Language = 'zh-TW'
): BreadcrumbItem[] {
  switch (type) {
    case 'home':
      return generateHomeBreadcrumb(lang);
    case 'tool':
      return params.category && params.tool
        ? generateToolBreadcrumb(params.category, params.tool, lang)
        : generateHomeBreadcrumb(lang);
    case 'article':
      return params.category && params.articleTitle
        ? generateArticleBreadcrumb(params.category, params.articleTitle, lang)
        : generateHomeBreadcrumb(lang);
    case 'category':
      return params.category
        ? [
            ...generateHomeBreadcrumb(lang),
            { name: params.category, href: `/${params.category.toLowerCase()}` },
          ]
        : generateHomeBreadcrumb(lang);
    default:
      return generateHomeBreadcrumb(lang);
  }
}

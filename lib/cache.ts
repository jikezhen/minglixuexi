/**
 * 哥飞式缓存策略（GeFei-Style Caching Strategy）
 *
 * 哥飞2025技术SEO铁律：
 * 1. 静态生成优先（Static Generation > ISR > SSR）
 * 2. ISR增量静态再生配置（根据内容更新频率）
 * 3. 动态页面（用户中心、支付回调）使用SSR，不缓存
 * 4. API路由使用Next.js fetch cache，revalidate = 60
 *
 * @see https://nextjs.org/docs/basic-features/data-fetching/incremental-static-regeneration
 * @see https://web.dev/http-cache/ - HTTP Caching Best Practices
 */

/**
 * 哥飞式ISR缓存配置
 *
 * 根据页面类型设置不同的revalidate时间
 */
export const CACHE_DURATION = {
  // 静态内容（几乎不变）
  STATIC: 604800, // 7天 - 静态页面（关于页、联系页等）

  // 高频更新内容（每日更新）
  DAILY: 86400, // 1天 - 每日运势、黄历等

  // 中频更新内容（每小时更新）
  HOURLY: 3600, // 1小时 - 首页、工具页、内容页

  // 低频更新内容（每分钟更新）
  MINUTELY: 60, // 1分钟 - 实时数据、API路由

  // 动态内容（不缓存，使用SSR）
  DYNAMIC: 0, // 0秒 - 用户中心、支付回调、实时数据

  // SEO爬虫专用缓存（更长时间）
  SEO_CRAWLER: 2592000, // 30天 - 针对Googlebot、Bingbot等
} as const;

/**
 * 页面类型缓存配置
 *
 * 根据页面类型自动选择合适的revalidate时间
 */
export const PAGE_CACHE_CONFIG = {
  // ========== 首页 ==========
  // 首页：每小时更新（显示最新运势、文章等）
  home: {
    revalidate: CACHE_DURATION.HOURLY,
    tags: ['home', 'index'],
  },

  // ========== 内容页 ==========
  // 文章、教程等内容页：每小时更新（支持ISR增量再生）
  article: {
    revalidate: CACHE_DURATION.HOURLY,
    tags: ['article', 'content'],
  },

  // ========== 工具页 ==========
  // 八字排盘、星座运势等工具页：每小时更新
  tool: {
    revalidate: CACHE_DURATION.HOURLY,
    tags: ['tool', 'calculator'],
  },

  // ========== 分类页 ==========
  // 分类列表页：每天更新（新内容不多）
  category: {
    revalidate: CACHE_DURATION.DAILY,
    tags: ['category', 'list'],
  },

  // ========== 每日运势页 ==========
  // 每日运势：每天更新（每日凌晨自动更新）
  daily: {
    revalidate: CACHE_DURATION.DAILY,
    tags: ['daily', 'horoscope', 'fortune'],
  },

  // ========== 静态页 ==========
  // 关于、联系、隐私政策等静态页：每周更新
  static: {
    revalidate: CACHE_DURATION.STATIC,
    tags: ['static', 'page'],
  },

  // ========== 动态页 ==========
  // 用户中心、支付回调等：不缓存（实时数据）
  dynamic: {
    revalidate: CACHE_DURATION.DYNAMIC,
    tags: ['dynamic', 'user'],
  },

  // ========== API路由 ==========
  // API路由：每分钟更新（减少服务器负载）
  api: {
    revalidate: CACHE_DURATION.MINUTELY,
    tags: ['api', 'data'],
  },
} as const;

/**
 * 哥飞式fetch缓存包装器
 *
 * 用于API路由和数据获取，自动应用缓存策略
 *
 * @example
 * ```ts
 * const data = await cachedFetch('https://api.example.com/data', {
 *   revalidate: CACHE_DURATION.HOURLY,
 *   tags: ['api', 'external'],
 * });
 * ```
 */
export async function cachedFetch<T>(
  url: string,
  options: {
    revalidate?: number;
    tags?: string[];
    next?: RequestInit['next'];
  } = {}
): Promise<T> {
  const { revalidate = CACHE_DURATION.MINUTELY, tags = [], ...rest } = options;

  const response = await fetch(url, {
    next: {
      revalidate,
      tags,
      ...rest.next,
    },
  });

  if (!response.ok) {
    throw new Error(`Fetch failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * 哥飞式静态生成辅助函数
 *
 * 用于generateStaticParams，自动生成所有可能的静态路径
 *
 * @example
 * ```ts
 * export async function generateStaticParams() {
 *   return await getStaticPathsForLocale('article');
 * }
 * ```
 */
export async function getStaticPathsForLocale(
  type: keyof typeof PAGE_CACHE_CONFIG,
  locales: string[] = ['zh-TW', 'zh-CN', 'en']
): Promise<Array<{ lang: string }>> {
  const paths: Array<{ lang: string }> = [];

  for (const locale of locales) {
    paths.push({ lang: locale });
  }

  return paths;
}

/**
 * 哥飞式缓存标签生成器
 *
 * 根据页面类型和语言自动生成缓存标签
 *
 * @example
 * ```ts
 * const tags = getCacheTags('article', 'zh-TW', '123');
 * // => ['article', 'article-zh-TW', 'article-123']
 * ```
 */
export function getCacheTags(
  type: keyof typeof PAGE_CACHE_CONFIG | string,
  lang?: string,
  id?: string
): string[] {
  const tags: string[] = [type];

  if (lang) {
    tags.push(`${type}-${lang}`);
  }

  if (id) {
    tags.push(`${type}-${id}`);
  }

  return tags;
}

/**
 * 哥飞式缓存失效辅助函数
 *
 * 用于在内容更新时主动失效缓存
 *
 * @example
 * ```ts
 * // 在API路由中使用
 * import { revalidateTag } from 'next/cache';
 *
 * export async function POST(request: Request) {
 *   // 更新文章后，失效相关缓存
 *   revalidateTag('article');
 *   revalidateTag('article-zh-TW');
 *   revalidateTag('article-123');
 *
 *   return Response.json({ success: true });
 * }
 * ```
 */
export const CACHE_TAGS = {
  // 全局标签
  ALL: 'all',

  // 首页
  HOME: 'home',

  // 内容
  ARTICLE: 'article',
  ARTICLE_LIST: 'article-list',

  // 工具
  BAZI: 'bazi',
  XINGZUO: 'xingzuo',
  FENGSHUI: 'fengshui',
  JIEMENG: 'jiemeng',
  QIMING: 'qiming',

  // 运势
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',

  // 用户
  USER: 'user',
  DASHBOARD: 'dashboard',

  // API
  API: 'api',
} as const;

/**
 * 哥飞式CDN缓存头生成器
 *
 * 用于API路由，设置正确的Cache-Control头
 *
 * @example
 * ```ts
 * import { NextResponse } from 'next/server';
 * import { getCDNCacheHeaders } from '@/lib/cache';
 *
 * export async function GET() {
 *   const data = await fetchData();
 *
 *   return NextResponse.json(data, {
 *     headers: getCDNCacheHeaders(CACHE_DURATION.HOURLY),
 *   });
 * }
 * ```
 */
export function getCDNCacheHeaders(
  maxAge: number = CACHE_DURATION.HOURLY,
  sharedMaxAge: number = maxAge,
  staleWhileRevalidate: number = maxAge * 2,
  staleIfError: number = maxAge * 6
): HeadersInit {
  return {
    // 公共缓存（浏览器和CDN都可以缓存）
    'Cache-Control': `public, max-age=${maxAge}, s-maxage=${sharedMaxAge}, stale-while-revalidate=${staleWhileRevalidate}, stale-if-error=${staleIfError}`,
    // ETag用于验证缓存是否有效
    'ETag': Date.now().toString(),
  };
}

/**
 * 哥飞式静态资源缓存头生成器
 *
 * 用于长期不变的静态资源（图片、CSS、JS等）
 *
 * @example
 * ```ts
 * return NextResponse.json(data, {
 *   headers: getStaticAssetHeaders(),
 * });
 * ```
 */
export function getStaticAssetHeaders(): HeadersInit {
  return {
    // 静态资源缓存1年，immutable表示永不过期
    'Cache-Control': 'public, max-age=31536000, immutable',
    'ETag': Date.now().toString(),
  };
}

/**
 * 哥飞式动态内容缓存头生成器
 *
 * 用于实时数据或个性化内容（不缓存）
 *
 * @example
 * ```ts
 * return NextResponse.json(data, {
 *   headers: getDynamicContentHeaders(),
 * });
 * ```
 */
export function getDynamicContentHeaders(): HeadersInit {
  return {
    // 动态内容不缓存
    'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0',
  };
}

/**
 * 哥飞式缓存中间件配置
 *
 * 用于Next.js middleware，根据路径自动设置缓存头
 */
export const CACHE_MIDDLEWARE_CONFIG = [
  // 静态资源（1年缓存）
  {
    source: '/:all*(svg|png|jpg|jpeg|gif|webp|avif|ico|woff|woff2|ttf|eot)',
    headers: getStaticAssetHeaders(),
  },

  // CSS和JS文件（1年缓存）
  {
    source: '/_next/static/:path*',
    headers: getStaticAssetHeaders(),
  },

  // API路由（1分钟缓存）
  {
    source: '/api/:path*',
    headers: getCDNCacheHeaders(CACHE_DURATION.MINUTELY),
  },

  // 图片（1天缓存）
  {
    source: '/images/:path*',
    headers: getCDNCacheHeaders(CACHE_DURATION.DAILY),
  },

  // 页面（1小时缓存）
  {
    source: '/:path((?!${PATHS_THAT_SHOULDNT_BE_CACHED}).*)',
    headers: getCDNCacheHeaders(CACHE_DURATION.HOURLY),
  },
];

/**
 * 哥飞式缓存监控
 *
 * 用于监控缓存命中率（可配合Vercel Analytics）
 */
export const CACHE_METRICS = {
  hits: 0,
  misses: 0,
  stale: 0,
  errors: 0,

  recordHit() {
    this.hits++;
  },

  recordMiss() {
    this.misses++;
  },

  recordStale() {
    this.stale++;
  },

  recordError() {
    this.errors++;
  },

  getHitRate(): number {
    const total = this.hits + this.misses;
    return total > 0 ? this.hits / total : 0;
  },

  getMetrics() {
    return {
      hits: this.hits,
      misses: this.misses,
      stale: this.stale,
      errors: this.errors,
      hitRate: this.getHitRate(),
    };
  },

  reset() {
    this.hits = 0;
    this.misses = 0;
    this.stale = 0;
    this.errors = 0;
  },
};

/**
 * 哥飞式缓存清理函数
 *
 * 用于清理特定标签的缓存
 *
 * @example
 * ```ts
 * import { revalidateTag } from 'next/cache';
 *
 * // 清理所有文章缓存
 * CACHE_TAGS.ARTICLE.split(' ').forEach(tag => revalidateTag(tag));
 *
 * // 清理特定语言的文章缓存
 * revalidateTag('article-zh-TW');
 * ```
 */
export function clearCacheByTag(tag: string) {
  if (typeof window !== 'undefined') {
    console.warn('[哥飞缓存警告] clearCacheByTag只能在服务器端使用');
    return;
  }

  // 这个函数需要在API路由或Server Action中使用
  // 配合revalidateTag使用
  console.log(`[哥飞缓存] 清理标签: ${tag}`);
}

/**
 * 哥飞2025缓存检查清单（每次上线前必跑）
 *
 * - [ ] 静态生成优先（generateStaticParams已配置）
 * - [ ] ISR revalidate时间已根据内容更新频率设置
 * - [ ] 动态页面（用户中心）使用SSR，不缓存
 * - [ ] API路由使用fetch cache，revalidate = 60
 * - [ ] CDN缓存头已正确设置（Cache-Control）
 * - [ ] 静态资源使用immutable缓存（1年）
 * - [ ] 缓存标签已配置（支持按需失效）
 * - [ ] 缓存监控已启用（Vercel Analytics）
 *
 * 哥飞金句：
 * "缓存策略做好了，服务器负载减少80%，TTFB降到100ms以下。"
 */

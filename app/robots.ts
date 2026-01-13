import { MetadataRoute } from 'next';

/**
 * 哥飞式动态robots.txt配置
 *
 * 特性：
 * - 允许所有爬虫（User-agent: *）
 * - 禁止爬取：/api/*, /admin/*, /dashboard/*
 * - 指向对应语种的sitemap：
 *   - Sitemap: https://minglixuexi.com/sitemap-zh-tw.xml
 *   - Sitemap: https://minglixuexi.com/sitemap-zh-cn.xml
 *   - Sitemap: https://minglixuexi.com/sitemap-en.xml
 * - 添加Crawl-delay（可选，防止过度爬取）
 *
 * 哥飞robots.txt最佳实践：
 * 1. 不要禁止CSS和JS文件（Google需要渲染页面）
 * 2. 不要禁止图片文件（图片搜索也是流量来源）
 * 3. 合理设置Crawl-delay（新站建议5-10秒）
 * 4. 及时更新sitemap路径
 */

const SITE_URL = 'https://minglixuexi.com';

/**
 * 哥飞式robots.txt生成
 */
export default function robots(): MetadataRoute.Robots {
  return {
    // ==================== 爬虫规则 ====================

    rules: [
      // 默认规则（适用于所有爬虫）
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          // API路由（禁止）
          '/api/',
          '/_next/',
          '/trpc/',

          // 管理后台（禁止）
          '/admin/',
          '/dashboard/',
          '/private/',

          // 临时文件（禁止）
          '/tmp/',
          '/temp/',

          // 测试页面（禁止）
          '/test/',
          '/dev/',
          '/staging/',

          // 敏感文件（禁止）
          '/*.json$',
          '/*.log$',
          '/.env',
          '/.git',

          // 搜索过滤参数（禁止，避免重复内容）
          '/?filter=',
          '/?sort=',
          '/?page=0',
          '/?ref=',
          '/?utm_=',

          // 购物车和结账（禁止）
          '/cart',
          '/checkout',
          '/my-account',
        ],
        // 爬取延迟（哥飞推荐：新站5-10秒，成熟站可设置为1秒或不设置）
        // crawlDelay: 5,
      },

      // Googlebot特殊规则（哥飞推荐）
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/dashboard/',
          '/private/',
        ],
        // Googlebot不需要延迟（哥飞推荐）
        crawlDelay: 0,
      },

      // Googlebot-Image（图片爬虫）
      {
        userAgent: 'Googlebot-Image',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
        ],
      },

      // Googlebot-News（新闻爬虫，如有新闻内容）
      {
        userAgent: 'Googlebot-News',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/dashboard/',
        ],
      },

      // 百度爬虫（哥飞推荐：针对中文站优化）
      {
        userAgent: 'Baiduspider',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/dashboard/',
          '/private/',
        ],
        crawlDelay: 3,
      },

      // 禁止恶意爬虫（哥飞推荐）
      {
        userAgent: [
          'AhrefsBot',
          'MJ12bot',
          'DotBot',
          'SemrushBot',
          'Scrapy',
        ],
        disallow: '/',
      },
    ],

    // ==================== Sitemap路径 ====================

    // 指向所有语种的sitemap（哥飞铁律）
    sitemap: [
      // 主sitemap（包含所有语言）
      `${SITE_URL}/sitemap.xml`,

      // 分语言sitemap（可选，Google推荐）
      `${SITE_URL}/sitemap-zh-tw.xml`,
      `${SITE_URL}/sitemap-zh-cn.xml`,
      `${SITE_URL}/sitemap-en.xml`,
    ],

    // ==================== 其他配置 ====================

    // 主机地址（可选，用于非标准协议）
    host: SITE_URL,

    // 首选域名（可选，告诉搜索引擎带www或不带www）
    // preferHTTPS: true, // Next.js会自动处理
  };
}

// ==================== robots.txt优化建议（哥飞式）====================

/**
 * 哥飞式robots.txt优化建议：
 *
 * 1. **禁止目录清单**：
 *    - 禁止所有API路由（/api/*）
 *    - 禁止管理后台（/admin/*, /dashboard/*）
 *    - 禁止敏感文件（*.json, *.log, .env）
 *
 * 2. **允许必要资源**：
 *    - 允许CSS文件（Google需要渲染页面）
 *    - 允许JS文件（Google需要执行JS）
 *    - 允许图片文件（图片搜索流量）
 *    - 允许字体文件（显示正常）
 *
 * 3. **处理动态参数**：
 *    - 禁止过滤参数（?filter=, ?sort=）
 *    - 禁止追踪参数（?ref=, ?utm_=）
 *    - 禁止分页参数（?page=0）
 *
 * 4. **设置爬取延迟**：
 *    - 新站：5-10秒（避免过载）
 *    - 成熟站：1-3秒
 *    - 高流量站：不设置（让爬虫自由爬取）
 *
 * 5. **禁止恶意爬虫**：
 *    - AhrefsBot（SEO分析工具）
 *    - MJ12bot（英国爬虫）
 *    - DotBot（不明爬虫）
 *    - SemrushBot（SEO分析工具）
 *
 * 6. **Sitemap配置**：
 *    - 必须包含所有重要页面
 *    - 使用完整URL（https://...）
 *    - 分语言提交更佳
 *
 * 7. **定期检查**：
 *    - 使用Google Search Console检查robots.txt状态
 *    - 使用在线工具验证语法：https://developers.google.com/search/docs/crawling-indexing/robots-txt
 *
 * 8. **常见错误**：
 *    - 不要禁止CSS和JS文件
 *    - 不要禁止图片文件
 *    - 不要使用错误的通配符语法
 *    - 不要忘记更新sitemap路径
 */

// ==================== robots.txt测试工具 ====================

/**
 * 哥飞推荐测试工具：
 *
 * 1. **Google Search Console**
 *    - 路径：设置 -> 爬取和索引 -> robots.txt测试工具
 *    - 功能：实时测试robots.txt语法
 *
 * 2. **Bing Webmaster Tools**
 *    - 路径：Configure My Site -> robots.txt Tester
 *    - 功能：测试Bing爬虫访问权限
 *
 * 3. **在线验证工具**：
 *    - https://developers.google.com/search/docs/crawling-indexing/robots-txt
 *    - https://technicalseo.com/tools/robots-txt/
 *    - https://www.seoptimer.com/robots-txt-checker
 *
 * 4. **手动测试**：
 *    - 访问：https://minglixuexi.com/robots.txt
 *    - 检查是否正确显示
 *    - 检查sitemap路径是否正确
 */

// ==================== 针对不同搜索引擎的优化 ====================

/**
 * 百度爬虫特殊配置（哥飞推荐）：
 *
 * 百度爬虫特点：
 * - 爬取频率较高（建议设置Crawl-delay: 3）
 * - 对中文内容友好
 * - 支持sitemap提交（http://ziyuan.baidu.com/
 *
 * 百度站长平台：
 * - 提交sitemap：http://ziyuan.baidu.com/linksubmit/index
 * - 抓取诊断：检查爬虫访问情况
 * - 索引量：查看已收录页面
 */

/**
 * 谷歌爬虫特殊配置（哥飞推荐）：
 *
 * Google爬虫特点：
 * - 智能爬取（不需要设置Crawl-delay）
 * - 支持JS渲染（确保CSS/JS可访问）
 * - 重视结构化数据（JSON-LD）
 * - 移动优先索引（确保移动端友好）
 *
 * Google Search Console：
 * - 提交sitemap：https://search.google.com/search-console
 * - 覆盖范围报告：检查索引状态
 * - 网址检查：测试单个URL
 * - 增强功能：查看结构化数据状态
 */

/**
 * 其他搜索引擎（哥飞建议）：
 *
 * 1. **Bing（必应）**：
 *    - Bing Webmaster Tools: https://www.bing.com/webmasters
 *    - 支持robots.txt和sitemap
 *
 * 2. **Yahoo（雅虎）**：
 *    - 现在使用Bing搜索结果
 *    - 在Bing Webmaster Tools提交即可
 *
 * 3. **DuckDuckGo**：
 *    - 使用Bing搜索结果
 *    - 不需要单独提交
 *
 * 4. **Yandex（俄语搜索）**：
 *    - Yandex Webmaster: https://webmaster.yandex.com/
 *    - 如果有俄语流量，建议提交
 */

// ==================== robots.txt示例（输出格式）====================

/**
 * 最终生成的robots.txt文件格式：
 *
 * ```txt
 * # https://www.robotstxt.org/robotstxt.html
 * # 哥飞式robots.txt配置
 *
 * User-agent: *
 * Allow: /
 * Disallow: /api/
 * Disallow: /_next/
 * Disallow: /trpc/
 * Disallow: /admin/
 * Disallow: /dashboard/
 * Disallow: /private/
 * Disallow: /tmp/
 * Disallow: /temp/
 * Disallow: /test/
 * Disallow: /dev/
 * Disallow: /staging/
 * Disallow: /*.json$
 * Disallow: /*.log$
 * Disallow: /.env
 * Disallow: /.git
 * Disallow: /?filter=
 * Disallow: /?sort=
 * Disallow: /?page=0
 * Disallow: /?ref=
 * Disallow: /?utm_=
 * Disallow: /cart
 * Disallow: /checkout
 * Disallow: /my-account
 *
 * User-agent: Googlebot
 * Allow: /
 * Disallow: /api/
 * Disallow: /admin/
 * Disallow: /dashboard/
 * Disallow: /private/
 * Crawl-delay: 0
 *
 * User-agent: Googlebot-Image
 * Allow: /
 * Disallow: /api/
 * Disallow: /admin/
 *
 * User-agent: Googlebot-News
 * Allow: /
 * Disallow: /api/
 * Disallow: /admin/
 * Disallow: /dashboard/
 *
 * User-agent: Baiduspider
 * Allow: /
 * Disallow: /api/
 * Disallow: /admin/
 * Disallow: /dashboard/
 * Disallow: /private/
 * Crawl-delay: 3
 *
 * User-agent: AhrefsBot
 * Disallow: /
 *
 * User-agent: MJ12bot
 * Disallow: /
 *
 * User-agent: DotBot
 * Disallow: /
 *
 * User-agent: SemrushBot
 * Disallow: /
 *
 * User-agent: Scrapy
 * Disallow: /
 *
 * Sitemap: https://minglixuexi.com/sitemap.xml
 * Sitemap: https://minglixuexi.com/sitemap-zh-tw.xml
 * Sitemap: https://minglixuexi.com/sitemap-zh-cn.xml
 * Sitemap: https://minglixuexi.com/sitemap-en.xml
 *
 * Host: https://minglixuexi.com
 * ```
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { Language } from './types';

// 支持的语言
const supportedLanguages: Language[] = ['zh-TW', 'zh-CN', 'en'];
const defaultLanguage: Language = 'zh-TW';

// 语言检测优先级
// 1. URL参数 ?lang=
// 2. Cookie
// 3. Accept-Language header
// 4. 默认语言

function detectLanguage(request: NextRequest): Language {
  // 1. 检查URL参数
  const urlLang = request.nextUrl.searchParams.get('lang');
  if (urlLang && supportedLanguages.includes(urlLang as Language)) {
    return urlLang as Language;
  }

  // 2. 检查Cookie
  const cookieLang = request.cookies.get('preferred-language')?.value;
  if (cookieLang && supportedLanguages.includes(cookieLang as Language)) {
    return cookieLang as Language;
  }

  // 3. 检查Accept-Language header
  const acceptLanguage = request.headers.get('accept-language');
  if (acceptLanguage) {
    // 解析Accept-Language header
    const languages = acceptLanguage
      .split(',')
      .map((lang) => lang.split(';')[0].trim());

    // 查找第一个支持的语言
    for (const lang of languages) {
      // 完全匹配
      if (supportedLanguages.includes(lang as Language)) {
        return lang as Language;
      }

      // 部分匹配（例如 zh-HK -> zh-TW）
      if (lang.startsWith('zh')) {
        if (lang.includes('TW') || lang.includes('HK')) {
          return 'zh-TW';
        }
        if (lang.includes('CN')) {
          return 'zh-CN';
        }
      }

      // 英文
      if (lang.startsWith('en')) {
        return 'en';
      }
    }
  }

  // 4. 默认语言
  return defaultLanguage;
}

// 中间件
export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // 检测语言
  const detectedLang = detectLanguage(request);

  // 如果URL中没有语言参数，且检测到的语言不是默认语言，重定向
  const urlLang = searchParams.get('lang');

  if (!urlLang && detectedLang !== defaultLanguage) {
    const url = request.nextUrl.clone();
    url.searchParams.set('lang', detectedLang);
    return NextResponse.redirect(url);
  }

  // 获取 token
  const token = request.cookies.get('next-auth.session-token')?.value ||
                request.cookies.get('__Secure-next-auth.session-token')?.value;

  // 保护 /dashboard 路由
  const isOnDashboard = pathname.startsWith('/dashboard');
  const isOnAdminPage = pathname.startsWith('/admin');
  const isOnAuthPage = pathname.startsWith('/auth/signin') || pathname.startsWith('/auth/signup');
  const isApiRoute = pathname.startsWith('/api');

  // 如果访问 dashboard 且没有 token，重定向到登录页
  if (isOnDashboard && !token && !isApiRoute) {
    const url = request.nextUrl.clone();
    url.pathname = '/auth/signin';
    url.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(url);
  }

  // 保护 /admin 路由 - 需要驗證用戶登入狀態
  // 注意：這裡只做基本登入檢查，詳細的角色檢查在頁面內部進行
  if (isOnAdminPage && !token && !isApiRoute) {
    const url = request.nextUrl.clone();
    url.pathname = '/auth/signin';
    url.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(url);
  }

  // ========== 哥飞2025安全头优化 ==========
  // 严格安全头配置（符合OWASP最佳实践）
  const response = NextResponse.next();

  // 1. Content Security Policy (CSP) - 防止XSS和代码注入攻击
  const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline' 'unsafe-hashes' https://www.googletagmanager.com https://www.google-analytics.com https://ssl.google-analytics.com https://connect.facebook.net;
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
    font-src 'self' https://fonts.gstatic.com data:;
    img-src 'self' data: https: blob:;
    connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://www.googletagmanager.com;
    frame-src 'self' https://www.youtube.com https://www.facebook.com;
    media-src 'self' https:;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'self';
    upgrade-insecure-requests;
  `.replace(/\s{2,}/g, ' ').trim();

  response.headers.set('Content-Security-Policy', cspHeader);

  // 2. X-Content-Type-Options - 防止MIME类型嗅探
  response.headers.set('X-Content-Type-Options', 'nosniff');

  // 3. X-Frame-Options - 防止点击劫持
  response.headers.set('X-Frame-Options', 'DENY');

  // 4. X-XSS-Protection - 启用XSS过滤器（旧版浏览器）
  response.headers.set('X-XSS-Protection', '1; mode=block');

  // 5. Referrer-Policy - 控制Referer信息泄露
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  // 6. Permissions-Policy - 限制不必要的API访问
  const permissionsPolicy = [
    'camera=()',
    'microphone=()',
    'geolocation=()',
    'interest-cohort=()', // 禁用FLoC（隐私保护）
    'browsing-topics=()', // 禁用Privacy Sandbox广告主题
    'join-ad-interest-group=()', // 禁用FLEDGE
  ].join(', ');
  response.headers.set('Permissions-Policy', permissionsPolicy);

  // 7. Strict-Transport-Security - 强制HTTPS（HSTS）
  // 只有在HTTPS环境下才设置
  if (request.headers.get('x-forwarded-proto') === 'https') {
    response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  }

  // 8. X-Robots-Tag - 控制爬虫行为
  response.headers.set('X-Robots-Tag', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

  // 9. Cross-Origin-Opener-Policy (COOP) - 防止跨窗口攻击
  response.headers.set('Cross-Origin-Opener-Policy', 'same-origin');

  // 10. Cross-Origin-Resource-Policy (CORP) - 防止跨站读取
  response.headers.set('Cross-Origin-Resource-Policy', 'same-origin');

  // 11. Cross-Origin-Embedder-Policy (COEP) - 启用共享内存
  // response.headers.set('Cross-Origin-Embedder-Policy', 'require-corp');

  // ========== 哥飞2025性能头优化 ==========

  // 12. X-DNS-Prefetch-Control - 启用DNS预解析
  response.headers.set('X-DNS-Prefetch-Control', 'on');

  // 13. 早提示（Early Hints）- 提前预加载关键资源
  if (pathname === '/') {
    response.headers.set('Link', `
      </globals.css>; rel=preload; as=style,
      <https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;700&family=Inter:wght@400;700&display=swap>; rel=preload; as=style,
      <https://fonts.gstatic.com/s/notosanstc/v23/-nFkOG829OofY2GzKYNM0uwWg.woff2>; rel=preload; as=font; crossorigin,
      <https://cdn.minglixuexi.com>; rel=preconnect
    `.replace(/\n/g, '').trim());
  }

  // ========== 语言头 ==========
  response.headers.set('Content-Language', detectedLang);
  response.headers.set('Accept-Language', detectedLang);

  // ========== 其他优化头 ==========

  // 14. Server - 隐藏服务器信息（安全性）
  response.headers.delete('Server');

  // 15. X-Powered-By - 移除技术栈信息（安全性）
  response.headers.delete('X-Powered-By');

  return response;
}

// 配置哪些路径需要经过中间件
export const config = {
  matcher: [
    /*
     * 匹配所有路径除了：
     * - api routes (除了 /api/auth/*)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif)$).*)',
  ],
};

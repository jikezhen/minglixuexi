// 语言类型
export type Language = 'zh-TW' | 'zh-CN' | 'en';

// 路由参数类型
export interface RouteParams {
  lang?: Language;
  slug?: string;
  page?: string;
}

// SEO 元数据类型
export interface SeoMetadata {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  canonical?: string;
  noindex?: boolean;
  nofollow?: boolean;
  alternateLanguages?: {
    [key: string]: string;
  };
}

// 结构化数据类型
export interface JsonLdProps {
  type: 'WebSite' | 'Organization' | 'Article' | 'FAQPage' | 'HowTo' | 'BreadcrumbList' | 'Product';
  data: Record<string, unknown>;
  id?: string;
}

// 导航菜单项类型
export interface NavItem {
  label: {
    'zh-TW': string;
    'zh-CN': string;
    'en': string;
  };
  href: string;
  icon?: string;
  children?: NavItem[];
  badge?: string;
}

// 工具卡片类型
export interface ToolCard {
  id: string;
  title: {
    'zh-TW': string;
    'zh-CN': string;
    'en': string;
  };
  description: {
    'zh-TW': string;
    'zh-CN': string;
    'en': string;
  };
  icon: string;
  href: string;
  category: 'bazi' | 'fengshui' | 'zodiac' | 'astrology' | 'dream' | 'naming' | 'calendar';
  popular?: boolean;
  free?: boolean;
}

// 文章类型
export interface Article {
  id: string;
  slug: string;
  title: {
    'zh-TW': string;
    'zh-CN': string;
    'en': string;
  };
  description: {
    'zh-TW': string;
    'zh-CN': string;
    'en': string;
  };
  content: {
    'zh-TW': string;
    'zh-CN': string;
    'en': string;
  };
  category: string;
  tags: string[];
  author: string;
  publishedAt: string;
  updatedAt: string;
  image?: string;
  featured?: boolean;
  views?: number;
  likes?: number;
}

// 面包屑类型
export interface BreadcrumbItem {
  label: {
    'zh-TW': string;
    'zh-CN': string;
    'en': string;
  };
  href?: string;
}

// FAQ 类型
export interface FAQ {
  question: {
    'zh-TW': string;
    'zh-CN': string;
    'en': string;
  };
  answer: {
    'zh-TW': string;
    'zh-CN': string;
    'en': string;
  };
}

// 运势数据类型
export interface HoroscopeData {
  sign: string;
  date: string;
  overall: {
    score: number;
    text: {
      'zh-TW': string;
      'zh-CN': string;
      'en': string;
    };
  };
  love?: {
    score: number;
    text: {
      'zh-TW': string;
      'zh-CN': string;
      'en': string;
    };
  };
  career?: {
    score: number;
    text: {
      'zh-TW': string;
      'zh-CN': string;
      'en': string;
    };
  };
  wealth?: {
    score: number;
    text: {
      'zh-TW': string;
      'zh-CN': string;
      'en': string;
    };
  };
  health?: {
    score: number;
    text: {
      'zh-TW': string;
      'zh-CN': string;
      'en': string;
    };
  };
  lucky?: {
    number: number;
    color: string;
    direction: string;
  };
}

// 分页类型
export interface Pagination {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// 站点配置类型
export interface SiteConfig {
  name: {
    'zh-TW': string;
    'zh-CN': string;
    'en': string;
  };
  description: {
    'zh-TW': string;
    'zh-CN': string;
    'en': string;
  };
  url: string;
  ogImage: string;
  links: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
  };
}

// ============================================
// NextAuth 類型擴展
// ============================================
import 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      email: string;
      name: string | null;
      image: string | null;
      role: string;
      lang: string;
    };
  }

  interface User {
    id: string;
    email: string;
    name: string | null;
    image: string | null;
    role: string;
    langPreference: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    role: string;
    lang: string;
    email: string;
    name: string | null;
    picture: string | null;
    provider?: string;
  }
}

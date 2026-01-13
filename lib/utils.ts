import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Language } from '@/types';

// Tailwind CSS 类名合并工具
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 语言工具函数
export const langUtils = {
  // 获取默认语言
  getDefaultLanguage(): Language {
    return 'zh-TW';
  },

  // 检查是否支持的语言
  isValidLanguage(lang: string): lang is Language {
    return ['zh-TW', 'zh-CN', 'en'].includes(lang);
  },

  // 获取语言显示名称
  getLanguageName(lang: Language): string {
    const names = {
      'zh-TW': '繁體中文',
      'zh-CN': '简体中文',
      'en': 'English',
    };
    return names[lang];
  },

  // 获取语言标签文本
  getLanguageLabel(lang: Language): string {
    const labels = {
      'zh-TW': '繁體',
      'zh-CN': '简体',
      'en': 'EN',
    };
    return labels[lang];
  },

  // 获取语言对应的emoji国旗
  getLanguageFlag(lang: Language): string {
    const flags = {
      'zh-TW': '🇹🇼',
      'zh-CN': '🇨🇳',
      'en': '🇬🇧',
    };
    return flags[lang];
  },
};

// URL 工具函数
export const urlUtils = {
  // 获取当前域名
  getBaseUrl(): string {
    if (typeof window !== 'undefined') {
      return window.location.origin;
    }
    return process.env.NEXT_PUBLIC_SITE_URL || 'https://minglixuexi.com';
  },

  // 生成规范URL
  getCanonicalUrl(path: string, lang?: Language): string {
    const baseUrl = this.getBaseUrl();
    const cleanPath = path.replace(/^\/+|\/+$/g, '');

    let url = `${baseUrl}/${cleanPath}`;
    if (lang && lang !== 'zh-TW') {
      url += `?lang=${lang}`;
    }

    return url;
  },

  // 生成带语言的URL
  getLocalizedUrl(path: string, lang: Language): string {
    if (lang === 'zh-TW') {
      return path;
    }
    const separator = path.includes('?') ? '&' : '?';
    return `${path}${separator}lang=${lang}`;
  },
};

// 日期工具函数
export const dateUtils = {
  // 格式化日期
  formatDate(date: Date | string, lang: Language = 'zh-TW'): string {
    const d = typeof date === 'string' ? new Date(date) : date;

    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };

    return d.toLocaleDateString(lang, options);
  },

  // 格式化相对时间
  formatRelativeTime(date: Date | string, lang: Language = 'zh-TW'): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - d.getTime()) / 1000);

    const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });

    if (diffInSeconds < 60) {
      return rtf.format(-diffInSeconds, 'second');
    } else if (diffInSeconds < 3600) {
      return rtf.format(-Math.floor(diffInSeconds / 60), 'minute');
    } else if (diffInSeconds < 86400) {
      return rtf.format(-Math.floor(diffInSeconds / 3600), 'hour');
    } else if (diffInSeconds < 2592000) {
      return rtf.format(-Math.floor(diffInSeconds / 86400), 'day');
    } else if (diffInSeconds < 31536000) {
      return rtf.format(-Math.floor(diffInSeconds / 2592000), 'month');
    } else {
      return rtf.format(-Math.floor(diffInSeconds / 31536000), 'year');
    }
  },

  // 获取农历日期（简化版，实际应使用专业库）
  getLunarDate(date: Date = new Date()): string {
    // 这里只是示例，实际实现需要使用专业的农历转换库
    return '農曆' + this.formatDate(date);
  },

  // 判断是否为今天
  isToday(date: Date | string): boolean {
    const d = typeof date === 'string' ? new Date(date) : date;
    const today = new Date();
    return (
      d.getFullYear() === today.getFullYear() &&
      d.getMonth() === today.getMonth() &&
      d.getDate() === today.getDate()
    );
  },
};

// 文本工具函数
export const textUtils = {
  // 截断文本
  truncate(text: string, maxLength: number, suffix: string = '...'): string {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength - suffix.length) + suffix;
  },

  // 格式化阅读时间
  formatReadTime(minutes: number, lang: Language = 'zh-TW'): string {
    if (lang === 'en') {
      return `${minutes} min read`;
    }
    return `${minutes} 分鐘閱讀`;
  },

  // 格式化数字
  formatNumber(num: number, lang: Language = 'zh-TW'): string {
    return new Intl.NumberFormat(lang).format(num);
  },

  // 生成摘要
  excerpt(content: string, maxLength: number = 160): string {
    // 移除HTML标签
    const text = content.replace(/<[^>]*>/g, '');
    // 移除多余空格
    const cleaned = text.replace(/\s+/g, ' ').trim();
    return this.truncate(cleaned, maxLength);
  },

  // 转换为slug
  slugify(text: string, lang: Language = 'zh-TW'): string {
    if (lang === 'en') {
      return text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim();
    }

    // 中文使用拼音或直接使用原文（根据需求）
    // 这里简化处理，实际应使用拼音转换库
    return text.toLowerCase().replace(/\s+/g, '-');
  },
};

// SEO工具函数
export const seoUtils = {
  // 生成Title（哥飞SEO标准：55-60字符，关键词前置）
  generateTitle(title: string, keyword?: string): string {
    const maxLength = 60;
    const minLength = 55;

    let result = title.trim();

    // 如果提供了关键词且不在前6个字中，将其添加到开头
    if (keyword && !result.substring(0, 6).includes(keyword)) {
      result = `${keyword} - ${result}`;
    }

    // 限制长度
    if (result.length > maxLength) {
      result = result.substring(0, maxLength - 3) + '...';
    }

    return result;
  },

  // 生成Meta Description（哥飞SEO标准：140-155字符，含2次关键词+1个CTA）
  generateDescription(
    description: string,
    keyword?: string,
    cta?: string
  ): string {
    const maxLength = 155;
    const minLength = 140;

    let result = description.trim().replace(/\s+/g, ' ');

    // 确保关键词出现2次
    if (keyword) {
      const keywordCount = (result.match(new RegExp(keyword, 'g')) || []).length;
      if (keywordCount < 2) {
        result = `${keyword}，${result}`;
        if (result.length < maxLength - keyword.length - 5) {
          result += `，了解更多${keyword}知識`;
        }
      }
    }

    // 确保有CTA
    if (cta && !result.includes('！')) {
      result += `。${cta}！`;
    }

    // 限制长度
    if (result.length > maxLength) {
      result = result.substring(0, maxLength - 3) + '...';
    }

    return result;
  },

  // 生成结构化数据
  generateStructuredData(type: string, data: Record<string, unknown>) {
    return {
      '@context': 'https://schema.org',
      '@type': type,
      ...data,
    };
  },

  // 生成面包屑
  generateBreadcrumb(items: Array<{ name: string; href?: string }>) {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        ...(item.href && { item: item.href }),
      })),
    };
  },
};

// 验证工具函数
export const validationUtils = {
  // 验证邮箱
  isEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // 验证手机号（台湾）
  isTaiwanPhone(phone: string): boolean {
    const phoneRegex = /^(\+886-?|0)?[9][0-9]{8}$/;
    return phoneRegex.test(phone);
  },

  // 验证手机号（香港）
  isHongKongPhone(phone: string): boolean {
    const phoneRegex = /^(\+852-?)?[569][0-9]{7}$/;
    return phoneRegex.test(phone);
  },

  // 验证中文字符
  isChinese(text: string): boolean {
    const chineseRegex = /[\u4e00-\u9fa5]/;
    return chineseRegex.test(text);
  },

  // 验证繁体中文
  isTraditionalChinese(text: string): boolean {
    const traditionalChars = /[\u9577\u5c07\u6703\u8005\u5973\u5e7e\u9019\u500b\u4f86\u53bb\u5df2\u9084\u7b49\u5f8c\u6240\u4e0b\u591a\u5c11\u524d\u4ee5\u4e0a\u5927\u5c0f\u5982\u4f55\u50cf\u6bd4\u5e72\u7684\u548c\u5230\u6642\u5ee2\u6703\u4f5c\u5408\u5bb6\u6211\u4ed6\u5c31\u5176\u5be9\u8fa8\u8a8c\u8b49\u8b80\u8cfd\u8da8\u7e8c\u8f49\u8b8a\u5ef6\u6a5f\u9084\u6c92\u90a3\u9ede\u53ea\u60f3\u5f9e\u6700\u5f8c\u5e74\u7d42\u8457\u6240\u6709\u6b04\u7409\u4e18\u77f3\u6885\u9ec3\u7db2\u8def\u8a02\u55ae\u8cfc\u8cb7\u9910\u5ef3\u8cfc\u7269\u8eca\u7968\u6a5f\u5834\u91ab\u7642\u8fa6\u516c\u5e73\u5be9\u8a55\u6e96\u5099\u8d77\u4f86\u6a23\u98a8\u683c\u6b61\u8fce\u6a23\u5f0f\u6d41\u884c\u798f\u793e\u5340\u8c50\u5bcc\u8c50\u5bcc\u539f\u56e0\u8ca2\u737b\u5de5\u8cc7\u5de5\u4f5c\u5546\u54c1\u5316\u5b78\u6b66\u85dd\u7d9c\u5408\u8ce3\u5834\u5abd\u5abd\u5be6\u9a57\u7a0b\u5e8f\u8a2d\u8a08\u5ee2\u68c9\u5ee2\u7269\u8cc7\u6e90\u8cc7\u6599\u8f38\u5165\u8f38\u51fa\u8f38\u8d0f\u8fa6\u6cd5\u8fa6\u6b49\u8a02\u4f5c\u5be9\u67e5\u7be9\u9078\u7b54\u6848]/;
    return traditionalChars.test(text);
  },
};

// 动画工具函数
export const animationUtils = {
  // 延迟函数
  delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  },

  // 生成交错动画延迟
  getStaggerDelay(index: number, baseDelay: number = 100): number {
    return index * baseDelay;
  },
};

// 存储工具函数
export const storageUtils = {
  // localStorage
  local: {
    set<T>(key: string, value: T): void {
      if (typeof window !== 'undefined') {
        localStorage.setItem(key, JSON.stringify(value));
      }
    },
    get<T>(key: string): T | null {
      if (typeof window !== 'undefined') {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
      }
      return null;
    },
    remove(key: string): void {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(key);
      }
    },
  },

  // sessionStorage
  session: {
    set<T>(key: string, value: T): void {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(key, JSON.stringify(value));
      }
    },
    get<T>(key: string): T | null {
      if (typeof window !== 'undefined') {
        const item = sessionStorage.getItem(key);
        return item ? JSON.parse(item) : null;
      }
      return null;
    },
    remove(key: string): void {
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem(key);
      }
    },
  },

  // Cookie
  cookie: {
    set(name: string, value: string, days: number = 7): void {
      if (typeof window !== 'undefined') {
        const expires = new Date();
        expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
        document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
      }
    },
    get(name: string): string | null {
      if (typeof window !== 'undefined') {
        const nameEQ = `${name}=`;
        const cookies = document.cookie.split(';');
        for (const cookie of cookies) {
          let c = cookie;
          while (c.charAt(0) === ' ') c = c.substring(1, c.length);
          if (c.indexOf(nameEQ) === 0) {
            return c.substring(nameEQ.length, c.length);
          }
        }
      }
      return null;
    },
    remove(name: string): void {
      if (typeof window !== 'undefined') {
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
      }
    },
  },
};

// 导出所有工具函数
export const utils = {
  cn,
  lang: langUtils,
  url: urlUtils,
  date: dateUtils,
  text: textUtils,
  seo: seoUtils,
  validation: validationUtils,
  animation: animationUtils,
  storage: storageUtils,
};

import { ImageResponse } from 'next/og';
import { Language } from '@/types';

/**
 * 哥飞式动态OG图生成器（使用Vercel OG Image）
 *
 * 特性：
 * - 使用Vercel OG Image生成动态运势卡片
 * - 支持参数：type（bazi/jiemeng/xingzuo等）、name、score、desc、lang
 * - 设计：渐变背景（紫金色）+ 大标题 + 神秘图案 + 网站LOGO
 * - 字体：Noto Sans TC（繁体）、Noto Sans SC（简体）、Inter（英文）
 * - 尺寸：1200x630px（标准OG图尺寸）
 * - 缓存策略：静态生成，ISR revalidate: 86400
 *
 * 使用方式：
 * 1. 创建路由：app/api/og/route.tsx
 * 2. 导入此文件并使用
 *
 * @example
 * ```tsx
 * // app/api/og/route.tsx
 * import { generateOgImage } from '@/lib/generateOgImage';
 *
 * export const runtime = 'edge';
 * export const size = { width: 1200, height: 630 };
 *
 * export async function GET(request: Request) {
 *   const { searchParams } = new URL(request.url);
 *   const type = searchParams.get('type') || 'bazi';
 *   const name = searchParams.get('name') || '命理學習';
 *   const lang = searchParams.get('lang') || 'zh-TW';
 *
 *   return generateOgImage({ type, name, lang });
 * }
 * ```
 */

/**
 * OG图片配置
 */
export interface OgImageConfig {
  /** 图片类型（bazi/jiemeng/xingzuo/fengshui/naming/calendar/taisui） */
  type: 'bazi' | 'jiemeng' | 'xingzuo' | 'fengshui' | 'naming' | 'calendar' | 'taisui' | 'default';
  /** 标题（如"八字排盤"、"周公解夢"） */
  title: string;
  /** 副标题（如"專業AI算命"、"免費在線測試"） */
  subtitle?: string;
  /** 描述（可选，显示在底部） */
  description?: string;
  /** 分数或评分（可选，如"95分"） */
  score?: string;
  /** 语言 */
  lang?: Language;
  /** 自定义背景色（可选） */
  backgroundColor?: string;
  /** 自定义渐变色（可选） */
  gradientColors?: [string, string];
}

/**
 * 颜色配置（哥飞式紫金色主题）
 */
const COLOR_THEMES = {
  bazi: {
    gradient: ['#667eea', '#764ba2'], // 紫蓝渐变
    accent: '#ffd700', // 金色
    textColor: '#ffffff',
  },
  jiemeng: {
    gradient: ['#434343', '#000000'], // 黑灰渐变
    accent: '#9b59b6', // 紫色
    textColor: '#ffffff',
  },
  xingzuo: {
    gradient: ['#f093fb', '#f5576c'], // 粉红渐变
    accent: '#ffd700', // 金色
    textColor: '#ffffff',
  },
  fengshui: {
    gradient: ['#11998e', '#38ef7d'], // 绿色渐变
    accent: '#ffd700', // 金色
    textColor: '#ffffff',
  },
  naming: {
    gradient: ['#ffecd2', '#fcb69f'], // 橙色渐变
    accent: '#e74c3c', // 红色
    textColor: '#333333',
  },
  calendar: {
    gradient: ['#eb3349', '#f45c43'], // 红色渐变
    accent: '#ffd700', // 金色
    textColor: '#ffffff',
  },
  taisui: {
    gradient: ['#8e44ad', '#c0392b'], // 紫红渐变
    accent: '#ffd700', // 金色
    textColor: '#ffffff',
  },
  default: {
    gradient: ['#667eea', '#764ba2'], // 默认紫蓝渐变
    accent: '#ffd700', // 金色
    textColor: '#ffffff',
  },
};

/**
 * 字体配置
 */
const FONT_CONFIG = {
  'zh-TW': {
    family: 'Noto Sans TC',
    weight: 700,
  },
  'zh-CN': {
    family: 'Noto Sans SC',
    weight: 700,
  },
  'en': {
    family: 'Inter',
    weight: 700,
  },
};

/**
 * 生成OG图片（哥飞式紫金色主题）
 *
 * @param config OG图片配置
 * @returns ImageResponse
 */
export async function generateOgImage(config: OgImageConfig): Promise<ImageResponse> {
  const {
    type = 'default',
    title,
    subtitle,
    description,
    score,
    lang = 'zh-TW',
    backgroundColor,
    gradientColors,
  } = config;

  // 获取颜色主题
  const theme = COLOR_THEMES[type] || COLOR_THEMES.default;

  // 获取字体配置
  const font = FONT_CONFIG[lang] || FONT_CONFIG['zh-TW'];

  // 构建渐变背景
  const gradient = gradientColors || theme.gradient;

  // 神秘图案（使用Unicode字符或emoji）
  const iconMap = {
    bazi: '☯️',
    jiemeng: '🌙',
    xingzuo: '✨',
    fengshui: '🏠',
    naming: '📝',
    calendar: '📅',
    taisui: '🔮',
    default: '🔮',
  };

  const icon = iconMap[type] || iconMap.default;

  // 生成OG图片（使用 HTML 字符串而不是 JSX）
  const html = `
    <div style="
      height: 100%;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background-color: ${backgroundColor || gradient[0]};
      background-image: linear-gradient(135deg, ${gradient[0]} 0%, ${gradient[1]} 100%);
      font-family: ${font.family};
      font-weight: ${font.weight};
      position: relative;
      overflow: hidden;
    ">
      <!-- 顶部标签 -->
      <div style="
        position: absolute;
        top: 40px;
        left: 60px;
        display: flex;
        align-items: center;
        gap: 10px;
      ">
        <div style="
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: ${theme.accent};
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        ">
          ${icon}
        </div>
        <div style="
          color: ${theme.textColor};
          font-size: 24px;
          font-weight: 600;
        ">
          命理學習
        </div>
      </div>

      <!-- 主标题 -->
      <div style="
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 0 80px;
      ">
        <div style="
          font-size: 80px;
          font-weight: 900;
          color: ${theme.textColor};
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
          margin-bottom: 20px;
          line-height: 1.1;
        ">
          ${title}
        </div>

        ${subtitle ? `
        <div style="
          font-size: 36px;
          font-weight: 600;
          color: ${theme.accent};
          margin-bottom: 30px;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        ">
          ${subtitle}
        </div>
        ` : ''}

        ${score ? `
        <div style="
          font-size: 48px;
          font-weight: 700;
          color: ${theme.accent};
          margin-bottom: 20px;
          padding: 10px 30px;
          background-color: rgba(255, 255, 255, 0.15);
          border-radius: 50px;
          border: 3px solid ${theme.accent};
        ">
          ${score}
        </div>
        ` : ''}
      </div>

      ${description ? `
      <div style="
        position: absolute;
        bottom: 80px;
        left: 60px;
        right: 60px;
        font-size: 28px;
        color: ${theme.textColor};
        text-align: center;
        opacity: 0.9;
        line-height: 1.4;
      ">
        ${description}
      </div>
      ` : ''}

      <!-- 底部网站信息 -->
      <div style="
        position: absolute;
        bottom: 40px;
        right: 60px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 20px;
        color: ${theme.textColor};
        opacity: 0.8;
      ">
        <span>minglixuexi.com</span>
        <span>•</span>
        <span>${lang === 'zh-TW' ? '專業命理學習平台' : lang === 'zh-CN' ? '专业命理学习平台' : 'Professional Fortune Telling'}</span>
      </div>
    </div>
  `;

  return new ImageResponse(html, {
    width: 1200,
    height: 630,
  }) as any;
}

/**
 * 快速生成八字算命OG图
 */
export async function generateBaziOgImage(
  title: string,
  lang: Language = 'zh-TW'
): Promise<ImageResponse> {
  return generateOgImage({
    type: 'bazi',
    title,
    subtitle: lang === 'zh-TW' ? '專業AI八字排盤' : lang === 'zh-CN' ? '专业AI八字排盘' : 'AI Bazi Calculator',
    lang,
  });
}

/**
 * 快速生成解梦OG图
 */
export async function generateDreamOgImage(
  title: string,
  lang: Language = 'zh-TW'
): Promise<ImageResponse> {
  return generateOgImage({
    type: 'jiemeng',
    title,
    subtitle: lang === 'zh-TW' ? '周公解夢大全' : lang === 'zh-CN' ? '周公解梦大全' : 'Dream Interpretation',
    lang,
  });
}

/**
 * 快速生成星座运势OG图
 */
export async function generateHoroscopeOgImage(
  title: string,
  score?: string,
  lang: Language = 'zh-TW'
): Promise<ImageResponse> {
  return generateOgImage({
    type: 'xingzuo',
    title,
    subtitle: lang === 'zh-TW' ? '每日星座運勢' : lang === 'zh-CN' ? '每日星座运势' : 'Daily Horoscope',
    score,
    lang,
  });
}

/**
 * 快速生成风水OG图
 */
export async function generateFengshuiOgImage(
  title: string,
  lang: Language = 'zh-TW'
): Promise<ImageResponse> {
  return generateOgImage({
    type: 'fengshui',
    title,
    subtitle: lang === 'zh-TW' ? '風水布局知識' : lang === 'zh-CN' ? '风水布局知识' : 'Feng Shui Tips',
    lang,
  });
}

/**
 * 快速生成起名OG图
 */
export async function generateNamingOgImage(
  title: string,
  lang: Language = 'zh-TW'
): Promise<ImageResponse> {
  return generateOgImage({
    type: 'naming',
    title,
    subtitle: lang === 'zh-TW' ? '專業起名服務' : lang === 'zh-CN' ? '专业起名服务' : 'Professional Naming',
    lang,
  });
}

/**
 * 快速生成黄历OG图
 */
export async function generateCalendarOgImage(
  title: string,
  lang: Language = 'zh-TW'
): Promise<ImageResponse> {
  return generateOgImage({
    type: 'calendar',
    title,
    subtitle: lang === 'zh-TW' ? '黃曆擇吉日' : lang === 'zh-CN' ? '黄历择吉日' : 'Chinese Almanac',
    lang,
  });
}

/**
 * 快速生成太岁OG图
 */
export async function generateTaisuiOgImage(
  title: string,
  lang: Language = 'zh-TW'
): Promise<ImageResponse> {
  return generateOgImage({
    type: 'taisui',
    title,
    subtitle: lang === 'zh-TW' ? '太歲查詢化解' : lang === 'zh-CN' ? '太岁查询化解' : 'Tai Sui Clash',
    lang,
  });
}

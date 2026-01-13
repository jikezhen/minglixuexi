import { ImageResponse } from 'next/og';
import { generateOgImage } from '@/lib/generateOgImage';
import { OgImageConfig } from '@/lib/generateOgImage';

/**
 * 动态 OG 图像生成 API（Vercel Edge Runtime）
 *
 * 特性：
 * - 使用 @vercel/og 生成动态运势卡片
 * - 支持参数：type、title、subtitle、description、score、name、lang
 * - 紫金色渐变背景 + 神秘图案 + 网站LOGO
 * - 字体：Noto Sans TC（繁体）
 * - 尺寸：1200x630px（标准OG图尺寸）
 * - Edge Runtime：全球CDN加速
 *
 * 使用示例：
 * - /api/og?type=bazi&title=八字排盤&name=張小明&score=85分
 * - /api/og?type=jiemeng&title=夢見掉牙&description=財運要來了
 * - /api/og?type=xingzuo&title=雙魚座運勢&score=95分
 *
 * @see https://vercel.com/docs/concepts/functions/edge-functions/og-image-generation
 */

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };

/**
 * GET 请求处理器
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    // 获取参数
    const type = (searchParams.get('type') || 'bazi') as OgImageConfig['type'];
    const title = searchParams.get('title') || '命理學習';
    const subtitle = searchParams.get('subtitle') || undefined;
    const description = searchParams.get('description') || undefined;
    const score = searchParams.get('score') || undefined;
    const name = searchParams.get('name') || undefined;
    const lang = (searchParams.get('lang') || 'zh-TW') as 'zh-TW' | 'zh-CN' | 'en';

    // 构建完整标题
    const fullTitle = name ? `${name}${title}` : title;

    // 生成 OG 图片
    return generateOgImage({
      type,
      title: fullTitle,
      subtitle,
      description,
      score,
      lang,
    });
  } catch (error) {
    console.error('OG Image generation error:', error);

    // 错误时返回默认图片
    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#1a1a2e',
            backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            fontFamily: 'Noto Sans TC',
            fontSize: '48px',
            fontWeight: 'bold',
            color: '#ffffff',
          }}
        >
          命理學習
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  }
}

/**
 * 缓存策略（可选）
 *
 * 启用 ISR (Incremental Static Regeneration)
 * 重新验证时间：24小时
 */
// export const revalidate = 86400;

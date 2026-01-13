'use client';

/**
 * 哥飞式图片优化组件（GeFei-Style Image Optimizer）
 *
 * 哥飞2025技术SEO铁律：
 * 1. 所有图片压缩到50KB以下（WebP格式）
 * 2. 自动生成srcset（响应式图片）
 * 3. 首屏图片不使用lazy loading（关键图片立即加载）
 * 4. 添加width和height属性（避免CLS）
 * 5. 支持AVIF格式（现代浏览器）
 * 6. 使用placeholder="blur"提升感知性能
 *
 * @see https://web.dev/fast/ - Google Core Web Vitals
 * @see https://nextjs.org/docs/api-reference/next/image - Next.js Image Optimization
 */

import Image, { ImageProps } from 'next/image';
import { useState } from 'react';

export interface ImageOptimizerProps extends Omit<ImageProps, 'width' | 'height'> {
  src: string;
  alt: string; // 必需：SEO要求，所有图片必须有ALT
  width: number; // 必需：避免CLS（Core Web Vitals）
  height: number; // 必需：避免CLS
  priority?: boolean; // 是否首屏图片（首屏图片立即加载）
  fetchPriority?: 'high' | 'auto' | 'low'; // 资源优先级
  className?: string;
}

/**
 * 哥飞式图片优化组件
 *
 * 使用示例：
 * ```tsx
 * <ImageOptimizer
 *   src="/bazi-calculator.png"
 *   alt="八字排盤計算器 - 免費AI算命工具"
 *   width={800}
 *   height={600}
 *   priority // 首屏图片，立即加载
 *   fetchPriority="high"
 *   className="rounded-lg shadow-md"
 * />
 * ```
 */
export function ImageOptimizer({
  src,
  alt,
  width,
  height,
  priority = false,
  fetchPriority = 'auto',
  className = '',
  ...props
}: ImageOptimizerProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  // 哥飞铁律：所有图片必须有ALT（SEO要求）
  if (!alt || alt.trim() === '') {
    console.error('[哥飞SEO警告] 图片缺少ALT属性:', src);
  }

  // 哥飞铁律：图片尺寸不能超过50KB（WebP格式）
  // 这里我们添加日志警告，但实际压缩需要在构建时完成
  if (process.env.NODE_ENV === 'development') {
    const estimatedSize = (width * height) / 1000; // 粗略估算
    if (estimatedSize > 50) {
      console.warn(
        `[哥飞性能警告] 图片可能超过50KB: ${src}\n` +
        `建议使用TinyPNG或Squoosh压缩：${src}\n` +
        `当前尺寸: ${width}x${height}`
      );
    }
  }

  // 错误处理：显示占位符
  if (error) {
    return (
      <div
        className={`bg-gray-200 flex items-center justify-center ${className}`}
        style={{ width, height }}
        role="img"
        aria-label={alt}
      >
        <span className="text-gray-500 text-sm">图片加载失败</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ width, height }}>
      {/* 加载状态（提升感知性能） */}
      {isLoading && (
        <div className="absolute inset-0 bg-gray-100 animate-pulse rounded" />
      )}

      {/* Next.js Image组件（哥飞式优化） */}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        // 哥飞铁律：WebP格式优先，降级到PNG/JPEG
        // Next.js自动处理：AVIF > WebP > 原始格式
        // 哥飞铁律：首屏图片不使用lazy loading
        priority={priority}
        // 非首屏图片使用lazy loading
        loading={priority ? 'eager' : 'lazy'}
        // 哥飞铁律：使用blur placeholder提升感知性能
        placeholder="blur"
        blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNmM2Y0ZjYiLz48L3N2Zz4="
        // 资源优先级（哥飞2025新特性）
        fetchPriority={fetchPriority}
        // 优化图片质量（Next.js默认75，我们保持默认）
        quality={75}
        // 响应式图片（自动生成srcset）
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        // 加载完成回调
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setError(true);
        }}
        // 其他props
        className={`transition-opacity duration-300 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
        {...props}
      />
    </div>
  );
}

/**
 * 哥飞式首屏图片优化组件
 *
 * 用于首页Hero、文章头图等关键位置
 * 自动启用：priority + fetchPriority="high" + eager loading
 */
export function HeroImage({ src, alt, width, height, className = '', ...props }: Omit<ImageOptimizerProps, 'priority' | 'fetchPriority'>) {
  return (
    <ImageOptimizer
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={true}
      fetchPriority="high"
      className={className}
      {...props}
    />
  );
}

/**
 * 哥飞式延迟加载图片组件
 *
 * 用于折叠内容、评论、侧边栏等非关键位置
 * 自动启用：lazy loading + fetchPriority="low"
 */
export function LazyImage({ src, alt, width, height, className = '', ...props }: Omit<ImageOptimizerProps, 'priority' | 'loading' | 'fetchPriority'>) {
  return (
    <ImageOptimizer
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={false}
      fetchPriority="low"
      className={className}
      {...props}
    />
  );
}

/**
 * 哥飞式头像组件
 *
 * 优化后的圆形头像组件（用于用户头像、作者头像等）
 */
export function AvatarImage({ src, alt, size = 40, className = '' }: { src: string; alt: string; size?: number; className?: string }) {
  return (
    <ImageOptimizer
      src={src}
      alt={alt}
      width={size}
      height={size}
      priority={false}
      fetchPriority="auto"
      className={`rounded-full ${className}`}
    />
  );
}

/**
 * 哥飞式缩略图组件
 *
 * 优化后的缩略图组件（用于文章列表、工具卡片等）
 */
export function ThumbnailImage({ src, alt, width = 400, height = 300, className = '' }: Omit<ImageOptimizerProps, 'width' | 'height'> & { width?: number; height?: number }) {
  return (
    <ImageOptimizer
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={false}
      fetchPriority="auto"
      className={className}
    />
  );
}

export default ImageOptimizer;

/**
 * 哥飞2025图片优化检查清单（每次上线前必跑）
 *
 * - [ ] 所有图片已压缩到50KB以下（WebP格式）
 * - [ ] 所有图片都有ALT属性（包含关键词变体）
 * - [ ] 所有图片都有width和height（避免CLS）
 * - [ ] 首屏图片使用了priority + fetchPriority="high"
 * - [ ] 非首屏图片使用了lazy loading
 * - [ ] 使用了placeholder="blur"提升感知性能
 * - [ ] 响应式图片配置正确（sizes属性）
 * - [ ] 图片格式：AVIF > WebP > PNG/JPEG（Next.js自动处理）
 *
 * 工具推荐：
 * - 压缩：TinyPNG (https://tinypng.com/) 或 Squoosh (https://squoosh.app/)
 * - 格式转换：Cloudinary (https://cloudinary.com/) 或 imgix (https://www.imgix.com/)
 * - 检查：PageSpeed Insights (https://pagespeed.web.dev/)
 *
 * 哥飞金句：
 * "图片优化是速度提升最明显的手段，压缩完图片，LCP直接减半。"
 */

'use client';

import { useState, useCallback } from 'react';
import { getShareTemplate, ShareTemplateConfig } from '@/lib/shareTemplates';

interface ShareButtonsProps {
  /** 工具类型 */
  type: 'bazi' | 'jiemeng' | 'xingzuo' | 'qiming' | 'fengshui' | 'taisui' | 'daily';
  /** 分享数据 */
  data?: Partial<ShareTemplateConfig>;
  /** 自定义分享URL（默认为当前页面） */
  url?: string;
  /** 语言 */
  lang?: 'zh-TW' | 'zh-CN' | 'en';
  /** 是否显示邀请文案 */
  showInvite?: boolean;
  /** 按钮样式 */
  variant?: 'default' | 'compact' | 'large';
  /** 额外的类名 */
  className?: string;
}

/**
 * 病毒式分享按钮组件（台湾香港用户优化版）
 *
 * 特性：
 * - 支持 Line、微信、Facebook、复制链接
 * - 高转化繁体文案
 * - 情绪钩子设计
 * - 美观的渐变按钮
 * - 复制成功提示
 *
 * @example
 * ```tsx
 * <ShareButtons
 *   type="bazi"
 *   data={{
 *     name: '張小明',
 *     score: '85分',
 *     highlight: '事業運超強',
 *     result: '五行喜水，事業運超強！'
 *   }}
 *   showInvite
 * />
 * ```
 */
export function ShareButtons({
  type,
  data = {},
  url,
  lang = 'zh-TW',
  showInvite = true,
  variant = 'default',
  className = '',
}: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);

  // 获取分享模板
  const template = getShareTemplate(type, data, lang);
  const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');

  // 复制链接
  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // 降级方案
      const textArea = document.createElement('textarea');
      textArea.value = shareUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [shareUrl]);

  // Line 分享
  const handleShareLine = () => {
    const lineUrl = `https://line.me/R/msg/text/?${encodeURIComponent(template.text)}%0A${encodeURIComponent(shareUrl)}`;
    window.open(lineUrl, '_blank', 'width=600,height=400');
  };

  // Facebook 分享
  const handleShareFacebook = () => {
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(template.text)}`;
    window.open(fbUrl, '_blank', 'width=600,height=400');
  };

  // 微信分享（显示二维码）
  const handleShareWechat = () => {
    setShowQRCode(!showQRCode);
  };

  // 按钮尺寸配置
  const sizeConfig = {
    default: 'px-6 py-3 text-base',
    compact: 'px-4 py-2 text-sm',
    large: 'px-8 py-4 text-lg',
  };

  const sizeClass = sizeConfig[variant];

  return (
    <div className={`space-y-4 ${className}`}>
      {/* 分享按钮组 */}
      <div className="flex flex-wrap justify-center gap-3">
        {/* Line 分享 */}
        <button
          onClick={handleShareLine}
          className={`${sizeClass} flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-green-500/30 hover:-translate-y-0.5 active:translate-y-0`}
          aria-label="分享到 Line"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 5.91 2 10c0 2.78 1.79 5.23 4.53 6.63l-.53 3.37 3.37-1.85c.85.12 1.74.18 2.63.18 5.52 0 10-3.91 10-8s-4.48-8-10-8zm1.13 12.09l-2.22-2.36-4.33 2.36 4.77-5.06 2.27 2.36 4.26-2.36-4.75 5.06z"/>
          </svg>
          {variant !== 'compact' && (
            <span>{lang === 'zh-TW' ? '分享給朋友' : lang === 'zh-CN' ? '分享给朋友' : 'Share'}</span>
          )}
        </button>

        {/* Facebook 分享 */}
        <button
          onClick={handleShareFacebook}
          className={`${sizeClass} flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 active:translate-y-0`}
          aria-label="分享到 Facebook"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          {variant !== 'compact' && (
            <span>{lang === 'zh-TW' ? '分享到 FB' : lang === 'zh-CN' ? '分享到FB' : 'Share'}</span>
          )}
        </button>

        {/* 微信分享 */}
        <button
          onClick={handleShareWechat}
          className={`${sizeClass} flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-green-600/30 hover:-translate-y-0.5 active:translate-y-0 relative`}
          aria-label="分享到微信"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8.5 2.5c-4.142 0-7.5 3.134-7.5 7 0 1.907.733 3.646 1.93 4.975l-1.43 4.075 4.3-1.9c.87.248 1.787.385 2.7.385 4.142 0 7.5-3.134 7.5-7 0-3.866-3.358-7-7.5-7zm-2 9c-.828 0-1.5-.672-1.5-1.5s.672-1.5 1.5-1.5 1.5.672 1.5 1.5-.672 1.5-1.5 1.5zm4 0c-.828 0-1.5-.672-1.5-1.5s.672-1.5 1.5-1.5 1.5.672 1.5 1.5-.672 1.5-1.5 1.5z"/>
            <path d="M16.5 11.5c-.375 0-.739.032-1.093.09.066.31.093.626.093.91 0 3.866-3.358 7-7.5 7-.542 0-1.07-.053-1.58-.15.964 1.665 2.736 2.8 4.83 2.8.785 0 1.538-.133 2.24-.376l3.6 1.592-1.204-3.43c1.006-1.197 1.614-2.724 1.614-4.386 0-3.866-3.358-7-7.5-7z"/>
          </svg>
          {variant !== 'compact' && (
            <span>{lang === 'zh-TW' ? '分享到微信' : lang === 'zh-CN' ? '分享到微信' : 'WeChat'}</span>
          )}

          {/* 微信二维码弹窗 */}
          {showQRCode && (
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white rounded-2xl p-4 shadow-2xl border-2 border-green-500 z-50 min-w-[200px]">
              <div className="text-center">
                <p className="text-gray-700 text-sm font-medium mb-2">
                  {lang === 'zh-TW' ? '掃碼分享到微信' : lang === 'zh-CN' ? '扫码分享到微信' : 'Scan to Share'}
                </p>
                {/* 这里可以使用 QR Code 库生成，暂时用占位符 */}
                <div className="bg-gray-100 rounded-lg p-4">
                  <p className="text-xs text-gray-500">{shareUrl}</p>
                </div>
                <button
                  onClick={() => setShowQRCode(false)}
                  className="mt-2 text-xs text-gray-500 hover:text-gray-700"
                >
                  {lang === 'zh-TW' ? '關閉' : lang === 'zh-CN' ? '关闭' : 'Close'}
                </button>
              </div>
            </div>
          )}
        </button>

        {/* 复制链接 */}
        <button
          onClick={handleCopyLink}
          className={`${sizeClass} flex items-center gap-2 bg-gradient-to-r from-gray-600 to-gray-700 text-white font-semibold rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all shadow-lg hover:shadow-gray-600/30 hover:-translate-y-0.5 active:translate-y-0`}
          aria-label="复制链接"
        >
          {copied ? (
            <>
              <svg className="w-5 h-5 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {variant !== 'compact' && (
                <span className="text-green-300">
                  {lang === 'zh-TW' ? '已複製' : lang === 'zh-CN' ? '已复制' : 'Copied!'}
                </span>
              )}
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              {variant !== 'compact' && (
                <span>{lang === 'zh-TW' ? '複製連結' : lang === 'zh-CN' ? '复制链接' : 'Copy Link'}</span>
              )}
            </>
          )}
        </button>
      </div>

      {/* 邀请文案（裂变钩子） */}
      {showInvite && variant === 'default' && (
        <div className="text-center">
          <p className="text-sm text-gray-400 mb-2">
            🎁 {lang === 'zh-TW' ? '邀請朋友一起測，解鎖更多免費次數' : lang === 'zh-CN' ? '邀请朋友一起测，解锁更多免费次数' : 'Invite friends to unlock more free tries'}
          </p>
          <p className="text-xs text-gray-500">
            {lang === 'zh-TW' ? '已經有 1,267 人分享了測試結果' : lang === 'zh-CN' ? '已经有 1,267 人分享了测试结果' : '1,267 people have shared their results'}
          </p>
        </div>
      )}

      {/* 分享文案预览（调试用，生产环境可隐藏） */}
      {process.env.NODE_ENV === 'development' && (
        <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10">
          <p className="text-xs text-gray-400 mb-1">分享文案预览：</p>
          <p className="text-sm text-gray-300 break-all">{template.text}</p>
        </div>
      )}
    </div>
  );
}

/**
 * 简易分享按钮（仅图标，用于紧凑场景）
 */
export function CompactShareButtons(props: Omit<ShareButtonsProps, 'variant'>) {
  return <ShareButtons {...props} variant="compact" showInvite={false} />;
}

/**
 * 大号分享按钮（用于重要CTA场景）
 */
export function LargeShareButtons(props: Omit<ShareButtonsProps, 'variant'>) {
  return <ShareButtons {...props} variant="large" />;
}

'use client';

import { useState, useEffect } from 'react';
import { ShareButtons } from './ShareButtons';

interface PostPaymentShareModalProps {
  /** 是否显示 */
  isOpen: boolean;
  /** 关闭回调 */
  onClose: () => void;
  /** 工具类型 */
  type: 'bazi' | 'jiemeng' | 'xingzuo' | 'qiming' | 'fengshui' | 'taisui' | 'daily';
  /** 分享数据 */
  data?: {
    name?: string;
    score?: string;
    highlight?: string;
    result?: string;
  };
  /** 语言 */
  lang?: 'zh-TW' | 'zh-CN' | 'en';
  /** 分享成功后的奖励回调 */
  onShareSuccess?: () => void;
}

/**
 * 付费后分享弹窗（裂变机制）
 *
 * 特性：
 * - "分享到Line群，可再免費測一次"
 * - 倒计时紧迫感
 * - 社交证明
 * - 美观的渐变设计
 *
 * @example
 * ```tsx
 * <PostPaymentShareModal
 *   isOpen={showModal}
 *   onClose={() => setShowModal(false)}
 *   type="bazi"
 *   data={{
 *     name: '張小明',
 *     score: '85分',
 *     highlight: '事業運超強',
 *     result: '五行喜水，事業運超強！'
 *   }}
 *   onShareSuccess={() => {
 *     // 给用户额外免费次数
 *   }}
 * />
 * ```
 */
export function PostPaymentShareModal({
  isOpen,
  onClose,
  type,
  data = {},
  lang = 'zh-TW',
  onShareSuccess,
}: PostPaymentShareModalProps) {
  const [countdown, setCountdown] = useState(30);
  const [hasShared, setHasShared] = useState(false);

  // 倒计时
  useEffect(() => {
    if (!isOpen || countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, countdown]);

  // 倒计时结束自动关闭
  useEffect(() => {
    if (countdown === 0 && isOpen) {
      setTimeout(() => {
        onClose();
      }, 1000);
    }
  }, [countdown, isOpen, onClose]);

  // 处理分享
  const handleShare = () => {
    setHasShared(true);
    onShareSuccess?.();

    // 延迟关闭弹窗
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (!isOpen) return null;

  const texts = {
    'zh-TW': {
      title: '🎉 恭喜！解鎖成功',
      subtitle: '分享給朋友，再免費測一次！',
      highlight: '限時優惠',
      description: '分享到 Line 群組或朋友圈，即可獲得額外一次免費測試機會',
      countdown: '優惠倒計時',
      socialProof: '已有 1,267 人分享並獲得免費次數',
      shared: '✅ 分享成功！',
      sharedDesc: '免費次數已發放到您的帳戶',
      close: '關閉',
    },
    'zh-CN': {
      title: '🎉 恭喜！解锁成功',
      subtitle: '分享给朋友，再免费测一次！',
      highlight: '限时优惠',
      description: '分享到 Line 群组或朋友圈，即可获得额外一次免费测试机会',
      countdown: '优惠倒计时',
      socialProof: '已有 1,267 人分享并获得免费次数',
      shared: '✅ 分享成功！',
      sharedDesc: '免费次数已发放到您的账户',
      close: '关闭',
    },
    'en': {
      title: '🎉 Congratulations! Unlocked',
      subtitle: 'Share with friends, get another free test!',
      highlight: 'Limited Time',
      description: 'Share to Line group or social media to get an extra free test',
      countdown: 'Countdown',
      socialProof: '1,267 people have shared and gotten free tests',
      shared: '✅ Shared successfully!',
      sharedDesc: 'Free test credited to your account',
      close: 'Close',
    },
  };

  const t = texts[lang] || texts['zh-TW'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 border border-purple-500/30 rounded-3xl p-6 md:p-8 shadow-2xl animate-slide-up">
        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* 背景装饰 */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl">
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-pulse-slow"></div>
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10">
          {/* 标题 */}
          <div className="text-center mb-6">
            <div className="text-5xl mb-4">🎁</div>
            <h2 className="text-2xl font-bold text-white mb-2">{t.title}</h2>
            <p className="text-purple-300 font-medium">{t.subtitle}</p>
          </div>

          {/* 未分享状态 */}
          {!hasShared ? (
            <>
              {/* 高亮标签 */}
              <div className="flex justify-center mb-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-full">
                  <span className="text-amber-400 text-sm font-medium">{t.highlight}</span>
                  <div className="flex items-center gap-1 text-amber-400">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-bold">{countdown}s</span>
                  </div>
                </div>
              </div>

              {/* 描述 */}
              <p className="text-gray-300 text-sm text-center mb-6">{t.description}</p>

              {/* 分享按钮 */}
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-xs text-gray-400 mb-3">{lang === 'zh-TW' ? '選擇分享方式' : lang === 'zh-CN' ? '选择分享方式' : 'Choose sharing method'}</p>
                </div>

                <ShareButtons
                  type={type}
                  data={data}
                  lang={lang}
                  showInvite={false}
                  variant="default"
                  className="space-y-3"
                />

                {/* 模拟分享按钮（前端模拟，实际可接后端逻辑） */}
                <button
                  onClick={handleShare}
                  className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-xl hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-green-500/30"
                >
                  {lang === 'zh-TW' ? '🎯 我已分享，領取免費次數' : lang === 'zh-CN' ? '🎯 我已分享，领取免费次数' : '🎯 I\'ve Shared, Claim Free Test'}
                </button>
              </div>

              {/* 社交证明 */}
              <div className="mt-6 text-center">
                <p className="text-xs text-gray-400">{t.socialProof}</p>
              </div>
            </>
          ) : (
            /* 分享成功状态 */
            <div className="text-center py-8">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl font-bold text-green-400 mb-2">{t.shared}</h3>
              <p className="text-gray-300">{t.sharedDesc}</p>

              <button
                onClick={onClose}
                className="mt-6 px-8 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20"
              >
                {t.close}
              </button>
            </div>
          )}

          {/* 底部说明 */}
          <div className="mt-6 pt-4 border-t border-white/10 text-center">
            <p className="text-xs text-gray-500">
              {lang === 'zh-TW'
                ? '分享後自動發放，每人限領一次'
                : lang === 'zh-CN'
                ? '分享后自动发放，每人限领一次'
                : 'Automatically credited after sharing, once per person'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 付费后分享触发器 Hook
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { showModal, openModal, closeModal } = usePostPaymentShare();
 *
 *   return (
 *     <>
 *       <button onClick={openModal}>分享领免费次数</button>
 *       <PostPaymentShareModal
 *         isOpen={showModal}
 *         onClose={closeModal}
 *         type="bazi"
 *       />
 *     </>
 *   );
 * }
 * ```
 */
export function usePostPaymentShare() {
  const [showModal, setShowModal] = useState(false);

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  return {
    showModal,
    openModal,
    closeModal,
  };
}

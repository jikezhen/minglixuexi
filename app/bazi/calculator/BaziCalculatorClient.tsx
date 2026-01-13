'use client';

import { useState, useTransition, useEffect } from 'react';
import { ShareButtons } from '@/components/ShareButtons';
import { PostPaymentShareModal, usePostPaymentShare } from '@/components/PostPaymentShareModal';
import { getShareTemplate, generateOgImageUrl } from '@/lib/shareTemplates';

interface BaziResult {
  bazi: {
    year: string;
    month: string;
    day: string;
    hour: string;
  };
  wuxing: {
    [key: string]: number; // 金木水火土的数量
  };
  dayMaster: string;
  xiyongshen: string;
  jiebai: string;
  fortuneSummary: string;
}

export function BaziCalculatorClient() {
  const [isPending, startTransition] = useTransition();
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState<BaziResult | null>(null);
  const [userName, setUserName] = useState('神秘人');

  // 付费后分享弹窗
  const { showModal: showPostPaymentModal, openModal: openPostPaymentModal, closeModal: closePostPaymentModal } = usePostPaymentShare();

  // 表单状态
  const [formData, setFormData] = useState({
    year: new Date().getFullYear() - 30,
    month: 1,
    day: 1,
    hour: 12,
    minute: 0,
    gender: 'male',
    region: 'taiwan',
    name: '', // 可选的名字输入
  });

  // 动态更新页面 meta 标签（分享优化）
  useEffect(() => {
    if (showResult && result) {
      const template = getShareTemplate('bazi', {
        name: userName,
        score: '85分',
        highlight: '事業運超強',
        result: result.fortuneSummary,
      }, 'zh-TW');

      // 更新页面标题
      document.title = template.ogTitle;

      // 更新 meta 标签
      updateMetaTag('og:title', template.ogTitle);
      updateMetaTag('og:description', template.ogDescription);
      updateMetaTag('og:image', `${window.location.origin}/api/og?type=bazi&title=${encodeURIComponent(userName + '的八字命盤')}&score=85分&lang=zh-TW`);
      updateMetaTag('twitter:title', template.ogTitle);
      updateMetaTag('twitter:description', template.ogDescription);
      updateMetaTag('twitter:image', `${window.location.origin}/api/og?type=bazi&title=${encodeURIComponent(userName + '的八字命盤')}&score=85分&lang=zh-TW`);
    }
  }, [showResult, result, userName]);

  // 更新 meta 标签辅助函数
  const updateMetaTag = (property: string, content: string) => {
    let element = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement;
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute('property', property);
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  };

  // 处理付费后弹窗
  const handlePaymentSuccess = () => {
    openPostPaymentModal();
  };

  // 处理分享成功
  const handleShareSuccess = () => {
    // 这里可以添加逻辑，比如给用户额外免费次数
    console.log('分享成功，发放奖励');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1500));

      // 模拟结果数据
      const mockResult: BaziResult = {
        bazi: {
          year: '甲子',
          month: '丙寅',
          day: '戊辰',
          hour: '庚午',
        },
        wuxing: {
          金: 2,
          木: 3,
          水: 1,
          火: 2,
          土: 0,
        },
        dayMaster: '戊土',
        xiyongshen: '喜木火，忌金水',
        jiebai: '日主戊土生於春季，木旺土虛。性格穩重踏實，做事有耐心，但有時過於保守。',
        fortuneSummary: '整體運勢平穩向上。事業方面宜穩中求進，財運逐漸好轉，感情方面宜主動出击。建議多穿綠色、紅色衣物，可提升運勢。',
      };

      setResult(mockResult);
      setShowResult(true);
      // 设置用户名（用于分享）
      setUserName(formData.name || '神秘人');
    });
  };

  // 生成年份选项（前后100年）
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 150 }, (_, i) => currentYear - 100 + i);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-10 shadow-2xl">
        {/* 表单 */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 出生日期 */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              出生日期 <span className="text-red-400">*</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              {/* 年 */}
              <div className="relative">
                <select
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                  className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none"
                  required
                >
                  {years.map((year) => (
                    <option key={year} value={year} className="bg-slate-800">
                      {year}年
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  ▼
                </div>
              </div>

              {/* 月 */}
              <div className="relative">
                <select
                  value={formData.month}
                  onChange={(e) => setFormData({ ...formData, month: parseInt(e.target.value) })}
                  className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none"
                  required
                >
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={i + 1} className="bg-slate-800">
                      {i + 1}月
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  ▼
                </div>
              </div>

              {/* 日 */}
              <div className="relative">
                <select
                  value={formData.day}
                  onChange={(e) => setFormData({ ...formData, day: parseInt(e.target.value) })}
                  className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none"
                  required
                >
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1} className="bg-slate-800">
                      {i + 1}日
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  ▼
                </div>
              </div>
            </div>
          </div>

          {/* 出生时辰 */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              出生时辰 <span className="text-red-400">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {/* 时 */}
              <div className="relative">
                <select
                  value={formData.hour}
                  onChange={(e) => setFormData({ ...formData, hour: parseInt(e.target.value) })}
                  className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none"
                  required
                >
                  {Array.from({ length: 24 }, (_, i) => (
                    <option key={i} value={i} className="bg-slate-800">
                      {i.toString().padStart(2, '0')}时
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  ▼
                </div>
              </div>

              {/* 分 */}
              <div className="relative">
                <select
                  value={formData.minute}
                  onChange={(e) => setFormData({ ...formData, minute: parseInt(e.target.value) })}
                  className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none"
                  required
                >
                  {Array.from({ length: 60 }, (_, i) => (
                    <option key={i} value={i} className="bg-slate-800">
                      {i.toString().padStart(2, '0')}分
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  ▼
                </div>
              </div>
            </div>
            <p className="mt-2 text-xs text-gray-400">
              💡 提示：时辰越准确，排盘结果越精准
            </p>
          </div>

          {/* 性别 */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              性别 <span className="text-red-400">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, gender: 'male' })}
                className={`px-6 py-4 rounded-xl font-medium transition-all ${
                  formData.gender === 'male'
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                    : 'bg-white/10 text-gray-300 border border-white/20 hover:bg-white/20'
                }`}
              >
                👨 男
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, gender: 'female' })}
                className={`px-6 py-4 rounded-xl font-medium transition-all ${
                  formData.gender === 'female'
                    ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg'
                    : 'bg-white/10 text-gray-300 border border-white/20 hover:bg-white/20'
                }`}
              >
                👩 女
              </button>
            </div>
          </div>

          {/* 地区 */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              出生地區 <span className="text-red-400">*</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, region: 'taiwan' })}
                className={`px-4 py-4 rounded-xl font-medium transition-all text-sm ${
                  formData.region === 'taiwan'
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-gray-900 shadow-lg'
                    : 'bg-white/10 text-gray-300 border border-white/20 hover:bg-white/20'
                }`}
              >
                🇹🇼 台灣
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, region: 'hongkong' })}
                className={`px-4 py-4 rounded-xl font-medium transition-all text-sm ${
                  formData.region === 'hongkong'
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-gray-900 shadow-lg'
                    : 'bg-white/10 text-gray-300 border border-white/20 hover:bg-white/20'
                }`}
              >
                🇭🇰 香港
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, region: 'mainland' })}
                className={`px-4 py-4 rounded-xl font-medium transition-all text-sm ${
                  formData.region === 'mainland'
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-gray-900 shadow-lg'
                    : 'bg-white/10 text-gray-300 border border-white/20 hover:bg-white/20'
                }`}
              >
                🇨🇳 大陸
              </button>
            </div>
          </div>

          {/* 可选：名字输入（用于分享） */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              您的姓名 <span className="text-gray-500">（選填，分享時顯示）</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="例如：張小明"
              className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          {/* 提交按钮 */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full px-8 py-5 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-gray-900 font-bold text-lg rounded-xl hover:from-amber-600 hover:via-yellow-500 hover:to-amber-600 transition-all shadow-lg hover:shadow-amber-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                排盤中...
              </span>
            ) : (
              <>
                ✨ 免費排盤（30秒出結果）
              </>
            )}
          </button>
        </form>

        {/* 结果展示 */}
        {showResult && result && (
          <div className="mt-8 space-y-6 animate-slide-up">
            {/* 八字命盘 */}
            <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/30 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-amber-400 mb-4 text-center">您的八字命盤</h3>
              <div className="grid grid-cols-4 gap-3 text-center">
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-xs text-gray-400 mb-2">年柱</div>
                  <div className="text-2xl font-bold text-white">{result.bazi.year}</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-xs text-gray-400 mb-2">月柱</div>
                  <div className="text-2xl font-bold text-white">{result.bazi.month}</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-xs text-gray-400 mb-2">日柱</div>
                  <div className="text-2xl font-bold text-amber-400">{result.bazi.day}</div>
                  <div className="text-xs text-amber-300 mt-1">日主</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-xs text-gray-400 mb-2">时柱</div>
                  <div className="text-2xl font-bold text-white">{result.bazi.hour}</div>
                </div>
              </div>
            </div>

            {/* 五行分析 */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">五行分析</h3>
              <div className="grid grid-cols-5 gap-3">
                {Object.entries(result.wuxing).map(([name, count]) => {
                  const colors = {
                    金: 'from-gray-400 to-gray-500',
                    木: 'from-green-400 to-green-500',
                    水: 'from-blue-400 to-blue-500',
                    火: 'from-red-400 to-red-500',
                    土: 'from-yellow-600 to-yellow-700',
                  };
                  const hasColor = count > 0;
                  return (
                    <div key={name} className="text-center">
                      <div className={`w-full aspect-square rounded-xl bg-gradient-to-br ${colors[name as keyof typeof colors]} ${hasColor ? 'opacity-100' : 'opacity-20'} flex items-center justify-center mb-2`}>
                        <span className="text-2xl font-bold text-white">{count}</span>
                      </div>
                      <div className="text-sm text-gray-400">{name}</div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 p-4 bg-white/5 rounded-xl">
                <p className="text-gray-300 text-sm">
                  <span className="text-amber-400 font-medium">日主：</span>
                  {result.dayMaster} ·
                  <span className="text-amber-400 font-medium ml-2">喜用神：</span>
                  {result.xiyongshen}
                </p>
              </div>
            </div>

            {/* AI解读 */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span>🤖</span> AI 基礎解讀
              </h3>
              <div className="space-y-4 text-gray-300">
                <div className="p-4 bg-white/5 rounded-xl">
                  <p className="text-sm leading-relaxed">{result.jiebai}</p>
                </div>
                <div className="p-4 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 rounded-xl border border-amber-500/20">
                  <p className="text-sm leading-relaxed">{result.fortuneSummary}</p>
                </div>
              </div>
            </div>

            {/* 付费解锁CTA */}
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl p-6 text-center">
              <h3 className="text-xl font-bold text-white mb-2">🔮 解鎖完整運勢報告</h3>
              <p className="text-gray-300 text-sm mb-4">
                查看您的大運流年分析、事業財運詳解、婚姻情感預測
              </p>
              <button
                onClick={handlePaymentSuccess}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg"
              >
                立即解鎖（NT$99）
              </button>
              <p className="text-xs text-gray-400 mt-3">
                已有 1,267 人解鎖了完整報告
              </p>
            </div>

            {/* 分享按钮组（病毒传播） */}
            <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4 text-center flex items-center justify-center gap-2">
                <span>🎁</span>
                分享您的命盤結果
              </h3>
              <ShareButtons
                type="bazi"
                data={{
                  name: userName,
                  score: '85分',
                  highlight: '事業運超強',
                  result: result.fortuneSummary,
                }}
                lang="zh-TW"
                showInvite
              />
            </div>
          </div>
        )}
      </div>

      {/* 付费后分享弹窗 */}
      <PostPaymentShareModal
        isOpen={showPostPaymentModal}
        onClose={closePostPaymentModal}
        type="bazi"
        data={{
          name: userName,
          score: '85分',
          highlight: '事業運超強',
          result: result?.fortuneSummary,
        }}
        lang="zh-TW"
        onShareSuccess={handleShareSuccess}
      />
    </div>
  );
}

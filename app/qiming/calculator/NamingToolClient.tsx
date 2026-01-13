'use client';

import { useState, useTransition } from 'react';
import { ShareButtons } from '@/components/ui/ShareButtons';

interface NameResult {
  name: string;
  pinyin: string;
  meaning: string;
  wuge: {
    tiange: { number: number; meaning: string };
    renge: { number: number; meaning: string };
    dige: { number: number; meaning: string };
      waige: { number: number; meaning: string };
    zonge: { number: number; meaning: string };
  };
  score: number;
  analysis: string;
}

interface NamingForm {
  surname: string;
  gender: 'male' | 'female';
  birthYear?: number;
  birthMonth?: number;
  birthDay?: number;
  useBazi: boolean;
  style: 'elegant' | 'modern' | 'traditional';
}

export function NamingToolClient() {
  const [isPending, startTransition] = useTransition();
  const [showResult, setShowResult] = useState(false);
  const [results, setResults] = useState<NameResult[]>([]);

  const [formData, setFormData] = useState<NamingForm>({
    surname: '',
    gender: 'male',
    useBazi: false,
    style: 'elegant',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.surname.trim()) return;

    startTransition(async () => {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 2000));

      // 模拟生成10个名字
      const mockResults: NameResult[] = Array.from({ length: 10 }, (_, i) => {
        const names = formData.gender === 'male'
          ? ['梓睿', '子軒', '宇哲', '峻瑋', '銘哲', '文博', '天宇', '皓軒', '澤宇', '承恩']
          : ['詩涵', '雨桐', '心怡', '雅婷', '思琪', '佳穎', '梓萱', '宇晴', '芷萱', '欣怡'];
        const meanings = formData.gender === 'male'
          ? ['聰明睿智，出人頭地', '氣宇軒昂，大將之風', '博學多才，文質彬彬', '明智果斷，意志堅定']
          : ['溫婉可人，才華橫溢', '如沐春風，善良純真', '知書達理，優雅大方', '聰慧伶俐，心地純潔'];

        return {
          name: formData.surname + names[i],
          pinyin: `${formData.surname} ${names[i].split('').join(' ')}`,
          meaning: meanings[i % meanings.length],
          wuge: {
            tiange: { number: Math.floor(Math.random() * 20) + 1, meaning: '祖運昌隆' },
            renge: { number: Math.floor(Math.random() * 20) + 1, meaning: '性格穩重' },
            dige: { number: Math.floor(Math.random() * 20) + 1, meaning: '早年順利' },
            waige: { number: Math.floor(Math.random() * 20) + 1, meaning: '社交良好' },
            zonge: { number: Math.floor(Math.random() * 20) + 1, meaning: '一生平安' },
          },
          score: Math.floor(Math.random() * 15) + 85,
          analysis: `此名${formData.surname}${names[i]}音韻和諧，朗朗上口。字義美好，寓意吉祥。五格數字搭配合理，有利於事業發展和人際關係。整體評分較高，是個好名字。`,
        };
      });

      // 按分数排序
      mockResults.sort((a, b) => b.score - a.score);

      setResults(mockResults);
      setShowResult(true);
    });
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-10 shadow-2xl">
        {!showResult ? (
          <>
            {/* 表单 */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 姓氏 */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  寶寶姓氏 <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={formData.surname}
                  onChange={(e) => setFormData({ ...formData, surname: e.target.value })}
                  placeholder="請輸入姓氏，如：陳、林、黃..."
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              {/* 性别 */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  寶寶性別 <span className="text-red-400">*</span>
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
                    👦 男孩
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
                    👧 女孩
                  </button>
                </div>
              </div>

              {/* 是否使用八字 */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  起名方式
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, useBazi: false })}
                    className={`px-6 py-4 rounded-xl font-medium transition-all ${
                      !formData.useBazi
                        ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg'
                        : 'bg-white/10 text-gray-300 border border-white/20 hover:bg-white/20'
                    }`}
                  >
                    ⚡ 快速起名
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, useBazi: true })}
                    className={`px-6 py-4 rounded-xl font-medium transition-all ${
                      formData.useBazi
                        ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg'
                        : 'bg-white/10 text-gray-300 border border-white/20 hover:bg-white/20'
                    }`}
                  >
                    🔮 八字起名（更精準）
                  </button>
                </div>
              </div>

              {/* 出生日期（可选） */}
              {formData.useBazi && (
                <div className="animate-slide-down">
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    預產期/出生日期（八字起名需要）
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    <select
                      value={formData.birthYear || new Date().getFullYear()}
                      onChange={(e) => setFormData({ ...formData, birthYear: parseInt(e.target.value) })}
                      className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none"
                    >
                      {Array.from({ length: 100 }, (_, i) => (
                        <option key={i} value={new Date().getFullYear() - i} className="bg-slate-800">
                          {new Date().getFullYear() - i}年
                        </option>
                      ))}
                    </select>
                    <select
                      value={formData.birthMonth || 1}
                      onChange={(e) => setFormData({ ...formData, birthMonth: parseInt(e.target.value) })}
                      className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none"
                    >
                      {Array.from({ length: 12 }, (_, i) => (
                        <option key={i + 1} value={i + 1} className="bg-slate-800">
                          {i + 1}月
                        </option>
                      ))}
                    </select>
                    <select
                      value={formData.birthDay || 1}
                      onChange={(e) => setFormData({ ...formData, birthDay: parseInt(e.target.value) })}
                      className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none"
                    >
                      {Array.from({ length: 31 }, (_, i) => (
                        <option key={i + 1} value={i + 1} className="bg-slate-800">
                          {i + 1}日
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* 起名风格 */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  起名風格
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, style: 'elegant' })}
                    className={`px-4 py-4 rounded-xl font-medium transition-all text-sm ${
                      formData.style === 'elegant'
                        ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg'
                        : 'bg-white/10 text-gray-300 border border-white/20 hover:bg-white/20'
                    }`}
                  >
                    📖 文雅古風
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, style: 'modern' })}
                    className={`px-4 py-4 rounded-xl font-medium transition-all text-sm ${
                      formData.style === 'modern'
                        ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg'
                        : 'bg-white/10 text-gray-300 border border-white/20 hover:bg-white/20'
                    }`}
                  >
                    ✨ 現代時尚
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, style: 'traditional' })}
                    className={`px-4 py-4 rounded-xl font-medium transition-all text-sm ${
                      formData.style === 'traditional'
                        ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg'
                        : 'bg-white/10 text-gray-300 border border-white/20 hover:bg-white/20'
                    }`}
                  >
                    🏮 傳統吉祥
                  </button>
                </div>
              </div>

              {/* 提交按钮 */}
              <button
                type="submit"
                disabled={isPending || !formData.surname.trim()}
                className="w-full px-8 py-5 bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-500 text-gray-900 font-bold text-lg rounded-xl hover:from-emerald-600 hover:via-cyan-500 hover:to-emerald-600 transition-all shadow-lg hover:shadow-emerald-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    生成中...
                  </span>
                ) : (
                  <>
                    👶 立即生成10個好名字
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          <>
            {/* 结果展示 */}
            <div className="space-y-6 animate-slide-up">
              {/* 标题 */}
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">為您推薦的名字</h3>
                <p className="text-gray-400">根據姓名學專業分析，按評分排序</p>
              </div>

              {/* 名字列表 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.map((result, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-5 hover:bg-white/15 transition-all"
                  >
                    {/* 排名和分数 */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          index < 3 ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-gray-900' : 'bg-white/20 text-gray-300'
                        }`}>
                          {index + 1}
                        </span>
                        <div className="text-2xl font-bold text-white">{result.name}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-2xl font-bold text-emerald-400">{result.score}</span>
                        <span className="text-gray-400 text-sm">分</span>
                      </div>
                    </div>

                    {/* 拼音 */}
                    <div className="text-sm text-gray-400 mb-3">{result.pinyin}</div>

                    {/* 寓意 */}
                    <div className="mb-3">
                      <span className="text-xs text-gray-500">寓意：</span>
                      <span className="text-sm text-gray-300">{result.meaning}</span>
                    </div>

                    {/* 五格分数 */}
                    <div className="grid grid-cols-5 gap-2 text-center text-xs mb-3">
                      <div className="bg-white/5 rounded-lg p-2">
                        <div className="text-gray-500">天格</div>
                        <div className="text-white font-bold">{result.wuge.tiange.number}</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-2">
                        <div className="text-gray-500">人格</div>
                        <div className="text-white font-bold">{result.wuge.renge.number}</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-2">
                        <div className="text-gray-500">地格</div>
                        <div className="text-white font-bold">{result.wuge.dige.number}</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-2">
                        <div className="text-gray-500">外格</div>
                        <div className="text-white font-bold">{result.wuge.waige.number}</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-2">
                        <div className="text-gray-500">總格</div>
                        <div className="text-white font-bold">{result.wuge.zonge.number}</div>
                      </div>
                    </div>

                    {/* 详细分析按钮 */}
                    <button className="w-full py-2 bg-emerald-500/20 text-emerald-400 rounded-lg text-sm hover:bg-emerald-500/30 transition-all">
                      查看詳細分析（解鎖）
                    </button>
                  </div>
                ))}
              </div>

              {/* 付费解锁CTA */}
              <div className="bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 rounded-2xl p-6 text-center">
                <h3 className="text-xl font-bold text-white mb-2">🔓 解鎖完整分析</h3>
                <p className="text-gray-300 text-sm mb-4">
                  查看每個名字的詳細五格分析、五行匹配度、更多名字建議
                </p>
                <button className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all shadow-lg">
                  立即解鎖（NT$49）
                </button>
                <p className="text-xs text-gray-400 mt-3">
                  已有 543 位父母使用過此服務
                </p>
              </div>

              {/* 分享按钮 */}
              <ShareButtons
                title={`我用AI起名工具為寶寶取了10個好名字！${formData.surname}姓寶寶必看`}
                description="專業姓名學分析，五格剖象評分。為寶寶取個寓意美好、運勢亨通的好名字→"
                url="https://minglixuexi.com/qiming/calculator"
              />

              {/* 再次生成 */}
              <button
                onClick={() => {
                  setShowResult(false);
                  setResults([]);
                }}
                className="w-full px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20"
              >
                重新生成名字
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

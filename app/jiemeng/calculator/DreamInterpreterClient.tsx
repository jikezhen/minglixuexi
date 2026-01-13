'use client';

import { useState, useTransition } from 'react';
import { ShareButtons } from '@/components/ui/ShareButtons';

interface DreamResult {
  summary: string;
  psychology: string;
  symbolism: string;
  fortune: string;
  advice: string;
  ogTitle: string;
}

export function DreamInterpreterClient() {
  const [isPending, startTransition] = useTransition();
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState<DreamResult | null>(null);
  const [dreamText, setDreamText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dreamText.trim()) return;

    startTransition(async () => {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 2000));

      // 模拟结果数据
      const mockResult: DreamResult = {
        summary: '您的夢境反映了近期內心的焦慮與期待，同時也暗示著即將到來的變化與轉機。',
        psychology: '從心理學角度來看，這個夢境反映了您潛意識中對未知的恐懼和對變化的期待。夢中的場景象徵著您正在經歷或即將面臨的重要轉折點，這可能與工作、感情或人生方向有關。您的情緒反應顯示出內心的矛盾，既渴望改變又恐懼不確定性。',
        symbolism: '夢境中的主要元素具有象徵意義：\n• 場景變化代表生活轉變\n• 人物互動反映人際關係\n• 情緒感受暗示內心狀態\n• 特殊物品象徵機會或挑戰\n\n這些符號共同指向一個主題：您正處於人生的重要關口，需要做出選擇或改變。',
        fortune: '從命理學角度分析，此夢象顯示您近期運勢呈上升趨勢，但需注意把握時機。夢境暗示著未來1-3個月內可能出現重要轉機，特別是在事業和財運方面。建議保持警覺，抓住機遇，同時謹慎行事，避免魯莽決策。',
        advice: '1. 保持開放心態，擁抱即將到來的變化\n2. 做好準備，把握可能出現的機會\n3. 多聽取他人意見，但相信自己的直覺\n4. 注意身心健康，保持良好作息\n5. 記錄後續夢境，關注是否有相關訊息',
        ogTitle: `周公解夢：我夢見${dreamText.slice(0, 10)}，原來預示著變化與轉機`,
      };

      setResult(mockResult);
      setShowResult(true);
    });
  };

  const exampleDreams = [
    '我夢見自己被一條大蛇追趕，非常害怕',
    '夢見牙齦流血，牙齒一顆顆掉下來',
    '夢見自己懷孕了，肚子很大',
    '夢見去世的奶奶回來跟我說話',
    '夢見發大水，水淹到房子的半層',
    '夢見撿到很多錢，但是後來又不見了',
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-10 shadow-2xl">
        {/* 表单 */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 梦境输入 */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              請詳細描述您的夢境內容 <span className="text-red-400">*</span>
            </label>
            <textarea
              value={dreamText}
              onChange={(e) => setDreamText(e.target.value)}
              placeholder="請描述您夢見的內容，包括：&#10;• 夢中的人物（誰？）&#10;• 夢中的場景（在哪裡？）&#10;• 發生的事情（做了什麼？）&#10;• 您的感受（開心、害怕、興奮？）&#10;&#10;例如：我夢見自己走在黑暗的森林裡，突然出現一隻發光的蝴蝶引導我前行..."
              className="w-full h-48 px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              required
            />
          </div>

          {/* 快速选择 */}
          <div>
            <div className="block text-sm font-medium text-gray-300 mb-3">
              或選擇常見夢境示例
            </div>
            <div className="flex flex-wrap gap-2">
              {exampleDreams.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setDreamText(example)}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/10 hover:border-purple-500/50 transition-all"
                >
                  {example.slice(0, 15)}...
                </button>
              ))}
            </div>
          </div>

          {/* 提交按钮 */}
          <button
            type="submit"
            disabled={isPending || !dreamText.trim()}
            className="w-full px-8 py-5 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 text-white font-bold text-lg rounded-xl hover:from-purple-600 hover:via-pink-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                解讀中...
              </span>
            ) : (
              <>
                🌙 立即解夢（AI分析）
              </>
            )}
          </button>
        </form>

        {/* 结果展示 */}
        {showResult && result && (
          <div className="mt-8 space-y-6 animate-slide-up">
            {/* 解读标题 */}
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl p-6 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">🔮 夢境解讀結果</h3>
              <p className="text-gray-300">{result.summary}</p>
            </div>

            {/* 心理学分析 */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span>🧠</span> 心理學分析
              </h4>
              <p className="text-gray-300 leading-relaxed">{result.psychology}</p>
            </div>

            {/* 象征意义 */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span>🎭</span> 象徵意義
              </h4>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">{result.symbolism}</p>
            </div>

            {/* 运势分析（免费版简化） */}
            <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/20 rounded-2xl p-6">
              <h4 className="text-lg font-bold text-amber-400 mb-4 flex items-center gap-2">
                <span>⭐</span> 運勢提示（簡略版）
              </h4>
              <p className="text-gray-300 leading-relaxed">{result.fortune}</p>
            </div>

            {/* 建议 */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span>💡</span> 給您的建議
              </h4>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">{result.advice}</p>
            </div>

            {/* 付费解锁CTA */}
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl p-6 text-center">
              <h3 className="text-xl font-bold text-white mb-2">🔮 解鎖詳細分析</h3>
              <p className="text-gray-300 text-sm mb-4">
                獲取完整的風水建議、開運方法、未來3個月運勢詳解
              </p>
              <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg">
                立即解鎖（NT$49）
              </button>
              <p className="text-xs text-gray-400 mt-3">
                已有 892 人解鎖了詳細分析
              </p>
            </div>

            {/* 分享按钮 */}
            <ShareButtons
              title={result.ogTitle}
              description="我剛用AI周公解夢分析了我的夢境，準確度驚人！你也來試試→"
              url="https://minglixuexi.com/jiemeng/calculator"
            />

            {/* 再次解梦 */}
            <button
              onClick={() => {
                setShowResult(false);
                setResult(null);
                setDreamText('');
              }}
              className="w-full px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20"
            >
              解析另一個夢境
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

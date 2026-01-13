'use client';

import { useState, useTransition } from 'react';
import { ShareButtons } from '@/components/ui/ShareButtons';

interface FortuneResult {
  name: string;
  type: 'zodiac' | 'shengxiao';
  date: string;
  overall: number;
  stars: {
    career: number;
    wealth: number;
    love: number;
    health: number;
  };
  summary: string;
  career: string;
  wealth: string;
  love: string;
  health: string;
  lucky: {
    color: string;
    number: number[];
    direction: string;
    time: string;
  };
  advice: string[];
}

const ZODIAC_SIGNS = [
  { id: 'zodiac-白羊', name: '白羊座', emoji: '♈' },
  { id: 'zodiac-金牛', name: '金牛座', emoji: '♉' },
  { id: 'zodiac-雙子', name: '雙子座', emoji: '♊' },
  { id: 'zodiac-巨蟹', name: '巨蟹座', emoji: '♋' },
  { id: 'zodiac-獅子', name: '獅子座', emoji: '♌' },
  { id: 'zodiac-處女', name: '處女座', emoji: '♍' },
  { id: 'zodiac-天秤', name: '天秤座', emoji: '♎' },
  { id: 'zodiac-天蠍', name: '天蠍座', emoji: '♏' },
  { id: 'zodiac-射手', name: '射手座', emoji: '♐' },
  { id: 'zodiac-摩羯', name: '摩羯座', emoji: '♑' },
  { id: 'zodiac-水瓶', name: '水瓶座', emoji: '♒' },
  { id: 'zodiac-雙魚', name: '雙魚座', emoji: '♓' },
];

const SHENGXIAO_SIGNS = [
  { id: 'shengxiao-鼠', name: '鼠', emoji: '🐀' },
  { id: 'shengxiao-牛', name: '牛', emoji: '🐂' },
  { id: 'shengxiao-虎', name: '虎', emoji: '🐯' },
  { id: 'shengxiao-兔', name: '兔', emoji: '🐰' },
  { id: 'shengxiao-龍', name: '龍', emoji: '🐲' },
  { id: 'shengxiao-蛇', name: '蛇', emoji: '🐍' },
  { id: 'shengxiao-馬', name: '馬', emoji: '🐴' },
  { id: 'shengxiao-羊', name: '羊', emoji: '🐐' },
  { id: 'shengxiao-猴', name: '猴', emoji: '🐵' },
  { id: 'shengxiao-雞', name: '雞', emoji: '🐔' },
  { id: 'shengxiao-狗', name: '狗', emoji: '🐕' },
  { id: 'shengxiao-豬', name: '豬', emoji: '🐖' },
];

export function DailyFortuneClient() {
  const [isPending, startTransition] = useTransition();
  const [selectedSign, setSelectedSign] = useState<string>('');
  const [result, setResult] = useState<FortuneResult | null>(null);

  const handleCheck = () => {
    if (!selectedSign) return;

    startTransition(async () => {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000));

      const signData = [...ZODIAC_SIGNS, ...SHENGXIAO_SIGNS].find(s => s.id === selectedSign);
      if (!signData) return;

      const type = selectedSign.startsWith('zodiac-') ? 'zodiac' : 'shengxiao';
      const today = new Date().toLocaleDateString('zh-TW', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

      // 模拟运势数据
      const mockResult: FortuneResult = {
        name: signData.name,
        type,
        date: today,
        overall: Math.floor(Math.random() * 30) + 70,
        stars: {
          career: Math.floor(Math.random() * 3) + 3,
          wealth: Math.floor(Math.random() * 3) + 3,
          love: Math.floor(Math.random() * 3) + 3,
          health: Math.floor(Math.random() * 3) + 3,
        },
        summary: `今日${signData.name}運勢平穩向上。事業方面有小的突破機會，財運穩定，感情方面宜多溝通，健康狀態良好。把握今日的機遇，勇敢前進！`,
        career: '工作方面進展順利，可能收到好消息或新的機遇。與同事合作愉快，能夠完成重要任務。適合推進之前擱置的計畫。',
        wealth: '財運穩定上升，有小筆意外收入。投資方面適合穩健理財，不宜冒險。購物方面適合購買實用物品，避免衝動消費。',
        love: '感情方面和諧愉快，單身者有機遇遇到有趣的人。有伴侶者適合安排約會，增加浪漫氛圍。多溝通表達，讓感情升溫。',
        health: '健康狀態良好，精力充沛。適合適度運動，保持良好作息。注意飲食均衡，避免過度油膩。心情愉悅，整體狀態不錯。',
        lucky: {
          color: ['紫色', '金色', '白色', '紅色'][Math.floor(Math.random() * 4)],
          number: [3, 6, 8, 9].sort(() => Math.random() - 0.5).slice(0, 2),
          direction: ['東方', '南方', '西方', '北方'][Math.floor(Math.random() * 4)],
          time: ['上午9-11點', '下午2-4點', '傍晚5-7點'][Math.floor(Math.random() * 3)],
        },
        advice: [
          '把握今日的好運氣，勇敢推進計畫',
          '多與人交流，可能有意外收穫',
          '保持樂觀心態，好運自然來',
          '適當休息，保持良好狀態',
        ],
      };

      setResult(mockResult);
    });
  };

  const renderStars = (count: number) => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={i < count ? 'text-yellow-400' : 'text-gray-600'}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-10 shadow-2xl">
        {/* 选择星座/生肖 */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-300 mb-3">
            選擇您的星座或生肖
          </label>
          <div className="grid grid-cols-2 gap-4">
            <select
              value={selectedSign}
              onChange={(e) => setSelectedSign(e.target.value)}
              className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-violet-500 appearance-none cursor-pointer"
            >
              <option value="" className="bg-slate-800">
                選擇星座...
              </option>
              <optgroup label="12星座" className="bg-slate-800 text-violet-400">
                {ZODIAC_SIGNS.map((sign) => (
                  <option key={sign.id} value={sign.id} className="bg-slate-800">
                    {sign.emoji} {sign.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="12生肖" className="bg-slate-800 text-fuchsia-400">
                {SHENGXIAO_SIGNS.map((sign) => (
                  <option key={sign.id} value={sign.id} className="bg-slate-800">
                    {sign.emoji} {sign.name}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
        </div>

        {/* 查询按钮 */}
        <button
          onClick={handleCheck}
          disabled={isPending || !selectedSign}
          className="w-full px-8 py-5 bg-gradient-to-r from-violet-500 via-fuchsia-400 to-violet-500 text-white font-bold text-lg rounded-xl hover:from-violet-600 hover:via-fuchsia-500 hover:to-violet-600 transition-all shadow-lg hover:shadow-violet-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              查詢中...
            </span>
          ) : (
            <>
              ✨ 查詢今日運勢
            </>
          )}
        </button>

        {/* 结果展示 */}
        {result && (
          <div className="mt-8 space-y-6 animate-slide-up">
            {/* 标题和总体评分 */}
            <div className="bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 border border-violet-500/30 rounded-2xl p-6 text-center">
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="text-4xl">{result.type === 'zodiac' ? '⭐' : '🐲'}</span>
                <div>
                  <h3 className="text-2xl font-bold text-white">{result.name}今日運勢</h3>
                  <p className="text-sm text-gray-400">{result.date}</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-5xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  {result.overall}
                </span>
                <span className="text-xl text-gray-300">分</span>
              </div>
              <p className="text-gray-300 mt-3">{result.summary}</p>
            </div>

            {/* 各项运势 */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
              <h4 className="text-lg font-bold text-white mb-4">各項運勢評分</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <span className="text-gray-300">事業運</span>
                  {renderStars(result.stars.career)}
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <span className="text-gray-300">財運</span>
                  {renderStars(result.stars.wealth)}
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <span className="text-gray-300">愛情運</span>
                  {renderStars(result.stars.love)}
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <span className="text-gray-300">健康運</span>
                  {renderStars(result.stars.health)}
                </div>
              </div>
            </div>

            {/* 详细运势 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-5">
                <h5 className="font-bold text-white mb-2 flex items-center gap-2">
                  <span>💼</span> 事業運
                </h5>
                <p className="text-sm text-gray-300">{result.career}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-5">
                <h5 className="font-bold text-white mb-2 flex items-center gap-2">
                  <span>💰</span> 財運
                </h5>
                <p className="text-sm text-gray-300">{result.wealth}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-5">
                <h5 className="font-bold text-white mb-2 flex items-center gap-2">
                  <span>💕</span> 愛情運
                </h5>
                <p className="text-sm text-gray-300">{result.love}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-5">
                <h5 className="font-bold text-white mb-2 flex items-center gap-2">
                  <span>🏥</span> 健康運
                </h5>
                <p className="text-sm text-gray-300">{result.health}</p>
              </div>
            </div>

            {/* 幸运元素 */}
            <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/20 rounded-2xl p-6">
              <h4 className="text-lg font-bold text-amber-400 mb-4 text-center">🍀 幸運元素</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-white/5 rounded-xl">
                  <div className="text-xs text-gray-400 mb-1">幸運顏色</div>
                  <div className="text-white font-medium">{result.lucky.color}</div>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-xl">
                  <div className="text-xs text-gray-400 mb-1">幸運數字</div>
                  <div className="text-white font-medium">{result.lucky.number.join('、')}</div>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-xl">
                  <div className="text-xs text-gray-400 mb-1">幸運方位</div>
                  <div className="text-white font-medium">{result.lucky.direction}</div>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-xl">
                  <div className="text-xs text-gray-400 mb-1">幸運時段</div>
                  <div className="text-white font-medium">{result.lucky.time}</div>
                </div>
              </div>
            </div>

            {/* 今日建议 */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
              <h4 className="text-lg font-bold text-white mb-4">💡 今日建議</h4>
              <ul className="space-y-2">
                {result.advice.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-300 text-sm">
                    <span className="text-violet-400 mt-1">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 分享 */}
            <ShareButtons
              title={`我是${result.name}，今日運勢${result.overall}分！快來查查你的運勢→`}
              description="每日運勢查詢，12星座12生肖今日運勢全面解析"
              url="https://minglixuexi.com/daily"
            />

            {/* 再查一次 */}
            <button
              onClick={() => {
                setResult(null);
                setSelectedSign('');
              }}
              className="w-full px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20"
            >
              查詢其他星座/生肖
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

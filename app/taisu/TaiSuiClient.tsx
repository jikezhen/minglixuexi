'use client';

import { useState } from 'react';
import { ShareButtons } from '@/components/ui/ShareButtons';

interface TaiSuiResult {
  zodiac: string;
  type: string;
  severity: 'none' | 'mild' | 'moderate' | 'severe';
  description: string;
  effects: string[];
  remedies: string[];
  luckyColor: string;
  luckyNumber: number;
  luckyDirection: string;
}

const ZODIACS = ['鼠', '牛', '虎', '兔', '龍', '蛇', '馬', '羊', '猴', '雞', '狗', '豬'];

const TAI_SUI_DATA: Record<string, TaiSuiResult> = {
  馬: {
    zodiac: '馬',
    type: '值太歲（本命年）',
    severity: 'severe',
    description: '2026年丙午年，您屬馬，正值本命年（值太歲）。這是犯太歲最嚴重的一種，全年運勢波動較大，需要特別小心謹慎。',
    effects: [
      '事業方面容易遇到阻礙，升職困難，需防小人',
      '財運不佳，易有破財，不宜大額投資',
      '感情方面容易爭吵，需多溝通理解',
      '健康方面需注意，小病不斷，避免危險運動',
      '情緒容易焦慮不安，需保持平和心態',
    ],
    remedies: [
      '年初到太歲廟拜太歲，祈求平安',
      '佩戴開光太歲符或本命佛',
      '全年穿紅色內衣、紅襪子、紅腰帶',
      '避免參加喪事，避免見屍體',
      '多做善事，積累福報',
      '保持謙遜，避免與人發生衝突',
      '注意身體健康，定期體檢',
      '不宜做重大決策，如創業、大額投資等',
    ],
    luckyColor: '紅色、金色',
    luckyNumber: 6,
    luckyDirection: '南方',
  },
  鼠: {
    zodiac: '鼠',
    type: '沖太歲',
    severity: 'severe',
    description: '2026年丙午年，子午相沖，您屬鼠，正值沖太歲。沖太歲是犯太歲第二嚴重的，運勢會有較大波動，需要格外小心。',
    effects: [
      '事業變動較大，可能換工作或崗位調整',
      '財運不穩定，有得有失，需謹慎理財',
      '感情容易發生變化，單身者有機遇',
      '健康需注意，避免熬夜過度勞累',
      '人際關係容易出現矛盾',
    ],
    remedies: [
      '拜太歲，化解沖撞',
      '佩戴牛或豬的生肖飾品（三合）',
      '多做善事，改善人際關係',
      '保持平和，避免與人爭執',
      '財運方面宜穩健，不宜冒險',
      '感情方面需經營，多溝通',
      '注意交通安全，出行需小心',
      '居家風水可增加土屬性物品',
    ],
    luckyColor: '白色、金色',
    luckyNumber: 8,
    luckyDirection: '北方、西南',
  },
  牛: {
    zodiac: '牛',
    type: '害太歲',
    severity: 'moderate',
    description: '2026年丙午年，丑午相害，您屬牛，正值害太歲。害太歲程度中等，主要影響人際關係和感情方面。',
    effects: [
      '人際關係容易出現問題，需小心小人',
      '感情方面容易產生誤會爭吵',
      '事業運勢平穩，但需注意人際',
      '財運一般，沒有大的起伏',
      '健康方面需注意消化系統',
    ],
    remedies: [
      '拜太歲，祈求平安',
      '佩戴雞或蛇的生肖飾品（三合）',
      '注意人際交往，多聽少說',
      '感情經營需耐心，避免衝動',
      '工作認真，避免犯小人',
      '可多做善事，改善人際',
      '保持樂觀心態，避免過度擔憂',
      '家居風水可增加金屬物品',
    ],
    luckyColor: '黃色、棕色',
    luckyNumber: 5,
    luckyDirection: '東北、西南',
  },
  羊: {
    zodiac: '羊',
    type: '刑太歲',
    severity: 'moderate',
    description: '2026年丙午年，午午相刑（自刑），您屬羊，正值刑太歲。刑太歲主要是內心糾結，容易自己給自己壓力。',
    effects: [
      '內心容易焦慮不安，自我壓力大',
      '容易想太多，影響決策',
      '事業方面進展較慢',
      '財運平平，沒有大的機遇',
      '感情容易敏感多疑',
    ],
    remedies: [
      '拜太歲，釋放內心壓力',
      '佩戴豬或兔的生肖飾品（三合）',
      '保持樂觀，多與人交流',
      '避免過度思考，順其自然',
      '可多運動，釋放壓力',
      '學習冥想或瑜伽，平靜心靈',
      '給自己設定小目標，增加成就感',
      '家居風水可增加木屬性物品',
    ],
    luckyColor: '綠色、青色',
    luckyNumber: 3,
    luckyDirection: '東北',
  },
};

export function TaiSuiClient() {
  const [selectedZodiac, setSelectedZodiac] = useState<string>('');
  const [result, setResult] = useState<TaiSuiResult | null>(null);

  const handleCheck = () => {
    if (!selectedZodiac) return;

    // 获取对应生肖的太岁结果
    const zodiacResult = TAI_SUI_DATA[selectedZodiac];

    if (zodiacResult) {
      setResult(zodiacResult);
    } else {
      // 不犯太岁的生肖
      setResult({
        zodiac: selectedZodiac,
        type: '無犯太歲',
        severity: 'none',
        description: `2026年丙午年，您屬${selectedZodiac}，不犯太歲！恭喜您，整體運勢平穩向上，是把握機遇、提升自己的好時機。`,
        effects: [
          '事業運勢良好，有升職機會',
          '財運穩定上升，適合理財投資',
          '感情和諧，適合發展關係',
          '健康狀態良好，精力充沛',
          '人際關係順利，多得貴人幫助',
        ],
        remedies: [
          '把握機遇，勇於挑戰',
          '持續學習，提升自我',
          '保持良好習慣，再接再厲',
          '可适度投資，把握財運',
          '感情方面可主動出擊',
          '維護人際關係，廣結善緣',
          '注意工作與休息平衡',
          '可做善事，累積更多福報',
        ],
        luckyColor: '根據生肖五行而定',
        luckyNumber: 9,
        luckyDirection: '根據個人命盤而定',
      });
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe': return 'from-red-500 to-orange-500';
      case 'moderate': return 'from-yellow-500 to-amber-500';
      case 'mild': return 'from-green-500 to-emerald-500';
      default: return 'from-emerald-500 to-teal-500';
    }
  };

  const getSeverityText = (severity: string) => {
    switch (severity) {
      case 'severe': return '需特別注意';
      case 'moderate': return '需要留心';
      case 'mild': return '影響較小';
      default: return '運勢良好';
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-10 shadow-2xl">
        {/* 生肖选择 */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-white mb-4 text-center">選擇您的生肖</h3>
          <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
            {ZODIACS.map((zodiac) => {
              const zodiacEmojis: Record<string, string> = {
                鼠: '🐀', 牛: '🐂', 虎: '🐯', 兔: '🐰',
                龍: '🐲', 蛇: '🐍', 馬: '🐴', 羊: '🐐',
                猴: '🐵', 雞: '🐔', 狗: '🐕', 豬: '🐖',
              };

              const isSelected = selectedZodiac === zodiac;
              const isTaisui = TAI_SUI_DATA[zodiac] !== undefined;

              return (
                <button
                  key={zodiac}
                  onClick={() => setSelectedZodiac(zodiac)}
                  className={`relative aspect-square rounded-xl font-bold transition-all ${
                    isSelected
                      ? 'bg-gradient-to-br from-red-500 to-orange-500 text-white shadow-lg scale-105'
                      : isTaisui
                      ? 'bg-red-500/20 text-gray-300 border border-red-500/30 hover:bg-red-500/30'
                      : 'bg-emerald-500/20 text-gray-300 border border-emerald-500/30 hover:bg-emerald-500/30'
                  }`}
                >
                  <div className="text-3xl mb-1">{zodiacEmojis[zodiac]}</div>
                  <div className="text-sm">{zodiac}</div>
                  {isTaisui && !isSelected && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center">
                      ⚠️
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 查询按钮 */}
        <button
          onClick={handleCheck}
          disabled={!selectedZodiac}
          className="w-full px-8 py-5 bg-gradient-to-r from-red-500 via-orange-400 to-red-500 text-white font-bold text-lg rounded-xl hover:from-red-600 hover:via-orange-500 hover:to-red-600 transition-all shadow-lg hover:shadow-red-500/50 disabled:opacity-50 disabled:cursor-not-allowed mb-8"
        >
          🔍 查詢我的太歲情況
        </button>

        {/* 结果展示 */}
        {result && (
          <div className="animate-slide-up">
            {/* 严重程度标签 */}
            <div className={`mb-6 p-6 rounded-2xl bg-gradient-to-r ${getSeverityColor(result.severity)}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{result.zodiac === '馬' ? '🐴' : result.zodiac === '鼠' ? '🐀' : result.zodiac === '牛' ? '🐂' : '🐐'}</div>
                  <div>
                    <div className="text-2xl font-bold text-white">{result.zodiac} - {result.type}</div>
                    <div className="text-sm text-white/80">{getSeverityText(result.severity)}</div>
                  </div>
                </div>
                {result.severity !== 'none' && (
                  <div className="px-4 py-2 bg-white/20 rounded-full text-white text-sm font-medium">
                    {result.severity === 'severe' ? '⚠️' : result.severity === 'moderate' ? '⚡' : '✓'} 犯太歲
                  </div>
                )}
              </div>
              <p className="text-white/90">{result.description}</p>
            </div>

            {/* 运势影响 */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 mb-6">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span>📊</span> 運勢影響
              </h4>
              <ul className="space-y-2">
                {result.effects.map((effect, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-300 text-sm">
                    <span className="text-red-400 mt-1">{result.severity !== 'none' ? '▸' : '✓'}</span>
                    <span>{effect}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 化解方法 */}
            {result.severity !== 'none' && (
              <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/30 rounded-2xl p-6 mb-6">
                <h4 className="text-lg font-bold text-amber-400 mb-4 flex items-center gap-2">
                  <span>🔮</span> 化解方法
                </h4>
                <ul className="space-y-2">
                  {result.remedies.map((remedy, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-300 text-sm">
                      <span className="text-amber-400 mt-1">{index + 1}</span>
                      <span>{remedy}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 幸运元素 */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <div className="text-xs text-gray-400 mb-1">幸運顏色</div>
                <div className="text-white font-medium">{result.luckyColor}</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <div className="text-xs text-gray-400 mb-1">幸運數字</div>
                <div className="text-white font-medium">{result.luckyNumber}</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <div className="text-xs text-gray-400 mb-1">幸運方位</div>
                <div className="text-white font-medium">{result.luckyDirection}</div>
              </div>
            </div>

            {/* CTA */}
            {result.severity !== 'none' && (
              <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-2xl p-6 text-center">
                <h4 className="text-xl font-bold text-white mb-2">請開光太歲符</h4>
                <p className="text-gray-300 text-sm mb-4">
                  專業法師開光加持，保佑您平安度過2026年
                </p>
                <button className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold rounded-xl hover:from-red-600 hover:to-orange-600 transition-all">
                  請太歲符（NT$199）
                </button>
              </div>
            )}

            {/* 分享 */}
            {result.severity !== 'none' && (
              <div className="mt-6">
                <ShareButtons
                  title={`我是${result.zodiac}，2026年${result.type}！快來查查你的太歲→`}
                  description="2026年太歲查詢，專業化解方法。平安度過太歲年！"
                  url="https://minglixuexi.com/taisu"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

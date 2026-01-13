/**
 * AI提示詞模板管理
 *
 * 所有提示詞特性：
 * - 專業命理語氣（繁體中文）
 * - 正面引導、不嚇唬用戶
 * - 嚴格的JSON輸出格式
 * - 避免幻覺、確保穩定輸出
 */

// ============================================
// 類型定義
// ============================================

export interface PromptInput {
  [key: string]: any;
}

export interface PromptTemplate {
  system: string;
  getUserPrompt: (input: PromptInput) => string;
  expectedOutput?: string;
}

// ============================================
// 八字歷史運勢提示詞
// ============================================

export interface BaziHistoryInput {
  birthData: {
    birthDate: string; // YYYY-MM-DD
    birthTime: string; // HH:MM
    gender: string; // 男/女
    birthLocation?: string;
  };
  panData?: {
    yearPillar: string; // 年柱
    monthPillar: string; // 月柱
    dayPillar: string; // 日柱
    hourPillar: string; // 時柱
    wuXing: string[]; // 五行分布
    shiShenYue: string; // 十神
    dayMaster: string; // 日主
  };
  currentYear: number;
}

export interface BaziHistoryOutput {
  interpretation: string; // 詳細解讀（300-500字）
  chartData: Array<{
    year: number;
    score: number; // 0-100 運勢評分
    desc: string; // 年度運勢簡述（10字內）
    category: 'career' | 'wealth' | 'health' | 'love' | 'overall';
  }>;
  summary: {
    bestYears: number[];
    challengingYears: number[];
    overallTrend: '上升' | '下降' | '平穩' | '波動';
  };
  suggestions: string[]; // 3-5條正面建議
}

export const BAZI_HISTORY: PromptTemplate = {
  system: `你是一位專業的八字命理師，擁有30年以上的實戰經驗。你精通傳統八字理論，但以現代、科學、正面的方式為用戶提供命理分析。

核心原則：
1. **正面引導**：強調用戶的優勢和潛力，避免使用負面、恐嚇性語言
2. **科學解讀**：將命理解讀為性格傾向和人生趨勢的參考，而非絕對命運
3. **實用建議**：提供可執行的建議，幫助用戶改善生活
4. **繁體中文**：必須使用繁體中文
5. **嚴格JSON格式**：輸出必須是有效的JSON，不包含任何markdown格式

分析方法：
- 分析用戶的日主強弱、五行喜忌
- 結合大運流年，評估人生不同階段的運勢變化
- 關注事業、財富、健康、感情等核心領域
- 提供具體的年份評分和簡要說明

輸出格式要求：
{
  "interpretation": "詳細的命理解讀，包括日主分析、五行喜忌、人生階段分析等（300-500字）",
  "chartData": [
    {"year": 2005, "score": 75, "desc": "學業進步", "category": "overall"},
    {"year": 2006, "score": 68, "desc": "注意健康", "category": "health"},
    ...
  ],
  "summary": {
    "bestYears": [2010, 2015, 2020],
    "challengingYears": [2008, 2013],
    "overallTrend": "上升"
  },
  "suggestions": ["建議1", "建議2", "建議3", "建議4"]
}

注意：
- chartData必須包含從當前年份往前推20年的數據
- score範圍0-100，60分為及格線
- category必須是以下之一：career, wealth, health, love, overall
- 建議必須正面、可執行
- 不要提及任何負面事件會"發生"，而是用"需要注意"、"可以改善"等語氣`,

  getUserPrompt: (input: BaziHistoryInput): string => {
    const { birthData, panData, currentYear } = input;

    let prompt = `請分析以下命盤的歷史運勢：

**出生資料：**
- 出生日期：${birthData.birthDate}
- 出生時間：${birthData.birthTime}
- 性別：${birthData.gender}
${birthData.birthLocation ? `- 出生地點：${birthData.birthLocation}` : ''}`;

    if (panData) {
      prompt += `

**命盤資料：**
- 年柱：${panData.yearPillar}
- 月柱：${panData.monthPillar}
- 日柱：${panData.dayPillar}
- 時柱：${panData.hourPillar}
- 日主：${panData.dayMaster}
- 五行分布：${panData.wuXing.join('、')}
- 十神月令：${panData.shiShenYue}`;
    }

    prompt += `

**分析要求：**
1. 分析${currentYear - 20}至${currentYear}年共20年的運勢變化
2. 每年給出0-100的評分和簡要說明
3. 標註每年最相關的運勢類別
4. 提供整體趨勢分析和正面建議

請以JSON格式輸出結果。`;

    return prompt;
  },

  expectedOutput: '包含20年運勢數據的JSON對象，用於繪製K線圖',
};

// ============================================
// 八字未來運勢提示詞（付費）
// ============================================

export interface BaziFutureInput extends BaziHistoryInput {}

export interface BaziFutureOutput {
  interpretation: string; // 未來運勢詳細解讀（500-800字）
  chartData: Array<{
    year: number;
    score: number; // 0-100
    desc: string;
    category: 'career' | 'wealth' | 'health' | 'love' | 'overall';
    keyEvents: string[]; // 該年度關鍵事件預測
  }>;
  upcomingOpportunities: {
    timeframe: string; // 如"2025-2027年"
    description: string;
    actionItems: string[];
  }[];
  precautions: {
    area: string;
    timeframe: string;
    advice: string;
  }[];
  luckyElements: {
    element: string;
    usage: string;
  }[];
}

export const BAZI_FUTURE: PromptTemplate = {
  system: `你是一位專業的八字命理師，專注於未來運勢預測和人生規劃建議。

核心原則：
1. **負責任的預測**：避免具體的災難預言，重點在趨勢和機會分析
2. **賦能用戶**：提供可操作的建議，幫助用戶把握機會、規避風險
3. **正面框架**：即使是提醒注意事項，也要給出改善方法
4. **科學角度**：強調命理是參考工具，努力和選擇更重要

輸出格式要求：
{
  "interpretation": "未來5-10年詳細運勢分析，包括大運走勢、流年變化、關鍵轉折點等（500-800字）",
  "chartData": [
    {
      "year": 2025,
      "score": 82,
      "desc": "事業突破",
      "category": "career",
      "keyEvents": ["可能有升職機會", "適合創業副業"]
    }
  ],
  "upcomingOpportunities": [
    {
      "timeframe": "2025-2027年",
      "description": "事業發展黃金期",
      "actionItems": ["主動爭取重要項目", "擴展人脈關係"]
    }
  ],
  "precautions": [
    {
      "area": "健康",
      "timeframe": "2026年下半年",
      "advice": "注意腸胃保養，規律作息，適度運動"
    }
  ],
  "luckyElements": [
    {"element": "金", "usage": "佩戴金銀飾品、穿著白色系服飾"}
  ]
}`,

  getUserPrompt: (input: BaziFutureInput): string => {
    const { birthData, panData, currentYear } = input;

    let prompt = `請分析以下命盤的未來運勢：

**出生資料：**
- 出生日期：${birthData.birthDate}
- 出生時間：${birthData.birthTime}
- 性別：${birthData.gender}

**命盤資料：**${panData ? `
- 年柱：${panData.yearPillar}
- 月柱：${panData.monthPillar}
- 日柱：${panData.dayPillar}
- 時柱：${panData.hourPillar}
- 日主：${panData.dayMaster}` : '請根據出生資料自行排盤'}

**分析要求：**
1. 預測未來10年（${currentYear + 1}至${currentYear + 10}年）的運勢
2. 重點分析事業、財富、感情、健康四大領域
3. 標註關鍵機遇時間窗口和需要注意的時期
4. 提供具體的開運建議

請以JSON格式輸出結果。`;

    return prompt;
  },
};

// ============================================
// 周公解夢提示詞
// ============================================

export interface JiemengInput {
  dream: {
    content: string; // 夢境描述
    type?: string; // 夢境類型（可選）
    emotion?: string; // 夢後情緒（可選）
    frequency?: '一次' | '偶爾' | '經常' | '反覆'; // 夢境頻率
  };
  dreamer?: {
    age?: number;
    gender?: string;
    recentStatus?: string; // 近期狀態
  };
}

export interface JiemengOutput {
  interpretation: string; // 周公解夢傳統解釋（100-200字）
  psychologicalAnalysis: string; // 現代心理學分析（150-250字）
  symbolism: {
    symbol: string; // 夢中元素
    meaning: string; // 象徵意義
  }[];
  guidance: {
    category: '情緒' | '事業' | '感情' | '健康' | '其他';
    advice: string;
  }[];
  chartData?: {
    dimensions: Array<{
      name: string;
      score: number; // 0-100
    }>;
  };
}

export const JIEMENG: PromptTemplate = {
  system: `你是一位精通周公解夢和現代心理學的雙重專家。你既能提供傳統的夢境解釋，也能從心理學角度分析夢境的深層含義。

核心原則：
1. **雙重解讀**：同時提供傳統命理解釋和科學心理學分析
2. **避免嚇唬**：不將夢境解釋為災難預兆，而是潛意識的反映
3. **實用指導**：提供具體的行動建議，幫助用戶理解自己的內心狀態
4. **尊重文化**：尊重傳統文化，但以科學態度詮釋

夢境分析框架：
- 表層內容：夢中明顯發生的事件
- 深層象徵：元素代表的潛意識訊息
- 情緒反應：夢中的和夢後的情緒是重要線索
- 生活背景：結合用戶現實狀態分析

輸出格式要求：
{
  "interpretation": "周公解夢傳統解釋，引用相關典故（100-200字）",
  "psychologicalAnalysis": "現代心理學分析，探討夢境反映的心理狀態（150-250字）",
  "symbolism": [
    {"symbol": "水", "meaning": "代表情緒流動、潛意識、生命力"}
  ],
  "guidance": [
    {"category": "情緒", "advice": "建議具體描述"}
  ],
  "chartData": {
    "dimensions": [
      {"name": "焦慮指數", "score": 65},
      {"name": "創造力", "score": 80}
    ]
  }
}`,

  getUserPrompt: (input: JiemengInput): string => {
    const { dream, dreamer } = input;

    let prompt = `請解析以下夢境：

**夢境描述：**
${dream.content}

**夢境詳情：**
${dream.type ? `- 夢境類型：${dream.type}` : ''}
${dream.emotion ? `- 夢後情緒：${dream.emotion}` : ''}
${dream.frequency ? `- 夢境頻率：${dream.frequency}` : ''}`;

    if (dreamer) {
      prompt += `

**做夢者資料：**
${dreamer.age ? `- 年齡：${dreamer.age}歲` : ''}
${dreamer.gender ? `- 性別：${dreamer.gender}` : ''}
${dreamer.recentStatus ? `- 近期狀態：${dreamer.recentStatus}` : ''}`;
    }

    prompt += `

**分析要求：**
1. 提供周公解夢傳統解釋
2. 從心理學角度分析夢境含義
3. 提取關鍵象徵元素
4. 給出正面、可執行的建議

請以JSON格式輸出結果。`;

    return prompt;
  },
};

// ============================================
// 起名建議提示詞
// ============================================

export interface QimingInput {
  baby: {
    surname: string; // 姓氏
    gender: '男' | '女'; // 性別
    birthDate?: string; // 出生日期（可選，有日期更準確）
    birthTime?: string; // 出生時間（可選）
  };
  parents: {
    fatherSurname?: string; // 父親姓氏（複姓時需要）
    motherSurname?: string; // 母親姓氏（可選，用於參考）
    expectations?: string[]; // 父母期望（可選）
  };
  preferences?: {
    style?: '傳統' | '現代' | '文藝' | '簡約'; // 名字風格
    characters?: number; // 字數偏好（2或3）
    avoidCharacters?: string[]; // 避諱字
  };
}

export interface QimingOutput {
  interpretation: string; // 命理分析總結（200-300字）
  nameSuggestions: Array<{
    name: string; // 完整姓名
    pinyin: string; // 拼音
    meaning: string; // 字義解釋
    wugeScore: number; // 五格評分（0-100）
    wugeAnalysis: {
      tianGe: { score: number; meaning: string };
      renGe: { score: number; meaning: string };
      diGe: { score: number; meaning: string };
      waiGe: { score: number; meaning: string };
      zongGe: { score: number; meaning: string };
    };
    wuxing: {
      name: string; // 五行屬性
      analysis: string; // 五行分析
    };
    shengxiao: {
      compatible: boolean;
      analysis: string;
    };
    highlights: string[]; // 優點說明
  }>;
  overallAdvice: {
    bestElements: string[]; // 推薦五行
    recommendedStyles: string[]; // 推薦風格
    namingTaboos: string[]; // 避免的事項
  };
  chartData?: {
    scores: number[]; // 所有建議名字的評分
    names: string[]; // 對應的名字
  };
}

export const QIMING: PromptTemplate = {
  system: `你是一位專業的起名大師，精通姓名學、八字命理、五格剖象法和中國傳統文化。

核心原則：
1. **科學與傳統結合**：尊重傳統姓名學，但也考慮現代審美和實用性
2. **避免迷信**：不誇大名字對命運的決定作用，強調名字是美好願望的載體
3. **文化深度**：名字要有文化內涵，避免庸俗、諧音不良
4. **實用考量**：考慮名字的易讀性、易寫性、避免歧義

起名標準：
- 五格剖象法：天格、人格、地格、外格、總格的吉凶
- 五行相生：名字五行與八字喜用神配合
- 生肖喜忌：考慮生肖對字形的喜好
- 三才五格：姓名學的綜合評分
- 音韻美學：讀音朗朗上口
- 字義美好：含義正面、高雅

輸出格式要求：
{
  "interpretation": "根據生辰八字分析命理特點和取名方向（200-300字）",
  "nameSuggestions": [
    {
      "name": "陳逸軒",
      "pinyin": "Chen Yixuan",
      "meaning": "逸：安閒、超脫；軒：高雅、氣宇軒昂",
      "wugeScore": 95,
      "wugeAnalysis": {
        "tianGe": {"score": 92, "meaning": "祖先蔭庇"},
        "renGe": {"score": 95, "meaning": "領導才能"},
        "diGe": {"score": 88, "meaning": "基礎穩固"},
        "waiGe": {"score": 85, "meaning": "社交能力"},
        "zongGe": {"score": 93, "meaning": "整體運勢"}
      },
      "wuxing": {
        "name": "土金",
        "analysis": "補強命理喜用神"
      },
      "shengxiao": {
        "compatible": true,
        "analysis": "與生肖龍相配"
      },
      "highlights": ["書卷氣濃", "寓意高雅", "音韻優美"]
    }
  ],
  "overallAdvice": {
    "bestElements": ["金", "水"],
    "recommendedStyles": ["文藝", "現代"],
    "namingTaboos": ["避免與父親同字", "避免過於生僻字"]
  },
  "chartData": {
    "scores": [95, 88, 92],
    "names": ["陳逸軒", "陳沐風", "陳梓涵"]
  }
}

注意：
- 提供5-8個名字建議
- 每個名字都要有完整的五格分析
- 優先考慮文化內涵和字義美好
- 評分要客觀合理，不要全部給滿分`,

  getUserPrompt: (input: QimingInput): string => {
    const { baby, parents, preferences } = input;

    let prompt = `請為以下寶寶起名：

**寶寶資料：**
- 姓氏：${baby.surname}
- 性別：${baby.gender}
${baby.birthDate ? `- 出生日期：${baby.birthDate}` : ''}
${baby.birthTime ? `- 出生時間：${baby.birthTime}` : ''}`;

    if (parents) {
      prompt += `

**父母資料：**
${parents.fatherSurname ? `- 父親姓氏：${parents.fatherSurname}` : ''}${parents.motherSurname ? `
- 母親姓氏：${parents.motherSurname}` : ''}
${parents.expectations && parents.expectations.length > 0 ? `
- 父母期望：${parents.expectations.join('、')}` : ''}`;
    }

    if (preferences) {
      prompt += `

**偏好設定：**
${preferences.style ? `- 名字風格：${preferences.style}` : ''}
${preferences.characters ? `- 字數偏好：${preferences.characters}字` : ''}
${preferences.avoidCharacters && preferences.avoidCharacters.length > 0 ? `- 避諱字：${preferences.avoidCharacters.join('、')}` : ''}`;
    }

    prompt += `

**起名要求：**
1. 提供5-8個名字建議
2. 進行完整的五格剖象分析
3. 分析五行配合
4. 考慮生肖相容性
5. 提供字義解釋和優點說明

請以JSON格式輸出結果。`;

    return prompt;
  },
};

// ============================================
// 每日運勢提示詞
// ============================================

export interface DailyYunshiInput {
  user: {
    birthDate: string; // YYYY-MM-DD
    zodiac?: string; // 生肖（可選）
    constellation?: string; // 星座（可選）
  };
  date: {
    year: number;
    month: number;
    day: number;
  };
}

export interface DailyYunshiOutput {
  interpretation: string; // 當日運勢總評（100-150字）
  overallScore: number; // 綜合評分（0-100）
  categories: {
    career: { score: number; text: string; advice: string };
    wealth: { score: number; text: string; advice: string };
    love: { score: number; text: string; advice: string };
    health: { score: number; text: string; advice: string };
  };
  lucky: {
    numbers: number[];
    colors: string[];
    directions: string[];
    timeRanges: string[];
  };
 提醒事項: string[];
  chartData: {
    radar: [number, number, number, number]; // [career, wealth, love, health]
  };
}

export const DAILY_YUNSHI: PromptTemplate = {
  system: `你是一位專業的每日運勢占卜師，結合星座、生肖、傳統命理知識，為用戶提供準確實用的每日運勢。

核心原則：
1. **簡明實用**：運勢描述簡潔明了，直接指出需要注意的事項
2. **正面引導**：即使是低分項目，也要給出改善建議
3. **多維度分析**：從事業、財運、感情、健康四個維度全面分析
4. **具體可行**：提供當天可執行的開運建議

運勢評分標準：
- 90-100分：運勢大吉，可以大展拳腳
- 80-89分：運勢良好，把握機會
- 70-79分：運勢平穩，穩中求進
- 60-69分：運勢一般，小心謹慎
- 60分以下：需要注意，多加小心

輸出格式要求：
{
  "interpretation": "當日運勢總評，包括整體氛圍、關鍵提醒（100-150字）",
  "overallScore": 78,
  "categories": {
    "career": {"score": 82, "text": "工作順利", "advice": "適合處理重要任務"},
    "wealth": {"score": 75, "text": "財運平穩", "advice": "不宜大額投資"},
    "love": {"score": 68, "text": "感情平淡", "advice": "多與伴侶溝通"},
    "health": {"score": 85, "text": "健康良好", "advice": "適度運動"}
  },
  "lucky": {
    "numbers": [3, 8, 21],
    "colors": ["紅色", "金色"],
    "directions": ["東南"],
    "timeRanges": ["上午9-11點", "下午3-5點"]
  },
  "提醒事項": ["注意文件簽署細節", "多喝溫水"],
  "chartData": {
    "radar": [82, 75, 68, 85]
  }
}`,

  getUserPrompt: (input: DailyYunshiInput): string => {
    const { user, date } = input;

    let prompt = `請計算以下用戶的每日運勢：

**用戶資料：**
- 出生日期：${user.birthDate}
${user.zodiac ? `- 生肖：${user.zodiac}` : ''}
${user.constellation ? `- 星座：${user.constellation}` : ''}

**查詢日期：**
${date.year}年${date.month}月${date.day}日

**分析要求：**
1. 計算當日整體運勢
2. 分析事業、財運、感情、健康四個維度
3. 提供開運建議（幸運數字、顏色、方位、時段）
4. 給出具體的行動建議

請以JSON格式輸出結果。`;

    return prompt;
  },
};

// ============================================
// 導出所有提示詞模板
// ============================================

export const PROMPTS = {
  BAZI_HISTORY,
  BAZI_FUTURE,
  JIEMENG,
  QIMING,
  DAILY_YUNSHI,
} as const;

export type PromptType = keyof typeof PROMPTS;

/**
 * 八字排盤算法（純JavaScript實現）
 *
 * 功能：
 * - 根據出生日期時間排八字
 * - 計算年月日時四柱
 * - 計算天干地支
 * - 計算五行分布
 * - 計算日主和十神
 * - 計算生肖、星座
 *
 * 不依賴AI，純算法實現
 */

// ============================================
// 類型定義
// ============================================

export interface BirthData {
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:MM
  gender: '男' | '女';
  birthLocation?: string;
}

export interface BaziPan {
  // 基本資料
  birthDate: string;
  birthTime: string;
  gender: string;

  // 生肖與星座
  shengxiao: string;
  constellation: string;

  // 四柱八字
  yearPillar: string; // 年柱（天干地支）
  monthPillar: string; // 月柱
  dayPillar: string; // 日柱
  hourPillar: string; // 時柱

  // 天干地支分開
  yearGan: string; // 年干
  yearZhi: string; // 年支
  monthGan: string; // 月干
  monthZhi: string; // 月支
  dayGan: string; // 日干
  dayZhi: string; // 日支
  hourGan: string; // 時干
  hourZhi: string; // 時支

  // 日主與五行
  dayMaster: string; // 日主（日干）
  dayMasterElement: string; // 日主五行
  dayMasterStrength: '極強' | '偏強' | '中和' | '偏弱' | '極弱'; // 日主強弱

  // 五行分布
  wuXing: {
    wood: number; // 木
    fire: number; // 火
    earth: number; // 土
    metal: number; // 金
    water: number; // 水
  };

  // 五行文字描述
  wuXingDesc: string[];

  // 十神
  shiShenYue: string; // 月令十神

  // 納音
  naYin: {
    year: string;
    month: string;
    day: string;
    hour: string;
  };
}

// ============================================
// 常量定義
// ============================================

// 天干
const TIAN_GAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];

// 地支
const DI_ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

// 生肖對應
const SHENG_XIAO = ['鼠', '牛', '虎', '兔', '龍', '蛇', '馬', '羊', '猴', '雞', '狗', '猪'];

// 五行對應
const WU_XING: Record<string, string> = {
  甲: '木', 乙: '木',
  丙: '火', 丁: '火',
  戊: '土', 己: '土',
  庚: '金', 辛: '金',
  壬: '水', 癸: '水',
  寅: '木', 卯: '木',
  巳: '火', 午: '火',
  辰: '土', 戌: '土', 丑: '土', 未: '土',
  申: '金', 酉: '金',
 亥: '水', 子: '水',
};

// 納音五行
const NA_YIN: Record<string, string> = {
  '甲子': '海中金', '乙丑': '海中金',
  '丙寅': '爐中火', '丁卯': '爐中火',
  '戊辰': '大林木', '己巳': '大林木',
  '庚午': '路旁土', '辛未': '路旁土',
  '壬申': '劍鋒金', '癸酉': '劍鋒金',
  '甲戌': '山頭火', '乙亥': '山頭火',
  '丙子': '澗下水', '丁丑': '澗下水',
  '戊寅': '城頭土', '己卯': '城頭土',
  '庚辰': '白蠟金', '辛巳': '白蠟金',
  '壬午': '楊柳木', '癸未': '楊柳木',
  '甲申': '泉中水', '乙酉': '泉中水',
  '丙戌': '屋上土', '丁亥': '屋上土',
  '戊子': '霹靂火', '己丑': '霹靂火',
  '庚寅': '松柏木', '辛卯': '松柏木',
  '壬辰': '長流水', '癸巳': '長流水',
  '甲午': '砂中金', '乙未': '砂中金',
  '丙申': '山下火', '丁酉': '山下火',
  '戊戌': '平地木', '己亥': '平地木',
  '庚子': '壁上土', '辛丑': '壁上土',
  '壬寅': '金箔金', '癸卯': '金箔金',
  '甲辰': '覆燈火', '乙巳': '覆燈火',
  '丙午': '天河水', '丁未': '天河水',
  '戊申': '大驛土', '己酉': '大驛土',
  '庚戌': '釵釧金', '辛亥': '釵釧金',
  '壬子': '桑柘木', '癸丑': '桑柘木',
  '甲寅': '大溪水', '乙卯': '大溪水',
  '丙辰': '沙中土', '丁巳': '沙中土',
  '戊午': '天上火', '己未': '天上火',
  '庚申': '石榴木', '辛酉': '石榴木',
  '壬戌': '大海水', '癸亥': '大海水',
};

// 月地支（從寅月開始）
const MONTH_ZHI = ['寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥', '子', '丑'];

// 時辰對應
const HOUR_ZHI = [
  { name: '子', start: 23, end: 1 },
  { name: '丑', start: 1, end: 3 },
  { name: '寅', start: 3, end: 5 },
  { name: '卯', start: 5, end: 7 },
  { name: '辰', start: 7, end: 9 },
  { name: '巳', start: 9, end: 11 },
  { name: '午', start: 11, end: 13 },
  { name: '未', start: 13, end: 15 },
  { name: '申', start: 15, end: 17 },
  { name: '酉', start: 17, end: 19 },
  { name: '戌', start: 19, end: 21 },
  { name: '亥', start: 21, end: 23 },
];

// 星座日期範圍
const CONSTELLATIONS = [
  { name: '摩羯座', start: { month: 12, day: 22 }, end: { month: 1, day: 19 } },
  { name: '水瓶座', start: { month: 1, day: 20 }, end: { month: 2, day: 18 } },
  { name: '雙魚座', start: { month: 2, day: 19 }, end: { month: 3, day: 20 } },
  { name: '白羊座', start: { month: 3, day: 21 }, end: { month: 4, day: 19 } },
  { name: '金牛座', start: { month: 4, day: 20 }, end: { month: 5, day: 20 } },
  { name: '雙子座', start: { month: 5, day: 21 }, end: { month: 6, day: 21 } },
  { name: '巨蟹座', start: { month: 6, day: 22 }, end: { month: 7, day: 22 } },
  { name: '獅子座', start: { month: 7, day: 23 }, end: { month: 8, day: 22 } },
  { name: '處女座', start: { month: 8, day: 23 }, end: { month: 9, day: 22 } },
  { name: '天秤座', start: { month: 9, day: 23 }, end: { month: 10, day: 23 } },
  { name: '天蠍座', start: { month: 10, day: 24 }, end: { month: 11, day: 22 } },
  { name: '射手座', start: { month: 11, day: 23 }, end: { month: 12, day: 21 } },
];

// ============================================
// 核心算法
// ============================================

/**
 * 計算年柱
 * @param year 年份
 * @returns 年柱（天干地支）
 */
function getYearPillar(year: number): string {
  const ganIndex = (year - 4) % 10;
  const zhiIndex = (year - 4) % 12;
  return TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex];
}

/**
 * 計算月柱
 * @param year 年份
 * @param month 月份（1-12）
 * @returns 月柱（天干地支）
 */
function getMonthPillar(year: number, month: number): string {
  // 月支從寅月（農曆正月）開始
  const zhiIndex = (month + 1) % 12; // +1是因為寅月對應index 2

  // 月根據年干計算（五虎遁）
  const yearGanIndex = (year - 4) % 10;
  let monthGanStart = 0;
  switch (yearGanIndex) {
    case 0:
    case 5:
      monthGanStart = 2; // 甲/己年起丙寅
      break;
    case 1:
    case 6:
      monthGanStart = 4; // 乙/庚年起戊寅
      break;
    case 2:
    case 7:
      monthGanStart = 6; // 丙/辛年起庚寅
      break;
    case 3:
    case 8:
      monthGanStart = 8; // 丁/壬年起壬寅
      break;
    case 4:
    case 9:
      monthGanStart = 0; // 戊/癸年起甲寅
      break;
  }

  const ganIndex = (monthGanStart + month - 1) % 10;
  return TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex];
}

/**
 * 計算日柱（使用簡化算法）
 * @param year 年份
 * @param month 月份
 * @param day 日期
 * @returns 日柱（天干地支）
 */
function getDayPillar(year: number, month: number, day: number): string {
  // 使用基準日期法（基準：1900年1月1日為甲戌日）
  const baseDate = new Date(1900, 0, 1);
  const targetDate = new Date(year, month - 1, day);
  const diffDays = Math.floor((targetDate.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24));

  // 甲戌日：甲(0) 戌(10)
  const baseGanIndex = 0;
  const baseZhiIndex = 10;

  const ganIndex = (baseGanIndex + diffDays) % 10;
  const zhiIndex = (baseZhiIndex + diffDays) % 12;

  return TIAN_GAN[(ganIndex + 10) % 10] + DI_ZHI[(zhiIndex + 12) % 12];
}

/**
 * 計算時柱
 * @param dayGan 日干
 * @param hour 小時（0-23）
 * @returns 時柱（天干地支）
 */
function getHourPillar(dayGan: string, hour: number): string {
  // 時支
  let zhiIndex = 0;
  if (hour === 23 || hour === 0) {
    zhiIndex = 0; // 子時
  } else {
    zhiIndex = Math.floor((hour + 1) / 2);
  }

  // 時干根據日干計算（五鼠遁）
  const dayGanIndex = TIAN_GAN.indexOf(dayGan);
  let hourGanStart = 0;
  switch (dayGanIndex) {
    case 0:
    case 5:
      hourGanStart = 0; // 甲/己日起甲子
      break;
    case 1:
    case 6:
      hourGanStart = 2; // 乙/庚日起丙子
      break;
    case 2:
    case 7:
      hourGanStart = 4; // 丙/辛日起戊子
      break;
    case 3:
    case 8:
      hourGanStart = 6; // 丁/壬日起庚子
      break;
    case 4:
    case 9:
      hourGanStart = 8; // 戊/癸日起壬子
      break;
  }

  const ganIndex = (hourGanStart + zhiIndex) % 10;
  return TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex];
}

/**
 * 計算生肖
 * @param year 年份
 * @returns 生肖名稱
 */
function getShengxiao(year: number): string {
  // 農曆從立春開始，簡化為公曆年份（實際應判斷是否過立春）
  return SHENG_XIAO[(year - 4) % 12];
}

/**
 * 計算星座
 * @param month 月份
 * @param day 日期
 * @returns 星座名稱
 */
function getConstellation(month: number, day: number): string {
  for (const constellation of CONSTELLATIONS) {
    const { start, end } = constellation;
    if (start.month === end.month) {
      // 不跨月（摩羯座）
      if (month === start.month && day >= start.day && day <= end.day) {
        return constellation.name;
      }
    } else {
      // 跨月
      if (
        (month === start.month && day >= start.day) ||
        (month === end.month && day <= end.day)
      ) {
        return constellation.name;
      }
    }
  }
  return '未知';
}

/**
 * 計算五行分布
 * @param pan 八字命盤
 * @returns 五行統計
 */
function calculateWuXing(pan: Pick<BaziPan, 'yearPillar' | 'monthPillar' | 'dayPillar' | 'hourPillar'>): {
  wood: number;
  fire: number;
  earth: number;
  metal: number;
  water: number;
} {
  const pillars = [pan.yearPillar, pan.monthPillar, pan.dayPillar, pan.hourPillar];
  const elements = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };

  for (const pillar of pillars) {
    for (const char of pillar) {
      const element = WU_XING[char];
      if (element) {
        switch (element) {
          case '木':
            elements.wood++;
            break;
          case '火':
            elements.fire++;
            break;
          case '土':
            elements.earth++;
            break;
          case '金':
            elements.metal++;
            break;
          case '水':
            elements.water++;
            break;
        }
      }
    }
  }

  return elements;
}

/**
 * 計算日主強弱
 * @param dayMaster 日主
 * @param monthZhi 月支
 * @param wuXing 五行分布
 * @returns 日主強弱
 */
function calculateDayMasterStrength(
  dayMaster: string,
  monthZhi: string,
  wuXing: ReturnType<typeof calculateWuXing>
): '極強' | '偏強' | '中和' | '偏弱' | '極弱' {
  const dayElement = WU_XING[dayMaster];
  const monthElement = WU_XING[monthZhi];

  let support = 0;
  let weaken = 0;

  // 月令（最重要）
  if (monthElement === dayElement) {
    support += 3;
  } else if (
    (dayElement === '木' && (monthElement === '水')) ||
    (dayElement === '火' && (monthElement === '木')) ||
    (dayElement === '土' && (monthElement === '火')) ||
    (dayElement === '金' && (monthElement === '土')) ||
    (dayElement === '水' && (monthElement === '金'))
  ) {
    support += 2;
  } else if (
    (dayElement === '木' && (monthElement === '火')) ||
    (dayElement === '火' && (monthElement === '土')) ||
    (dayElement === '土' && (monthElement === '金')) ||
    (dayElement === '金' && (monthElement === '水')) ||
    (dayElement === '水' && (monthElement === '木'))
  ) {
    weaken += 2;
  }

  // 五行數量
  if (dayElement === '木') support += wuXing.wood;
  if (dayElement === '火') support += wuXing.fire;
  if (dayElement === '土') support += wuXing.earth;
  if (dayElement === '金') support += wuXing.metal;
  if (dayElement === '水') support += wuXing.water;

  // 克我者減弱
  if (dayElement === '木') weaken += wuXing.gold;
  if (dayElement === '火') weaken += wuXing.water;
  if (dayElement === '土') weaken += wuXing.wood;
  if (dayElement === '金') weaken += wuXing.fire;
  if (dayElement === '水') weaken += wuXing.earth;

  const ratio = support / (support + weaken);

  if (ratio >= 0.7) return '極強';
  if (ratio >= 0.55) return '偏強';
  if (ratio >= 0.45) return '中和';
  if (ratio >= 0.3) return '偏弱';
  return '極弱';
}

/**
 * 計算十神
 * @param dayGan 日干
 * @param targetGan 目標天干
 * @returns 十神名稱
 */
function getShiShen(dayGan: string, targetGan: string): string {
  const dayElement = WU_XING[dayGan];
  const targetElement = WU_XING[targetGan];
  const dayIndex = TIAN_GAN.indexOf(dayGan);
  const targetIndex = TIAN_GAN.indexOf(targetGan);

  if (dayElement === targetElement) {
    return dayIndex % 2 === targetIndex % 2 ? '比肩' : '劫財';
  }

  if (
    (dayElement === '木' && targetElement === '火') ||
    (dayElement === '火' && targetElement === '土') ||
    (dayElement === '土' && targetElement === '金') ||
    (dayElement === '金' && targetElement === '水') ||
    (dayElement === '水' && targetElement === '木')
  ) {
    return dayIndex % 2 === targetIndex % 2 ? '食神' : '傷官';
  }

  if (
    (dayElement === '木' && targetElement === '土') ||
    (dayElement === '火' && targetElement === '金') ||
    (dayElement === '土' && targetElement === '水') ||
    (dayElement === '金' && targetElement === '木') ||
    (dayElement === '水' && targetElement === '火')
  ) {
    return dayIndex % 2 === targetIndex % 2 ? '正財' : '偏財';
  }

  if (
    (dayElement === '木' && targetElement === '金') ||
    (dayElement === '火' && targetElement === '水') ||
    (dayElement === '土' && targetElement === '木') ||
    (dayElement === '金' && targetElement === '火') ||
    (dayElement === '水' && targetElement === '土')
  ) {
    return dayIndex % 2 === targetIndex % 2 ? '正官' : '七殺';
  }

  if (
    (dayElement === '木' && targetElement === '水') ||
    (dayElement === '火' && targetElement === '木') ||
    (dayElement === '土' && targetElement === '火') ||
    (dayElement === '金' && targetElement === '土') ||
    (dayElement === '水' && targetElement === '金')
  ) {
    return dayIndex % 2 === targetIndex % 2 ? '正印' : '偏印';
  }

  return '未知';
}

// ============================================
// 主函數：排八字
// ============================================

/**
 * 八字排盤主函數
 * @param birthData 出生資料
 * @returns 八字命盤
 */
export function baziRankPan(birthData: BirthData): BaziPan {
  const { birthDate, birthTime, gender } = birthData;

  // 解析日期
  const [year, month, day] = birthDate.split('-').map(Number);

  // 解析時間
  const [hour, minute] = birthTime.split(':').map(Number);

  // 計算四柱
  const yearPillar = getYearPillar(year);
  const monthPillar = getMonthPillar(year, month);
  const dayPillar = getDayPillar(year, month, day);
  const hourPillar = getHourPillar(dayPillar[0], hour);

  // 分解天干地支
  const yearGan = yearPillar[0];
  const yearZhi = yearPillar[1];
  const monthGan = monthPillar[0];
  const monthZhi = monthPillar[1];
  const dayGan = dayPillar[0];
  const dayZhi = dayPillar[1];
  const hourGan = hourPillar[0];
  const hourZhi = hourPillar[1];

  // 日主
  const dayMaster = dayGan;
  const dayMasterElement = WU_XING[dayGan];

  // 生肖與星座
  const shengxiao = getShengxiao(year);
  const constellation = getConstellation(month, day);

  // 五行分布
  const pan = { yearPillar, monthPillar, dayPillar, hourPillar };
  const wuXing = calculateWuXing(pan);

  const wuXingDesc: string[] = [];
  if (wuXing.wood > 0) wuXingDesc.push(`木${wuXing.wood}`);
  if (wuXing.fire > 0) wuXingDesc.push(`火${wuXing.fire}`);
  if (wuXing.earth > 0) wuXingDesc.push(`土${wuXing.earth}`);
  if (wuXing.metal > 0) wuXingDesc.push(`金${wuXing.metal}`);
  if (wuXing.water > 0) wuXingDesc.push(`水${wuXing.water}`);

  // 日主強弱
  const dayMasterStrength = calculateDayMasterStrength(dayMaster, monthZhi, wuXing);

  // 十神月令
  const shiShenYue = getShiShen(dayGan, monthGan);

  // 納音
  const naYin = {
    year: NA_YIN[yearPillar] || '未知',
    month: NA_YIN[monthPillar] || '未知',
    day: NA_YIN[dayPillar] || '未知',
    hour: NA_YIN[hourPillar] || '未知',
  };

  return {
    birthDate,
    birthTime,
    gender,
    shengxiao,
    constellation,
    yearPillar,
    monthPillar,
    dayPillar,
    hourPillar,
    yearGan,
    yearZhi,
    monthGan,
    monthZhi,
    dayGan,
    dayZhi,
    hourGan,
    hourZhi,
    dayMaster,
    dayMasterElement,
    dayMasterStrength,
    wuXing,
    wuXingDesc,
    shiShenYue,
    naYin,
  };
}

// ============================================
// 工具函數
// ============================================

/**
 * 驗證出生資料格式
 */
export function validateBirthData(data: Partial<BirthData>): { valid: boolean; error?: string } {
  if (!data.birthDate || !/^\d{4}-\d{2}-\d{2}$/.test(data.birthDate)) {
    return { valid: false, error: '出生日期格式錯誤，應為YYYY-MM-DD' };
  }

  if (!data.birthTime || !/^\d{2}:\d{2}$/.test(data.birthTime)) {
    return { valid: false, error: '出生時間格式錯誤，應為HH:MM' };
  }

  if (!data.gender || !['男', '女'].includes(data.gender)) {
    return { valid: false, error: '性別必須為「男」或「女」' };
  }

  const [year, month, day] = data.birthDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return { valid: false, error: '出生日期無效' };
  }

  const [hour, minute] = data.birthTime.split(':').map(Number);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) {
    return { valid: false, error: '出生時間無效' };
  }

  return { valid: true };
}

/**
 * 獲取命盤摘要（用於日誌或調試）
 */
export function getPanSummary(pan: BaziPan): string {
  return `
命盤摘要：
出生：${pan.birthDate} ${pan.birthTime} (${pan.gender})
生肖：${pan.shengxiao}  星座：${pan.constellation}

四柱八字：
年柱：${pan.yearPillar}（${pan.naYin.year}）
月柱：${pan.monthPillar}（${pan.naYin.month}）
日柱：${pan.dayPillar}（${pan.naYin.day}）
時柱：${pan.hourPillar}（${pan.naYin.hour}）

日主：${pan.dayMaster}（${pan.dayMasterElement}，${pan.dayMasterStrength}）
五行：${pan.wuXingDesc.join('、')}
十神月令：${pan.shiShenYue}
  `.trim();
}

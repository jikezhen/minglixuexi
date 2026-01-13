import { ToolCard, Article, Language, NavItem, FAQ } from '@/types';

// 站点配置
export const SITE_CONFIG = {
  name: {
    'zh-TW': '命理學習',
    'zh-CN': '命理学习',
    'en': 'Mingli Learning',
  },
  description: {
    'zh-TW': '提供免費AI八字排盤、每日星座生肖運勢、周公解夢、寶寶起名建議、黃歷擇吉、風水知識，是台灣香港最受歡迎的命理學習平台。',
    'zh-CN': '提供免费AI八字排盘、每日星座生肖运势、周公解梦、宝宝起名建议、黄历择吉、风水知识，是台湾香港最受欢迎的命理学习平台。',
    'en': 'Providing free AI Bazi calculator, daily horoscope, zodiac fortune, dream interpretation, baby naming, calendar, and feng shui knowledge. The most popular fortune telling platform in Taiwan and Hong Kong.',
  },
  url: 'https://minglixuexi.com',
  ogImage: 'https://minglixuexi.com/og-template.png',
  author: '命理學習',
  keywords: [
    '八字算命',
    '免費排盤',
    '星座運勢',
    '每日運勢',
    '風水布局',
    '周公解夢',
    'AI解夢',
    '寶寶起名',
    '姓名學',
    '黃曆',
    '農曆',
    '生肖',
    '星座',
    '塔羅',
    '命理',
    '風水',
    '台灣算命',
    '香港算命',
    '免費算命',
    '線上算命',
  ],
  socialLinks: {
    facebook: 'https://facebook.com/minglixuexi',
    instagram: 'https://instagram.com/minglixuexi',
    youtube: 'https://youtube.com/@minglixuexi',
    line: 'https://line.me/ti/p/minglixuexi',
  },
  contactEmail: 'contact@minglixuexi.com',
} as const;

// 导航菜单配置
export const NAV_ITEMS: NavItem[] = [
  {
    label: {
      'zh-TW': '首頁',
      'zh-CN': '首页',
      'en': 'Home',
    },
    href: '/',
  },
  {
    label: {
      'zh-TW': '八字',
      'zh-CN': '八字',
      'en': 'Bazi',
    },
    href: '/bazi',
    children: [
      {
        label: {
          'zh-TW': '八字排盤',
          'zh-CN': '八字排盘',
          'en': 'Calculator',
        },
        href: '/bazi/calculator',
      },
      {
        label: {
          'zh-TW': '八字算命',
          'zh-CN': '八字算命',
          'en': 'Fortune',
        },
        href: '/bazi/fortune',
      },
      {
        label: {
          'zh-TW': '八字合婚',
          'zh-CN': '八字合婚',
          'en': 'Marriage',
        },
        href: '/bazi/marriage',
      },
      {
        label: {
          'zh-TW': '八字知識',
          'zh-CN': '八字知识',
          'en': 'Knowledge',
        },
        href: '/bazi/knowledge',
      },
    ],
  },
  {
    label: {
      'zh-TW': '風水',
      'zh-CN': '风水',
      'en': 'Feng Shui',
    },
    href: '/fengshui',
    children: [
      {
        label: {
          'zh-TW': '家居風水',
          'zh-CN': '家居风水',
          'en': 'Home',
        },
        href: '/fengshui/home',
      },
      {
        label: {
          'zh-TW': '辦公室風水',
          'zh-CN': '办公室风水',
          'en': 'Office',
        },
        href: '/fengshui/office',
      },
      {
        label: {
          'zh-TW': '風水物品',
          'zh-CN': '风水物品',
          'en': 'Items',
        },
        href: '/fengshui/items',
      },
      {
        label: {
          'zh-TW': '風水知識',
          'zh-CN': '风水知识',
          'en': 'Knowledge',
        },
        href: '/fengshui/knowledge',
      },
    ],
  },
  {
    label: {
      'zh-TW': '星座',
      'zh-CN': '星座',
      'en': 'Horoscope',
    },
    href: '/horoscope',
    children: [
      {
        label: {
          'zh-TW': '今日運勢',
          'zh-CN': '今日运势',
          'en': 'Daily',
        },
        href: '/horoscope/daily',
      },
      {
        label: {
          'zh-TW': '本周運勢',
          'zh-CN': '本周运势',
          'en': 'Weekly',
        },
        href: '/horoscope/weekly',
      },
      {
        label: {
          'zh-TW': '本月運勢',
          'zh-CN': '本月运势',
          'en': 'Monthly',
        },
        href: '/horoscope/monthly',
      },
    ],
  },
  {
    label: {
      'zh-TW': '生肖',
      'zh-CN': '生肖',
      'en': 'Zodiac',
    },
    href: '/zodiac',
  },
  {
    label: {
      'zh-TW': '解夢',
      'zh-CN': '解梦',
      'en': 'Dream',
    },
    href: '/dream',
    badge: 'AI',
  },
  {
    label: {
      'zh-TW': '起名',
      'zh-CN': '起名',
      'en': 'Naming',
    },
    href: '/naming',
    badge: 'AI',
  },
  {
    label: {
      'zh-TW': '黃歷',
      'zh-CN': '黄历',
      'en': 'Calendar',
    },
    href: '/calendar',
  },
  {
    label: {
      'zh-TW': '每日運勢',
      'zh-CN': '每日运势',
      'en': 'Daily',
    },
    href: '/daily',
  },
  {
    label: {
      'zh-TW': '文章',
      'zh-CN': '文章',
      'en': 'Articles',
    },
    href: '/articles',
  },
];

// 星座配置
export const HOROSCOPE_SIGNS = [
  {
    id: 'aries',
    name: {
      'zh-TW': '牡羊座',
      'zh-CN': '白羊座',
      'en': 'Aries',
    },
    dateRange: {
      'zh-TW': '3/21 - 4/19',
      'zh-CN': '3/21 - 4/19',
      'en': 'Mar 21 - Apr 19',
    },
    icon: '♈',
    element: 'fire',
    color: 'from-red-500 to-orange-500',
  },
  {
    id: 'taurus',
    name: {
      'zh-TW': '金牛座',
      'zh-CN': '金牛座',
      'en': 'Taurus',
    },
    dateRange: {
      'zh-TW': '4/20 - 5/20',
      'zh-CN': '4/20 - 5/20',
      'en': 'Apr 20 - May 20',
    },
    icon: '♉',
    element: 'earth',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 'gemini',
    name: {
      'zh-TW': '雙子座',
      'zh-CN': '双子座',
      'en': 'Gemini',
    },
    dateRange: {
      'zh-TW': '5/21 - 6/21',
      'zh-CN': '5/21 - 6/21',
      'en': 'May 21 - Jun 21',
    },
    icon: '♊',
    element: 'air',
    color: 'from-yellow-500 to-amber-500',
  },
  {
    id: 'cancer',
    name: {
      'zh-TW': '巨蟹座',
      'zh-CN': '巨蟹座',
      'en': 'Cancer',
    },
    dateRange: {
      'zh-TW': '6/22 - 7/22',
      'zh-CN': '6/22 - 7/22',
      'en': 'Jun 22 - Jul 22',
    },
    icon: '♋',
    element: 'water',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'leo',
    name: {
      'zh-TW': '獅子座',
      'zh-CN': '狮子座',
      'en': 'Leo',
    },
    dateRange: {
      'zh-TW': '7/23 - 8/22',
      'zh-CN': '7/23 - 8/22',
      'en': 'Jul 23 - Aug 22',
    },
    icon: '♌',
    element: 'fire',
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 'virgo',
    name: {
      'zh-TW': '處女座',
      'zh-CN': '处女座',
      'en': 'Virgo',
    },
    dateRange: {
      'zh-TW': '8/23 - 9/22',
      'zh-CN': '8/23 - 9/22',
      'en': 'Aug 23 - Sep 22',
    },
    icon: '♍',
    element: 'earth',
    color: 'from-emerald-500 to-green-500',
  },
  {
    id: 'libra',
    name: {
      'zh-TW': '天秤座',
      'zh-CN': '天秤座',
      'en': 'Libra',
    },
    dateRange: {
      'zh-TW': '9/23 - 10/23',
      'zh-CN': '9/23 - 10/23',
      'en': 'Sep 23 - Oct 23',
    },
    icon: '♎',
    element: 'air',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'scorpio',
    name: {
      'zh-TW': '天蠍座',
      'zh-CN': '天蝎座',
      'en': 'Scorpio',
    },
    dateRange: {
      'zh-TW': '10/24 - 11/22',
      'zh-CN': '10/24 - 11/22',
      'en': 'Oct 24 - Nov 22',
    },
    icon: '♏',
    element: 'water',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    id: 'sagittarius',
    name: {
      'zh-TW': '射手座',
      'zh-CN': '射手座',
      'en': 'Sagittarius',
    },
    dateRange: {
      'zh-TW': '11/23 - 12/21',
      'zh-CN': '11/23 - 12/21',
      'en': 'Nov 23 - Dec 21',
    },
    icon: '♐',
    element: 'fire',
    color: 'from-red-600 to-orange-600',
  },
  {
    id: 'capricorn',
    name: {
      'zh-TW': '摩羯座',
      'zh-CN': '摩羯座',
      'en': 'Capricorn',
    },
    dateRange: {
      'zh-TW': '12/22 - 1/19',
      'zh-CN': '12/22 - 1/19',
      'en': 'Dec 22 - Jan 19',
    },
    icon: '♑',
    element: 'earth',
    color: 'from-gray-600 to-slate-600',
  },
  {
    id: 'aquarius',
    name: {
      'zh-TW': '水瓶座',
      'zh-CN': '水瓶座',
      'en': 'Aquarius',
    },
    dateRange: {
      'zh-TW': '1/20 - 2/18',
      'zh-CN': '1/20 - 2/18',
      'en': 'Jan 20 - Feb 18',
    },
    icon: '♒',
    element: 'air',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'pisces',
    name: {
      'zh-TW': '雙魚座',
      'zh-CN': '双鱼座',
      'en': 'Pisces',
    },
    dateRange: {
      'zh-TW': '2/19 - 3/20',
      'zh-CN': '2/19 - 3/20',
      'en': 'Feb 19 - Mar 20',
    },
    icon: '♓',
    element: 'water',
    color: 'from-indigo-500 to-purple-500',
  },
];

// 生肖配置
export const ZODIAC_SIGNS = [
  {
    id: 'rat',
    name: {
      'zh-TW': '鼠',
      'zh-CN': '鼠',
      'en': 'Rat',
    },
    icon: '🐭',
    color: 'from-gray-500 to-slate-500',
  },
  {
    id: 'ox',
    name: {
      'zh-TW': '牛',
      'zh-CN': '牛',
      'en': 'Ox',
    },
    icon: '🐮',
    color: 'from-amber-600 to-yellow-600',
  },
  {
    id: 'tiger',
    name: {
      'zh-TW': '虎',
      'zh-CN': '虎',
      'en': 'Tiger',
    },
    icon: '🐯',
    color: 'from-orange-500 to-amber-500',
  },
  {
    id: 'rabbit',
    name: {
      'zh-TW': '兔',
      'zh-CN': '兔',
      'en': 'Rabbit',
    },
    icon: '🐰',
    color: 'from-pink-400 to-rose-400',
  },
  {
    id: 'dragon',
    name: {
      'zh-TW': '龍',
      'zh-CN': '龙',
      'en': 'Dragon',
    },
    icon: '🐲',
    color: 'from-yellow-500 to-amber-500',
  },
  {
    id: 'snake',
    name: {
      'zh-TW': '蛇',
      'zh-CN': '蛇',
      'en': 'Snake',
    },
    icon: '🐍',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 'horse',
    name: {
      'zh-TW': '馬',
      'zh-CN': '马',
      'en': 'Horse',
    },
    icon: '🐴',
    color: 'from-red-500 to-orange-500',
  },
  {
    id: 'goat',
    name: {
      'zh-TW': '羊',
      'zh-CN': '羊',
      'en': 'Goat',
    },
    icon: '🐑',
    color: 'from-blue-400 to-cyan-400',
  },
  {
    id: 'monkey',
    name: {
      'zh-TW': '猴',
      'zh-CN': '猴',
      'en': 'Monkey',
    },
    icon: '🐵',
    color: 'from-amber-500 to-yellow-500',
  },
  {
    id: 'rooster',
    name: {
      'zh-TW': '雞',
      'zh-CN': '鸡',
      'en': 'Rooster',
    },
    icon: '🐔',
    color: 'from-red-600 to-orange-600',
  },
  {
    id: 'dog',
    name: {
      'zh-TW': '狗',
      'zh-CN': '狗',
      'en': 'Dog',
    },
    icon: '🐕',
    color: 'from-gray-600 to-slate-600',
  },
  {
    id: 'pig',
    name: {
      'zh-TW': '豬',
      'zh-CN': '猪',
      'en': 'Pig',
    },
    icon: '🐖',
    color: 'from-pink-500 to-rose-500',
  },
];

// 天干配置
export const HEAVENLY_STEMS = [
  { id: 'jia', name: '甲', element: 'wood' },
  { id: 'yi', name: '乙', element: 'wood' },
  { id: 'bing', name: '丙', element: 'fire' },
  { id: 'ding', name: '丁', element: 'fire' },
  { id: 'wu', name: '戊', element: 'earth' },
  { id: 'ji', name: '己', element: 'earth' },
  { id: 'geng', name: '庚', element: 'metal' },
  { id: 'xin', name: '辛', element: 'metal' },
  { id: 'ren', name: '壬', element: 'water' },
  { id: 'gui', name: '癸', element: 'water' },
];

// 地支配置
export const EARTHLY_BRANCHES = [
  { id: 'zi', name: '子', animal: 'rat' },
  { id: 'chou', name: '丑', animal: 'ox' },
  { id: 'yin', name: '寅', animal: 'tiger' },
  { id: 'mao', name: '卯', animal: 'rabbit' },
  { id: 'chen', name: '辰', animal: 'dragon' },
  { id: 'si', name: '巳', animal: 'snake' },
  { id: 'wu', name: '午', animal: 'horse' },
  { id: 'wei', name: '未', animal: 'goat' },
  { id: 'shen', name: '申', animal: 'monkey' },
  { id: 'you', name: '酉', animal: 'rooster' },
  { id: 'xu', name: '戌', animal: 'dog' },
  { id: 'hai', name: '亥', animal: 'pig' },
];

// 五行配置
export const FIVE_ELEMENTS = [
  {
    id: 'wood',
    name: {
      'zh-TW': '木',
      'zh-CN': '木',
      'en': 'Wood',
    },
    color: 'from-green-500 to-emerald-500',
    icon: '🌲',
  },
  {
    id: 'fire',
    name: {
      'zh-TW': '火',
      'zh-CN': '火',
      'en': 'Fire',
    },
    color: 'from-red-500 to-orange-500',
    icon: '🔥',
  },
  {
    id: 'earth',
    name: {
      'zh-TW': '土',
      'zh-CN': '土',
      'en': 'Earth',
    },
    color: 'from-yellow-600 to-amber-600',
    icon: '🏔️',
  },
  {
    id: 'metal',
    name: {
      'zh-TW': '金',
      'zh-CN': '金',
      'en': 'Metal',
    },
    color: 'from-gray-400 to-slate-400',
    icon: '⚙️',
  },
  {
    id: 'water',
    name: {
      'zh-TW': '水',
      'zh-CN': '水',
      'en': 'Water',
    },
    color: 'from-blue-500 to-cyan-500',
    icon: '💧',
  },
];

// 常见梦境分类
export const DREAM_CATEGORIES = [
  {
    id: 'animals',
    name: {
      'zh-TW': '動物',
      'zh-CN': '动物',
      'en': 'Animals',
    },
    icon: '🐾',
  },
  {
    id: 'people',
    name: {
      'zh-TW': '人物',
      'zh-CN': '人物',
      'en': 'People',
    },
    icon: '👥',
  },
  {
    id: 'nature',
    name: {
      'zh-TW': '自然',
      'zh-CN': '自然',
      'en': 'Nature',
    },
    icon: '🌿',
  },
  {
    id: 'water',
    name: {
      'zh-TW': '水',
      'zh-CN': '水',
      'en': 'Water',
    },
    icon: '💧',
  },
  {
    id: 'flying',
    name: {
      'zh-TW': '飛行',
      'zh-CN': '飞行',
      'en': 'Flying',
    },
    icon: '✈️',
  },
  {
    id: 'falling',
    name: {
      'zh-TW': '墜落',
      'zh-CN': '坠落',
      'en': 'Falling',
    },
    icon: '⬇️',
  },
  {
    id: 'teeth',
    name: {
      'zh-TW': '牙齒',
      'zh-CN': '牙齿',
      'en': 'Teeth',
    },
    icon: '🦷',
  },
  {
    id: 'death',
    name: {
      'zh-TW': '死亡',
      'zh-CN': '死亡',
      'en': 'Death',
    },
    icon: '💀',
  },
];

// 分页配置
export const PAGINATION_CONFIG = {
  defaultPageSize: 12,
  pageSizeOptions: [12, 24, 48],
  maxVisiblePages: 5,
} as const;

// 缓存配置
export const CACHE_CONFIG = {
  defaultRevalidate: 3600, // 1小时
  shortRevalidate: 300, // 5分钟
  longRevalidate: 86400, // 24小时
  staticRevalidate: 604800, // 7天
} as const;

// SEO配置（哥飞标准）
export const SEO_CONFIG = {
  title: {
    minLength: 55,
    maxLength: 60,
    keywordPosition: 6, // 关键词应在前6个字符中出现
  },
  description: {
    minLength: 140,
    maxLength: 155,
    keywordCount: 2, // 关键词应出现2次
  },
  url: {
    maxLength: 4, // URL最多4层目录
    separator: '-', // URL分隔符
  },
  internalLinks: {
    minCount: 8, // 每页至少8个内部链接
  },
} as const;

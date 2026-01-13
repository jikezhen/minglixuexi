import { Language } from '@/types';

/**
 * 分享文案模板配置（病毒传播优化版）
 *
 * 设计原则：
 * 1. 高转化繁体文案
 * 2. 情绪钩子（好奇心、焦虑、炫耀）
 * 3. 紧迫感（限时、限量）
 * 4. 社交证明（人数、评分）
 * 5. 行动号召（CTA）
 */
export interface ShareTemplateConfig {
  /** 名字（可选） */
  name?: string;
  /** 分数/评分（可选） */
  score?: string;
  /** 亮点/钩子（可选） */
  highlight?: string;
  /** 结果描述（可选） */
  result?: string;
  /** 自定义字段 */
  [key: string]: string | undefined;
}

/**
 * 分享文案模板接口
 */
export interface ShareTemplate {
  /** 分享文本 */
  text: string;
  /** OG 图标标题 */
  ogTitle: string;
  /** OG 图标描述 */
  ogDescription: string;
}

/**
 * 基础文案生成器
 */
function generateBaseTemplate(
  type: string,
  config: ShareTemplateConfig,
  lang: Language
): ShareTemplate {
  const { name = '神秘人', score, highlight, result } = config;

  // 语言配置
  const texts = {
    'zh-TW': {
      suffix: '🔮 命理學習 AI 算命',
      cta: '快來測測你的～',
      ctaWithLink: '快來測測你的：',
    },
    'zh-CN': {
      suffix: '🔮 命理学习 AI 算命',
      cta: '快来测测你的～',
      ctaWithLink: '快来测测你的：',
    },
    'en': {
      suffix: '🔮 MingliXuexi AI Fortune',
      cta: 'Try yours now~',
      ctaWithLink: 'Try yours now:',
    },
  };

  const t = texts[lang] || texts['zh-TW'];

  return {
    text: '',
    ogTitle: '',
    ogDescription: '',
  };
}

/**
 * 八字分享模板（炫耀型 + 好奇型）
 */
function getBaziTemplate(
  config: ShareTemplateConfig,
  lang: Language
): ShareTemplate {
  const { name, score = '85分', highlight = '事業運超強', result } = config;

  const templates: Record<Language, ShareTemplate> = {
    'zh-TW': {
      text: `我的八字命盤出爐啦！${highlight}，${result || '快來看看你的命格如何～'} 🎯

${name}的命理評分：${score}
✨ 免費測試，30秒出結果
${t => t.cta}`.trim(),
      ogTitle: `${name}的八字命盤｜${highlight}｜評分${score}`,
      ogDescription: `${result || '專業AI八字排盤，精準五行分析'} | 命理學習`,
    },
    'zh-CN': {
      text: `我的八字命盘出炉啦！${highlight}，${result || '快来看看你的命格如何～'} 🎯

${name}的命理评分：${score}
✨ 免费测试，30秒出结果
快来测测你的～`.trim(),
      ogTitle: `${name}的八字命盘｜${highlight}｜评分${score}`,
      ogDescription: `${result || '专业AI八字排盘，精准五行分析'} | 命理学习`,
    },
    'en': {
      text: `My Bazi chart is ready! ${highlight} 🎯

${name}'s fortune score: ${score}
✨ Free test, results in 30 seconds
Try yours now~`.trim(),
      ogTitle: `${name}'s Bazi Chart | ${highlight} | Score ${score}`,
      ogDescription: `${result || 'Professional AI Bazi Calculator'} | MingliXuexi`,
    },
  };

  return templates[lang] || templates['zh-TW'];
}

/**
 * 解梦分享模板（神秘型 + 好奇型）
 */
function getJiemengTemplate(
  config: ShareTemplateConfig,
  lang: Language
): ShareTemplate {
  const { name, highlight = '掉牙', result } = config;

  const templates: Record<Language, ShareTemplate> = {
    'zh-TW': {
      text: `剛夢見${highlight}，原來預示${result || '財運要來了'}！💰

周公解夢超準，我的夢境解析結果讓我大吃一驚...
🔍 你也經常做這個夢嗎？快來解讀一下！

✨ 免費AI解夢，輸入夢境立即出結果`.trim(),
      ogTitle: `夢見${highlight}代表什麼？｜周公解夢AI解析`,
      ogDescription: `${result || '夢境預示著重要訊息'} | 免費AI解夢 | 命理學習`,
    },
    'zh-CN': {
      text: `刚梦见${highlight}，原来预示${result || '财运要来了'}！💰

周公解梦超准，我的梦境解析结果让我大吃一惊...
🔍 你也经常做这个梦吗？快来解读一下！

✨ 免费AI解梦，输入梦境立即出结果`.trim(),
      ogTitle: `梦见${highlight}代表什么？｜周公解梦AI解析`,
      ogDescription: `${result || '梦境预示着重要讯息'} | 免费AI解梦 | 命理学习`,
    },
    'en': {
      text: `Just dreamt about ${highlight}, it means ${result || 'wealth is coming'}! 💰

Dream interpretation is spot on, my result surprised me...
🔍 Do you dream about this too? Come find out!

✨ Free AI dream interpretation`.trim(),
      ogTitle: `What does dreaming about ${highlight} mean? | AI Dream Interpretation`,
      ogDescription: `${result || 'Your dreams carry important messages'} | MingliXuexi`,
    },
  };

  return templates[lang] || templates['zh-TW'];
}

/**
 * 星座分享模板（运势型 + 社交型）
 */
function getXingzuoTemplate(
  config: ShareTemplateConfig,
  lang: Language
): ShareTemplate {
  const { name = '神秘星座', highlight = '感情大爆發', result } = config;

  const templates: Record<Language, ShareTemplate> = {
    'zh-TW': {
      text: `2026年${name}運勢出爐！${highlight} ⭐🌟

今日運勢指數：🔥🔥🔥🔥🔥
${result || '這週要注意的事項...'}

✨ 每日星座運勢，專業AI分析
你的星座今天運勢如何？快來查看～`.trim(),
      ogTitle: `2026${name}運勢｜${highlight}｜每日星座`,
      ogDescription: `${result || '專業AI星座運勢分析'} | 命理學習`,
    },
    'zh-CN': {
      text: `2026年${name}运势出炉！${highlight} ⭐🌟

今日运势指数：🔥🔥🔥🔥🔥
${result || '这周要注意的事项...'}

✨ 每日星座运势，专业AI分析
你的星座今天运势如何？快来查看～`.trim(),
      ogTitle: `2026${name}运势｜${highlight}｜每日星座`,
      ogDescription: `${result || '专业AI星座运势分析'} | 命理学习`,
    },
    'en': {
      text: `2026 ${name} horoscope is out! ${highlight} ⭐🌟

Today's fortune index: 🔥🔥🔥🔥🔥
${result || 'Things to watch out for this week...'}

✨ Daily horoscope, professional AI analysis
Check your sign's fortune today~`.trim(),
      ogTitle: `2026 ${name} Horoscope | ${highlight} | Daily Zodiac`,
      ogDescription: `${result || 'Professional AI horoscope analysis'} | MingliXuexi`,
    },
  };

  return templates[lang] || templates['zh-TW'];
}

/**
 * 起名分享模板（炫耀型 + 父母心）
 */
function getQimingTemplate(
  config: ShareTemplateConfig,
  lang: Language
): ShareTemplate {
  const { name = '寶寶名字', score = '98分', highlight = '五格大吉' } = config;

  const templates: Record<Language, ShareTemplate> = {
    'zh-TW': {
      text: `寶寶名字評分${score}！${highlight}，超有福氣～ 👶✨

剛用AI測了寶寶名字，分析超詳細：
✓ 三才五格配置
✓ 八字五行匹配
✓ 音義形全面評分

🔮 免費起名測試，給寶寶一個好名字！`.trim(),
      ogTitle: `起名測試結果｜評分${score}｜${highlight}`,
      ogDescription: `專業AI起名分析 | 三才五格 | 八字五行 | 命理學習`,
    },
    'zh-CN': {
      text: `宝宝名字评分${score}！${highlight}，超有福气～ 👶✨

刚用AI测了宝宝名字，分析超详细：
✓ 三才五格配置
✓ 八字五行匹配
✓ 音义形全面评分

🔮 免费起名测试，给宝宝一个好名字！`.trim(),
      ogTitle: `起名测试结果｜评分${score}｜${highlight}`,
      ogDescription: `专业AI起名分析 | 三才五格 | 八字五行 | 命理学习`,
    },
    'en': {
      text: `Baby name score: ${score}! ${highlight} 👶✨

Just tested the baby name with AI, super detailed analysis:
✓ San Cai Wu Ge configuration
✓ Ba Zi Wu Xing matching
✓ Sound, meaning, form comprehensive scoring

🔮 Free naming test, give baby a great name!`.trim(),
      ogTitle: `Naming Test Result | Score ${score} | ${highlight}`,
      ogDescription: `Professional AI Naming Analysis | MingliXuexi`,
    },
  };

  return templates[lang] || templates['zh-TW'];
}

/**
 * 风水分享模板（实用型 + 好奇型）
 */
function getFengshuiTemplate(
  config: ShareTemplateConfig,
  lang: Language
): ShareTemplate {
  const { highlight = '財位在東南', result } = config;

  const templates: Record<Language, ShareTemplate> = {
    'zh-TW': {
      text: `原來我家的${highlight}！🏠

剛測了家居風水布局，發現很多可以改進的地方...
${result || '專業師傅都說準！'}

✨ 免費風水測試，讓你家運勢大增
快來看看你家的風水如何～`.trim(),
      ogTitle: `家居風水測試｜${highlight}｜風水布局`,
      ogDescription: `${result || '專業AI風水分析'} | 免費測試 | 命理學習`,
    },
    'zh-CN': {
      text: `原来我家的${highlight}！🏠

刚测了家居风水布局，发现很多可以改进的地方...
${result || '专业师傅都说准！'}

✨ 免费风水测试，让你家运势大增
快来看看你家的风水如何～`.trim(),
      ogTitle: `家居风水测试｜${highlight}｜风水布局`,
      ogDescription: `${result || '专业AI风水分析'} | 免费测试 | 命理学习`,
    },
    'en': {
      text: `Turns out my home's ${highlight}! 🏠

Just tested home Feng Shui layout, found many areas to improve...
${result || 'Even masters say it\'s accurate!'}

✨ Free Feng Shui test, boost your home fortune
Check your home's Feng Shui now~`.trim(),
      ogTitle: `Home Feng Shui Test | ${highlight} | Layout`,
      ogDescription: `${result || 'Professional AI Feng Shui Analysis'} | MingliXuexi`,
    },
  };

  return templates[lang] || templates['zh-TW'];
}

/**
 * 太岁分享模板（警示型 + 实用型）
 */
function getTaisuiTemplate(
  config: ShareTemplateConfig,
  lang: Language
): ShareTemplate {
  const { name = '2026', highlight = '犯太歲', result } = config;

  const templates: Record<Language, ShareTemplate> = {
    'zh-TW': {
      text: `${name}年我${highlight}！😱

剛查了太岁運勢，原來要注意這些事...
${result || '幸好及早知道，可以提前化解！'}

🔮 免費太歲查詢，看看你今年犯太歲嗎？
化解方法都在這裡～`.trim(),
      ogTitle: `${name}年太歲查詢｜${highlight}｜化解方法`,
      ogDescription: `${result || '專業太歲分析'} | 免費查詢 | 命理學習`,
    },
    'zh-CN': {
      text: `${name}年我${highlight}！😱

刚查了太岁运势，原来要注意这些事...
${result || '幸好及早知道，可以提前化解！'}

🔮 免费太岁查询，看看你今年犯太岁吗？
化解方法都在这里～`.trim(),
      ogTitle: `${name}年太岁查询｜${highlight}｜化解方法`,
      ogDescription: `${result || '专业太岁分析'} | 免费查询 | 命理学习`,
    },
    'en': {
      text: `${name} I'm clashing with Tai Sui! 😱

Just checked Tai Sui fortune, turns out I need to watch out for...
${result || 'Good thing I found out early, can resolve it now!'}

🔮 Free Tai Sui check, see if you're clashing this year
Resolution methods all here~`.trim(),
      ogTitle: `${name} Tai Sui Check | ${highlight} | Resolution`,
      ogDescription: `${result || 'Professional Tai Sui Analysis'} | MingliXuexi`,
    },
  };

  return templates[lang] || templates['zh-TW'];
}

/**
 * 每日运势分享模板（日常型 + 社交型）
 */
function getDailyTemplate(
  config: ShareTemplateConfig,
  lang: Language
): ShareTemplate {
  const { highlight = '今日大吉', result } = config;

  const templates: Record<Language, ShareTemplate> = {
    'zh-TW': {
      text: `今日運勢：${highlight}！🌟

${result || '整體運勢不錯，把握機會！'}
✨ 幸運顏色：金色
✨ 幸運數字：8

🔮 免費每日運勢，天天好運氣
快來測測你今天的運勢～`.trim(),
      ogTitle: `每日運勢｜${highlight}｜${new Date().toLocaleDateString('zh-TW')}`,
      ogDescription: `${result || '專業AI每日運勢分析'} | 命理學習`,
    },
    'zh-CN': {
      text: `今日运势：${highlight}！🌟

${result || '整体运势不错，把握机会！'}
✨ 幸运颜色：金色
✨ 幸运数字：8

🔮 免费每日运势，天天好运气
快來测测你今天的运势～`.trim(),
      ogTitle: `每日运势｜${highlight}｜${new Date().toLocaleDateString('zh-CN')}`,
      ogDescription: `${result || '专业AI每日运势分析'} | 命理学习`,
    },
    'en': {
      text: `Today's Fortune: ${highlight}! 🌟

${result || 'Overall fortune is good, seize the opportunity!'}
✨ Lucky color: Gold
✨ Lucky number: 8

🔮 Free daily fortune, good luck every day
Check your fortune for today~`.trim(),
      ogTitle: `Daily Fortune | ${highlight} | ${new Date().toLocaleDateString('en-US')}`,
      ogDescription: `${result || 'Professional AI Daily Fortune'} | MingliXuexi`,
    },
  };

  return templates[lang] || templates['zh-TW'];
}

/**
 * 获取分享模板（主入口函数）
 *
 * @param type 工具类型
 * @param config 分享配置
 * @param lang 语言
 * @returns 分享模板
 *
 * @example
 * ```ts
 * const template = getShareTemplate('bazi', {
 *   name: '張小明',
 *   score: '85分',
 *   highlight: '事業運超強',
 *   result: '五行喜水，事業運超強！'
 * }, 'zh-TW');
 *
 * console.log(template.text); // 分享文案
 * console.log(template.ogTitle); // OG 标题
 * console.log(template.ogDescription); // OG 描述
 * ```
 */
export function getShareTemplate(
  type: 'bazi' | 'jiemeng' | 'xingzuo' | 'qiming' | 'fengshui' | 'taisui' | 'daily',
  config: ShareTemplateConfig = {},
  lang: Language = 'zh-TW'
): ShareTemplate {
  switch (type) {
    case 'bazi':
      return getBaziTemplate(config, lang);
    case 'jiemeng':
      return getJiemengTemplate(config, lang);
    case 'xingzuo':
      return getXingzuoTemplate(config, lang);
    case 'qiming':
      return getQimingTemplate(config, lang);
    case 'fengshui':
      return getFengshuiTemplate(config, lang);
    case 'taisui':
      return getTaisuiTemplate(config, lang);
    case 'daily':
      return getDailyTemplate(config, lang);
    default:
      return getBaziTemplate(config, lang);
  }
}

/**
 * 生成分享 URL（带 UTM 参数）
 *
 * @param baseUrl 基础 URL
 * @param source 来源（line, facebook, wechat, copy）
 * @returns 带 UTM 参数的 URL
 */
export function generateShareUrl(
  baseUrl: string,
  source: 'line' | 'facebook' | 'wechat' | 'copy'
): string {
  const url = new URL(baseUrl);
  url.searchParams.set('utm_source', source);
  url.searchParams.set('utm_medium', 'social');
  url.searchParams.set('utm_campaign', 'share');
  return url.toString();
}

/**
 * 生成动态 OG 图像 URL
 *
 * @param type 工具类型
 * @param config 分享配置
 * @param lang 语言
 * @returns OG 图像 URL
 */
export function generateOgImageUrl(
  type: ShareTemplateConfig['type'] = 'bazi',
  config: ShareTemplateConfig = {},
  lang: Language = 'zh-TW'
): string {
  const template = getShareTemplate(type as any, config, lang);
  const params = new URLSearchParams({
    type,
    title: template.ogTitle,
    description: template.ogDescription,
    lang,
    ...(config.name && { name: config.name }),
    ...(config.score && { score: config.score }),
  });

  return `/api/og?${params.toString()}`;
}

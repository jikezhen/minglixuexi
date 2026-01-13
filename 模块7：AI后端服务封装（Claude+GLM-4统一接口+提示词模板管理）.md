你是高级AI后端工程师，精通Node.js + TypeScript + Prisma，为"命理學習"（minglixuexi.com）构建安全的AI服务层。**所有AI调用必须后端完成（保护API密钥），前端页面使用静态生成，AI结果通过API动态获取。**

核心要求：
1. 所有AI调用必须后端完成（保护API密钥）
2. 支持Claude-3.5-Sonnet 和 GLM-4 双模型（可切换，主用Claude，备用GLM）
3. 每种算命工具都有独立、优化的系统提示词模板（繁体中文输出）
4. 输出JSON结构化结果，便于前端渲染（包括文字解读 + K线数据点）

请创建以下文件：

1. lib/ai/client.ts
   - 统一AI客户端类，支持claude()和glm()方法
   - 从环境变量读取 ANTHROPIC_API_KEY 和 ZHIPU_API_KEY
   - 自动重试 + 超时处理

2. lib/ai/prompts.ts
   - 导出所有提示词模板对象：
     - BAZI_HISTORY（八字历史运势轨迹）：输入排盘数据 → 输出过去20年好坏年份 + K线数据点（数组[{year:2020, score:85, desc:"事業大發"}...]）
     - BAZI_FUTURE（未来预测，付费）
     - JIEMENG（周公解梦 + 心理分析）
     - QIMING（起名建议 + 五格评分）
     - DAILY_YUNSHI（每日运势）

   每个模板必须：
   - 专业命理语气（繁体）
   - 强调正面引导、不吓唬用户
   - 输出严格JSON格式：{ interpretation: string, chartData?: array, suggestions: array }

3. app/api/ai/bazi/history/route.ts（POST）
   - 接收 { birthData, recordId }
   - 检查用户是否已付费（查Order表）
   - 未付费返回 { paid: false }
   - 已付费调用AI → 保存结果到CalculationRecord → 返回JSON

4. 类似API路由：/api/ai/jiemeng、/api/ai/qiming 等

5. utils/baziRankPan.ts（八字排盘算法）
   - 纯JS实现生辰八字排盘（年月日时柱、天干地支、五行等），无需AI

所有提示词必须高度优化，避免幻觉，确保输出稳定JSON。

请输出以上所有文件完整代码。
# AI服務層實現總結

## 已創建的文件

### 1. 核心AI客戶端
**`lib/ai/client.ts`** - 統一AI客戶端類
- 支持Claude-3.5-Sonnet和GLM-4雙模型
- 自動重試和超時處理
- 智能故障轉移（Claude失敗時自動切換GLM）
- JSON響應解析工具
- 單例模式實現

### 2. 提示詞模板
**`lib/ai/prompts.ts`** - 所有AI提示詞模板
- `BAZI_HISTORY` - 八字歷史運勢（過去20年K線數據）
- `BAZI_FUTURE` - 八字未來運勢預測（付費）
- `JIEMENG` - 周公解夢 + 心理分析
- `QIMING` - 起名建議 + 五格評分
- `DAILY_YUNSHI` - 每日運勢

### 3. 八字排盤算法
**`utils/baziRankPan.ts`** - 純JavaScript實現的八字排盤
- 年月日時四柱計算
- 天干地支計算
- 五行分布分析
- 日主強弱判斷
- 十神計算
- 生肖和星座計算
- 納音五行

### 4. API路由

#### `app/api/ai/bazi/history/route.ts`
- 計算過去20年運勢數據
- 輸出K線圖數據點
- 付費功能

#### `app/api/ai/jiemeng/route.ts`
- 周公解夢傳統解釋
- 現代心理學分析
- 免費功能

#### `app/api/ai/qiming/route.ts`
- 智能起名建議
- 五格剖象法分析
- 五行配合分析
- 付費功能

#### `app/api/ai/daily-yunshi/route.ts`
- 每日運勢計算
- 四大維度分析（事業、財運、感情、健康）
- 免費功能（每日限3次）

## 環境變量配置

已更新 `.env.example` 添加：

```bash
# Anthropic Claude API Key（主要AI模型）
ANTHROPIC_API_KEY="your-anthropic-api-key"

# 智譜AI GLM API Key（備用AI模型）
ZHIPU_API_KEY="your-glm-api-key"
```

## API使用方式

### 1. 八字歷史運勢
```typescript
POST /api/ai/bazi/history
{
  "birthData": {
    "birthDate": "1990-01-01",
    "birthTime": "12:00",
    "gender": "男",
    "birthLocation": "台灣台北"
  }
}
```

### 2. 周公解夢
```typescript
POST /api/ai/jiemeng
{
  "dream": {
    "content": "夢見自己在大海中游泳...",
    "emotion": "平靜",
    "frequency": "一次"
  },
  "dreamer": {
    "age": 30,
    "gender": "女"
  }
}
```

### 3. 起名建議
```typescript
POST /api/ai/qiming
{
  "baby": {
    "surname": "陳",
    "gender": "男",
    "birthDate": "2025-01-01",
    "birthTime": "08:30"
  },
  "preferences": {
    "style": "文藝",
    "characters": 3
  }
}
```

### 4. 每日運勢
```typescript
POST /api/ai/daily-yunshi
{
  "birthDate": "1990-01-01"
}
```

## 安全特性

1. **所有AI調用後端完成** - API密鑰永不暴露給前端
2. **用戶身份驗證** - 使用NextAuth v5驗證用戶登錄狀態
3. **付費檢查** - 付費功能需要驗證訂單狀態
4. **輸入驗證** - 所有輸入參數都經過嚴格驗證
5. **速率限制** - 每日運勢限制每日免費查詢次數
6. **結果緩存** - 相同請求返回緩存結果，節省API調用

## AI模型切換策略

- **優先使用Claude** - 主力模型，輸出質量高
- **GLM作為備用** - Claude失敗時自動切換
- **每日運勢用GLM** - 簡單查詢使用成本更低的GLM

## 輸出格式

所有AI響應都為結構化JSON：

```typescript
{
  interpretation: string,    // 文字解讀
  chartData?: array,         // 圖表數據
  suggestions?: array,       // 建議列表
  summary?: object           // 總結信息
}
```

## 下一步

1. 配置AI API密鑰（`.env`文件）
2. 測試各個API端點
3. 創建前端頁面調用這些API
4. 添加更多提示詞模板（如太歲解析、風水諮詢等）

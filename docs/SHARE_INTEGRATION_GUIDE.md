# 病毒式分享系统集成指南

本文档说明如何将病毒式分享系统集成到命理学习的其他 AI 工具页面。

## 已创建的文件

### 1. 组件文件

- **`components/ShareButtons.tsx`** - 分享按钮组件
  - 支持 Line、Facebook、微信、复制链接
  - 三种尺寸：default、compact、large
  - 自动显示邀请文案（裂变钩子）

- **`components/PostPaymentShareModal.tsx`** - 付费后分享弹窗
  - "分享到Line群，可再免費測一次"
  - 30秒倒计时紧迫感
  - 社交证明

### 2. 库文件

- **`lib/shareTemplates.ts`** - 分享文案模板
  - 7种工具类型的文案模板
  - 繁体、简体、英文三语言支持
  - 高转化情绪钩子设计

### 3. API 路由

- **`app/api/og/route.tsx`** - 动态 OG 图像生成
  - Vercel Edge Runtime
  - 支持参数：type、title、subtitle、description、score、name、lang

### 4. 示例集成

- **`app/bazi/calculator/BaziCalculatorClient.tsx`** - 完整集成示例

## 集成步骤

### 步骤 1: 在结果页添加分享按钮

```tsx
import { ShareButtons } from '@/components/ShareButtons';
import { PostPaymentShareModal, usePostPaymentShare } from '@/components/PostPaymentShareModal';

function MyToolResult() {
  const [result, setResult] = useState(null);
  const [userName, setUserName] = useState('神秘人');

  // 付费后分享弹窗
  const { showModal: showPostPaymentModal, openModal, closeModal } = usePostPaymentShare();

  // 处理付费成功
  const handlePaymentSuccess = () => {
    openModal();
  };

  // 处理分享成功
  const handleShareSuccess = () => {
    // 给用户额外免费次数
    console.log('分享成功，发放奖励');
  };

  return (
    <>
      {/* 结果内容 */}
      {result && (
        <div>
          {/* 你的结果展示 */}
          <div>...</div>

          {/* 分享按钮组 */}
          <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 text-center flex items-center justify-center gap-2">
              <span>🎁</span>
              分享您的測試結果
            </h3>
            <ShareButtons
              type="jiemeng" // 工具类型
              data={{
                name: userName,
                highlight: '財運要來了',
                result: result.description,
              }}
              lang="zh-TW"
              showInvite
            />
          </div>
        </div>
      )}

      {/* 付费后分享弹窗 */}
      <PostPaymentShareModal
        isOpen={showPostPaymentModal}
        onClose={closeModal}
        type="jiemeng"
        data={{
          name: userName,
          highlight: '財運要來了',
          result: result?.description,
        }}
        lang="zh-TW"
        onShareSuccess={handleShareSuccess}
      />
    </>
  );
}
```

### 步骤 2: 动态更新 Meta 标签（可选）

如果要在用户查看结果时动态更新页面 meta 标签（用于更好的社交分享）：

```tsx
import { useEffect } from 'react';
import { getShareTemplate } from '@/lib/shareTemplates';

useEffect(() => {
  if (showResult && result) {
    const template = getShareTemplate('jiemeng', {
      name: userName,
      highlight: '財運要來了',
      result: result.description,
    }, 'zh-TW');

    // 更新页面标题
    document.title = template.ogTitle;

    // 更新 meta 标签
    updateMetaTag('og:title', template.ogTitle);
    updateMetaTag('og:description', template.ogDescription);
    updateMetaTag('og:image', `${window.location.origin}/api/og?type=jiemeng&title=${encodeURIComponent('夢見掉牙')}&lang=zh-TW`);
  }
}, [showResult, result]);

const updateMetaTag = (property: string, content: string) => {
  let element = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute('property', property);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};
```

## 工具类型与数据配置

### 八字 (bazi)

```tsx
<ShareButtons
  type="bazi"
  data={{
    name: '張小明',
    score: '85分',
    highlight: '事業運超強',
    result: '五行喜水，事業運超強！',
  }}
/>
```

### 解梦 (jiemeng)

```tsx
<ShareButtons
  type="jiemeng"
  data={{
    name: '神秘夢境',
    highlight: '掉牙',
    result: '財運要來了',
  }}
/>
```

### 星座 (xingzuo)

```tsx
<ShareButtons
  type="xingzuo"
  data={{
    name: '雙魚座',
    highlight: '感情大爆發',
    result: '今日運勢不錯',
  }}
/>
```

### 起名 (qiming)

```tsx
<ShareButtons
  type="qiming"
  data={{
    name: '寶寶名字',
    score: '98分',
    highlight: '五格大吉',
  }}
/>
```

### 风水 (fengshui)

```tsx
<ShareButtons
  type="fengshui"
  data={{
    highlight: '財位在東南',
    result: '專業師傅都說準',
  }}
/>
```

### 太岁 (taisui)

```tsx
<ShareButtons
  type="taisui"
  data={{
    name: '2026',
    highlight: '犯太歲',
    result: '及早化解',
  }}
/>
```

### 每日运势 (daily)

```tsx
<ShareButtons
  type="daily"
  data={{
    highlight: '今日大吉',
    result: '整體運勢不錯',
  }}
/>
```

## 组件 Props

### ShareButtons

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| type | `'bazi' \| 'jiemeng' \| 'xingzuo' \| 'qiming' \| 'fengshui' \| 'taisui' \| 'daily'` | 必填 | 工具类型 |
| data | `ShareTemplateConfig` | `{}` | 分享数据 |
| url | `string` | 当前页面 URL | 自定义分享链接 |
| lang | `'zh-TW' \| 'zh-CN' \| 'en'` | `'zh-TW'` | 语言 |
| showInvite | `boolean` | `true` | 是否显示邀请文案 |
| variant | `'default' \| 'compact' \| 'large'` | `'default'` | 按钮尺寸 |
| className | `string` | `''` | 额外的类名 |

### PostPaymentShareModal

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| isOpen | `boolean` | 必填 | 是否显示 |
| onClose | `() => void` | 必填 | 关闭回调 |
| type | `'bazi' \| 'jiemeng' \| ...` | 必填 | 工具类型 |
| data | `ShareTemplateConfig` | `{}` | 分享数据 |
| lang | `'zh-TW' \| 'zh-CN' \| 'en'` | `'zh-TW'` | 语言 |
| onShareSuccess | `() => void` | `undefined` | 分享成功回调 |

## 快速集成到其他页面

### 解梦页面

```tsx
// app/jiemeng/calculator/DreamInterpreterClient.tsx

import { ShareButtons } from '@/components/ShareButtons';
import { PostPaymentShareModal, usePostPaymentShare } from '@/components/PostPaymentShareModal';

// 在结果展示后添加
{showResult && result && (
  <>
    {/* 原有结果展示 */}
    <div>...</div>

    {/* 分享按钮 */}
    <ShareButtons
      type="jiemeng"
      data={{
        highlight: result.dreamType,
        result: result.interpretation,
      }}
    />
  </>
)}
```

### 星座页面

```tsx
// app/xingzuo/page.tsx

import { ShareButtons } from '@/components/ShareButtons';

<ShareButtons
  type="xingzuo"
  data={{
    name: selectedSign,
    highlight: result.fortuneLevel,
    result: result.dailyForecast,
  }}
/>
```

## 自定义分享文案

如果需要自定义分享文案，可以直接修改 `lib/shareTemplates.ts` 中的模板：

```typescript
function getJiemengTemplate(
  config: ShareTemplateConfig,
  lang: Language
): ShareTemplate {
  const { highlight = '掉牙', result } = config;

  return {
    'zh-TW': {
      text: `你的自定义文案...`,
      ogTitle: `你的自定义标题`,
      ogDescription: `你的自定义描述`,
    },
    // ...
  }[lang];
}
```

## 测试分享功能

1. **本地测试**:
   ```bash
   npm run dev
   ```

2. **测试 OG 图像**:
   ```
   http://localhost:3000/api/og?type=bazi&title=測試&lang=zh-TW
   ```

3. **测试分享按钮**:
   - 访问任意工具页面
   - 填写表单并查看结果
   - 点击分享按钮测试

4. **测试付费后弹窗**:
   - 点击付费按钮
   - 查看弹窗是否正确显示

## 常见问题

### Q: 如何添加新的分享平台？

A: 在 `ShareButtons.tsx` 中添加新的按钮和处理函数：

```typescript
const handleShareTwitter = () => {
  const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(template.text)}&url=${encodeURIComponent(shareUrl)}`;
  window.open(url, '_blank');
};

// 在 JSX 中添加按钮
<button onClick={handleShareTwitter}>
  分享到 Twitter
</button>
```

### Q: 如何修改分享按钮样式？

A: 修改 `ShareButtons.tsx` 中的按钮 className：

```typescript
className={`${sizeClass} flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 ...`}
```

### Q: 如何添加更多语言？

A: 在 `shareTemplates.ts` 中的每个模板函数添加新的语言分支：

```typescript
const templates: Record<Language, ShareTemplate> = {
  'zh-TW': { ... },
  'zh-CN': { ... },
  'en': { ... },
  'ja': { // 新语言
    text: `...`,
    ogTitle: `...`,
    ogDescription: `...`,
  },
};
```

## 需要帮助？

如有问题，请查看：
- `/public/fonts/README.md` - 字体文件说明
- `/lib/generateOgImage.ts` - OG 图像生成代码注释
- `/app/bazi/calculator/BaziCalculatorClient.tsx` - 完整集成示例

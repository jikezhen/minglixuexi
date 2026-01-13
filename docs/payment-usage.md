# 命理學習 - Stripe 支付系統使用指南

## 📋 目錄

1. [系統概述](#系統概述)
2. [環境配置](#環境配置)
3. [文件結構](#文件結構)
4. [商品配置](#商品配置)
5. [使用範例](#使用範例)
6. [Webhook 設置](#webhook-設置)
7. [測試流程](#測試流程)

---

## 系統概述

本支付系統集成 **Stripe** 作為支付閘道，支援：
- **台幣 (TWD)**：台灣用戶
- **港幣 (HKD)**：香港用戶
- **美元 (USD)**：國際用戶

所有支付相關頁面使用 **SSR（動態渲染）**，其他頁面保持靜態生成。

---

## 環境配置

### 1. 獲取 Stripe 金鑰

前往 [Stripe Dashboard](https://dashboard.stripe.com/apikeys) 獲取：

```
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
```

### 2. 設置 Webhook

在 Stripe Dashboard 創建 Webhook 端點：

```
URL: https://yourdomain.com/api/payment/webhook
Events:
  - payment_intent.succeeded
  - payment_intent.payment_failed
  - charge.refunded
```

複製 **Webhook Secret**：

```
STRIPE_WEBHOOK_SECRET="whsec_..."
```

### 3. 更新 .env 文件

```bash
# .env.local（本地開發）
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# .env.production（正式環境）
STRIPE_SECRET_KEY="sk_live_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

---

## 文件結構

```
├── lib/
│   └── payment.ts                    # 支付核心邏輯（商品配置、訂單管理）
├── app/api/payment/
│   ├── create/route.ts              # 創建 Payment Intent API
│   ├── webhook/route.ts             # Stripe Webhook 處理
│   └── check-access/route.ts        # 檢查付費狀態 API
├── components/
│   ├── PaymentButton.tsx            # 客戶端支付按鈕
│   └── PaywallModal.tsx             # 付費牆彈窗
├── middleware/
│   └── paymentGuard.ts              # API 付費牆中間件
└── app/payment/
    └── success/page.tsx             # 支付成功頁面
```

---

## 商品配置

目前支援的商品：

| 商品代碼 | 名稱 | 台幣 | 港幣 | 美元 |
|---------|------|------|------|------|
| `BAZI_FUTURE` | 八字未來運勢詳批 | NT$299 | HK$75 | US$10 |
| `DETAILED_YUNSHI` | 詳細歷史運勢K線圖 | NT$199 | HK$50 | US$7 |
| `JIEMENG` | 解夢深度分析 | NT$99 | HK$25 | US$3 |
| `QIMING` | 起名完整方案 | NT$399 | HK$100 | US$13 |

---

## 使用範例

### 範例 1：在前端工具頁面使用付費牆

```tsx
// app/bazi/calculate/page.tsx
'use client';

import { useState } from 'react';
import { PaywallModal, usePaywall } from '@/components/PaywallModal';
import { checkPaymentAccessClient } from '@/middleware/paymentGuard';

export default function BaziCalculatePage() {
  const [hasAccess, setHasAccess] = useState(false);
  const { showPaywall, PaywallComponent } = usePaywall();

  // 檢查付費狀態
  useEffect(() => {
    const checkAccess = async () => {
      const result = await checkPaymentAccessClient('BAZI_FUTURE');
      setHasAccess(result.hasAccess);
    };
    checkAccess();
  }, []);

  const handleUnlock = () => {
    if (hasAccess) {
      // 已支付，顯示完整內容
      showFullContent();
    } else {
      // 未支付，顯示付費牆
      showPaywall('BAZI_FUTURE');
    }
  };

  return (
    <div>
      {/* 基礎結果（免費） */}
      <div className="basic-result">
        <h3>基礎八字解析</h3>
        <p>天干：甲乙丙丁...</p>
      </div>

      {/* 詳細內容（付費） */}
      {!hasAccess ? (
        <button onClick={handleUnlock} className="unlock-btn">
          🔒 解鎖未來10年運勢詳批
        </button>
      ) : (
        <div className="detailed-result">
          <h3>未來10年運勢詳批</h3>
          <p>2025年：事業運旺...</p>
          <p>2026年：感情運...</p>
          {/* 完整付費內容 */}
        </div>
      )}

      {/* 付費牆彈窗 */}
      <PaywallComponent />
    </div>
  );
}
```

### 範例 2：在 API 路由使用付費牆中間件

```tsx
// app/api/bazi/future/route.ts
import { withPaymentGuard } from '@/middleware/paymentGuard';
import { NextResponse } from 'next/server';

// 使用裝飾器保護 API
export const POST = withPaymentGuard('BAZI_FUTURE', async (request, context, userId) => {
  // 用戶已支付，執行業務邏輯
  const data = await generateFutureBazi(userId);

  return NextResponse.json({
    success: true,
    data,
  });
});
```

### 範例 3：直接使用支付按鈕

```tsx
// components/UpgradeButton.tsx
import { PaymentButton } from '@/components/PaymentButton';

export function UpgradeButton() {
  return (
    <PaymentButton
      productCode="BAZI_FUTURE"
      currency="TWD"
      onSuccess={(orderId) => {
        console.log('支付成功，訂單ID:', orderId);
      }}
      onError={(error) => {
        console.error('支付失敗:', error);
      }}
    />
  );
}
```

### 範例 4：檢查用戶付費狀態

```tsx
// 服務端檢查
import { checkUserAccess } from '@/lib/payment';

const hasAccess = await checkUserAccess(userId, 'BAZI_FUTURE');

if (!hasAccess) {
  return NextResponse.json({ error: '需要付費' }, { status: 403 });
}
```

---

## Webhook 設置

### 1. 本地測試使用 Stripe CLI

```bash
# 安裝 Stripe CLI
brew install stripe/stripe-cli/stripe

# 登入
stripe login

# 轉發 Webhook 到本地
stripe listen --forward-to localhost:3000/api/payment/webhook

# 複製 Webhook Secret 到 .env.local
STRIPE_WEBHOOK_SECRET="whsec_..."
```

### 2. 正式環境設置

在 Stripe Dashboard 設置：

```
https://yourdomain.com/api/payment/webhook
```

監聽事件：
- `payment_intent.succeeded`：更新訂單為已付款
- `payment_intent.payment_failed`：標記訂單過期
- `charge.refunded`：處理退款

---

## 測試流程

### 1. 測試信用卡號碼

Stripe 提供測試卡號：

| 卡號 | 描述 |
|-----|------|
| `4242 4242 4242 4242` | 成功付款 |
| `4000 0000 0000 0002` | 付款被拒 |
| `4000 0000 0000 9995` | 金额不足 |

其他資訊可隨意填寫（如 CVC: 任意3位數, 日期: 未來日期）

### 2. 測試步驟

```bash
# 1. 啟動開發伺服器
npm run dev

# 2. 啟動 Stripe CLI（另一個終端）
stripe listen --forward-to localhost:3000/api/payment/webhook

# 3. 訪問支付頁面
http://localhost:3000/bazi/calculate

# 4. 點擊「解鎖詳細內容」
# 5. 使用測試卡號付款
# 6. 確認訂單狀態更新
```

### 3. 驗證訂單

```sql
-- 查看訂單
SELECT * FROM orders WHERE userId = '...' ORDER BY createdAt DESC;

-- 應該看到 status = 'PAID'
```

---

## 安全性

✅ **Webhook 簽名驗證**：所有 Webhook 請求都驗證 Stripe 簽名
✅ **用戶認證**：創建支付前驗證用戶登入狀態
✅ **金額驗證**：僅允許預設商品價格
✅ **HTTPS 僅**：正式環境強制 HTTPS

---

## 幣別支持

| 幣別 | Stripe 最小單位 | 處理方式 |
|-----|----------------|---------|
| TWD | 1 元 | 不需 ×100 |
| HKD | 1 元 | 不需 ×100 |
| USD | 1 分 | 需要 ×100 |

系統已自動處理幣別轉換。

---

## 下一步

1. **階段 2**：集成綠界科技（台灣本地支付）
2. **階段 3**：集成 PayPal（香港/國際）
3. **階段 4**：支援支付寶/微信支付（大陸用戶）

---

## 問題排查

### 支付失敗
- 檢查 Stripe Secret Key 是否正確
- 確認 Webhook Secret 是否設置
- 查看 Dashboard 日誌

### Webhook 未觸發
- 確認 URL 可公開訪問
- 檢查 Stripe CLI 是否運行（本地測試）
- 驗證 Webhook Secret

### 訂單狀態未更新
- 檢查 Webhook 處理邏輯
- 確認資料庫連線
- 查看伺服器日誌

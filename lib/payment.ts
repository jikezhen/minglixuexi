/**
 * 支付系統核心模組
 * 支援 Stripe 付款（台幣/港幣/美元）
 * 面向台灣/香港用戶，支援測試模式
 */

import Stripe from 'stripe';
import { prisma } from './prisma';

// ============================================
// 類型定義
// ============================================

export type ProductCode =
  | 'BAZI_FUTURE'
  | 'DETAILED_YUNSHI'
  | 'JIEMENG'
  | 'QIMING';

export interface ProductInfo {
  code: ProductCode;
  name: string;
  description: string;
  priceTWD: number;
  priceHKD: number;
  priceUSD: number;
  productType: string;
}

export interface CreatePaymentParams {
  userId: string;
  productCode: ProductCode;
  currency?: 'TWD' | 'HKD' | 'USD';
  metadata?: Record<string, string>;
}

export interface PaymentResult {
  success: boolean;
  clientSecret?: string;
  orderId?: string;
  error?: string;
}

// ============================================
// 商品配置
// ============================================

export const PRODUCTS: Record<ProductCode, ProductInfo> = {
  BAZI_FUTURE: {
    code: 'BAZI_FUTURE',
    name: '八字未來運勢詳批',
    description: '深度解析未來10年事業、財運、感情整體運勢走向',
    priceTWD: 299,
    priceHKD: 75,
    priceUSD: 10,
    productType: 'BAZI_FUTURE',
  },
  DETAILED_YUNSHI: {
    code: 'DETAILED_YUNSHI',
    name: '詳細歷史運勢K線圖',
    description: '完整10年歷史運勢走勢圖，包含吉凶註解與轉折點分析',
    priceTWD: 199,
    priceHKD: 50,
    priceUSD: 7,
    productType: 'DETAILED_YUNSHI',
  },
  JIEMENG: {
    code: 'JIEMENG',
    name: '解夢深度分析',
    description: 'AI夢境解析，揭示潛意識訊息與未來預兆',
    priceTWD: 99,
    priceHKD: 25,
    priceUSD: 3,
    productType: 'JIEMENG',
  },
  QIMING: {
    code: 'QIMING',
    name: '起名完整方案',
    description: '專業八字起名，包含名字寓意、五行配置與運勢影響',
    priceTWD: 399,
    priceHKD: 100,
    priceUSD: 13,
    productType: 'QIMING',
  },
};

// ============================================
// Stripe 初始化
// ============================================

let stripeInstance: Stripe | null = null;

const getStripe = () => {
  if (stripeInstance) {
    return stripeInstance;
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error('Stripe Secret Key 未設置');
  }

  stripeInstance = new Stripe(secretKey, {
    apiVersion: '2024-11-20.acacia',
    typescript: true,
  });

  return stripeInstance;
};

export const stripe = getStripe;

// ============================================
// 幣別轉換
// ============================================

export function getPriceInCurrency(productCode: ProductCode, currency: string = 'TWD'): number {
  const product = PRODUCTS[productCode];

  switch (currency) {
    case 'HKD':
      return product.priceHKD;
    case 'USD':
      return product.priceUSD;
    case 'TWD':
    default:
      return product.priceTWD;
  }
}

export function formatPrice(amount: number, currency: string): string {
  const symbols: Record<string, string> = {
    TWD: 'NT$',
    HKD: 'HK$',
    USD: 'US$',
  };

  return `${symbols[currency] || currency}${amount}`;
}

// ============================================
// 訂單號生成
// ============================================

export function generateOrderNumber(): string {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(Math.random() * 99999).toString().padStart(5, '0');
  return `ORD-${dateStr}-${random}`;
}

// ============================================
// 創建訂單
// ============================================

export async function createOrder(params: {
  userId: string;
  productCode: ProductCode;
  amount: number;
  currency: string;
  metadata?: Record<string, string>;
}) {
  const { userId, productCode, amount, currency, metadata } = params;
  const product = PRODUCTS[productCode];

  const order = await prisma.order.create({
    data: {
      userId,
      orderNumber: generateOrderNumber(),
      amount,
      currency,
      status: 'PENDING',
      productType: product.productType as any,
      productDetails: {
        name: product.name,
        description: product.description,
        code: product.code,
        ...metadata,
      },
      paymentMethod: 'stripe',
    },
  });

  return order;
}

// ============================================
// 創建 Payment Intent
// ============================================

export async function createPaymentIntent(
  params: CreatePaymentParams
): Promise<PaymentResult> {
  try {
    const { userId, productCode, currency = 'TWD', metadata = {} } = params;

    // 驗證商品是否存在
    if (!PRODUCTS[productCode]) {
      return {
        success: false,
        error: '商品不存在',
      };
    }

    // 獲取價格（Stripe 使用最小單位，台幣/港幣不需要乘100）
    const amount = getPriceInCurrency(productCode, currency);
    const amountInSmallestUnit = currency === 'TWD' || currency === 'HKD'
      ? amount
      : amount * 100;

    // 創建訂單
    const order = await createOrder({
      userId,
      productCode,
      amount,
      currency,
      metadata,
    });

    // 創建 Stripe Payment Intent
    const stripe = getStripe();
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInSmallestUnit,
      currency: currency.toLowerCase(),
      metadata: {
        orderId: order.id,
        userId,
        productCode,
        ...metadata,
      },
      description: PRODUCTS[productCode].name,
      // 自動付款方式
      automatic_payment_methods: {
        enabled: true,
      },
    });

    // 更新訂單的支付ID
    await prisma.order.update({
      where: { id: order.id },
      data: { paymentId: paymentIntent.id },
    });

    return {
      success: true,
      clientSecret: paymentIntent.client_secret!,
      orderId: order.id,
    };
  } catch (error) {
    console.error('創建支付意圖失敗:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '創建支付失敗',
    };
  }
}

// ============================================
// 處理 Webhook 事件
// ============================================

export async function handleWebhookEvent(event: Stripe.Event): Promise<void> {
  switch (event.type) {
    case 'payment_intent.succeeded': {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      await handlePaymentSucceeded(paymentIntent);
      break;
    }
    case 'payment_intent.payment_failed': {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      await handlePaymentFailed(paymentIntent);
      break;
    }
    case 'charge.refunded': {
      const charge = event.data.object as Stripe.Charge;
      await handleRefund(charge);
      break;
    }
    default:
      console.log(`未處理的 webhook 事件類型: ${event.type}`);
  }
}

async function handlePaymentSucceeded(paymentIntent: Stripe.PaymentIntent): Promise<void> {
  const { orderId, userId, productCode } = paymentIntent.metadata;

  if (!orderId) {
    console.error('Payment Intent 缺少 orderId metadata');
    return;
  }

  // 更新訂單狀態
  await prisma.order.update({
    where: { id: orderId },
    data: {
      status: 'PAID',
      paidAt: new Date(),
      paymentMethod: 'stripe',
    },
  });

  console.log(`訂單 ${orderId} 支付成功`);
}

async function handlePaymentFailed(paymentIntent: Stripe.PaymentIntent): Promise<void> {
  const { orderId } = paymentIntent.metadata;

  if (!orderId) {
    console.error('Payment Intent 缺少 orderId metadata');
    return;
  }

  // 更新訂單狀態為過期
  await prisma.order.update({
    where: { id: orderId },
    data: {
      status: 'EXPIRED',
    },
  });

  console.log(`訂單 ${orderId} 支付失敗`);
}

async function handleRefund(charge: Stripe.Charge): Promise<void> {
  const paymentIntentId = charge.payment_intent as string;

  if (!paymentIntentId) {
    console.error('Charge 缺少 payment_intent');
    return;
  }

  // 查找對應的訂單
  const order = await prisma.order.findFirst({
    where: { paymentId: paymentIntentId },
  });

  if (!order) {
    console.error(`找不到支付意圖 ${paymentIntentId} 對應的訂單`);
    return;
  }

  // 更新訂單為已退款
  await prisma.order.update({
    where: { id: order.id },
    data: {
      status: 'REFUNDED',
      refundedAt: new Date(),
      refundId: charge.id,
      refundReason: charge.refunds?.data[0]?.reason || '用戶申請退款',
    },
  });

  console.log(`訂單 ${order.id} 已退款`);
}

// ============================================
// 檢查用戶是否有權限訪問內容
// ============================================

export async function checkUserAccess(
  userId: string,
  productCode: ProductCode
): Promise<boolean> {
  // 查找用戶是否購買過該商品
  const order = await prisma.order.findFirst({
    where: {
      userId,
      status: 'PAID',
      productType: PRODUCTS[productCode].productType as any,
    },
  });

  return !!order;
}

export async function getUserOrders(userId: string) {
  return prisma.order.findMany({
    where: {
      userId,
      deletedAt: null,
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: 50,
  });
}

// ============================================
// 獲取產品資訊
// ============================================

export function getProductInfo(productCode: ProductCode): ProductInfo | null {
  return PRODUCTS[productCode] || null;
}

export function getAllProducts(): ProductInfo[] {
  return Object.values(PRODUCTS);
}

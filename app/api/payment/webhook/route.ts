/**
 * POST /api/payment/webhook
 * Stripe Webhook 處理端點
 * 接收 Stripe 事件通知並更新訂單狀態
 *
 * 重要：
 * - 此路由必須使用 SSR（動態渲染）
 * - Webhook Secret 必須在環境變數中設置
 * - 所有事件都需驗證簽名以確保安全性
 */

import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { handleWebhookEvent } from '@/lib/payment';

// ============================================
// Stripe 初始化
// ============================================

function getStripeInstance(): Stripe {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error('Stripe Secret Key 未設置');
  }

  return new Stripe(secretKey, {
    apiVersion: '2024-11-20.acacia',
    typescript: true,
  });
}

// ============================================
// Webhook 密鑰驗證
// ============================================

function getWebhookSecret(): string {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    throw new Error('Stripe Webhook Secret 未設置');
  }

  return webhookSecret;
}

// ============================================
// 構造 Stripe 事件
// ============================================

async function constructEvent(
  request: NextRequest,
  webhookSecret: string
): Promise<Stripe.Event> {
  const stripe = getStripeInstance();
  const payload = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    throw new Error('缺少 Stripe 簽名');
  }

  try {
    return stripe.webhooks.constructEvent(
      payload,
      signature,
      webhookSecret
    );
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Webhook 簽名驗證失敗: ${error.message}`);
    }
    throw new Error('Webhook 簽名驗證失敗');
  }
}

// ============================================
// POST 處理器
// ============================================

export async function POST(request: NextRequest) {
  let eventId: string | undefined;

  try {
    // 1. 獲取 Webhook Secret
    const webhookSecret = getWebhookSecret();

    // 2. 構造並驗證事件
    const event = await constructEvent(request, webhookSecret);
    eventId = event.id;

    console.log(`收到 Stripe Webhook: ${event.type} (ID: ${event.id})`);

    // 3. 處理事件
    await handleWebhookEvent(event);

    // 4. 返回成功
    return NextResponse.json(
      {
        received: true,
        eventId: event.id,
        type: event.type,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Webhook 處理錯誤:', {
      eventId,
      error: error instanceof Error ? error.message : '未知錯誤',
    });

    // 返回錯誤（告訴 Stripe 重試）
    return NextResponse.json(
      {
        received: false,
        error: error instanceof Error ? error.message : 'Webhook 處理失敗',
      },
      { status: 400 }
    );
  }
}

// ============================================
// 確保路由使用動態渲染（SSR）
// ============================================

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

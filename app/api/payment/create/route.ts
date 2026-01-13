/**
 * POST /api/payment/create
 * 創建 Stripe Payment Intent
 * 用於前端發起支付請求
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';

import { createPaymentIntent, ProductCode } from '@/lib/payment';
import { authOptions } from '@/lib/auth';

// ============================================
// 請求體類型定義
// ============================================

interface CreatePaymentRequest {
  productCode: ProductCode;
  currency?: 'TWD' | 'HKD' | 'USD';
  metadata?: Record<string, string>;
}

// ============================================
// POST 處理器
// ============================================

export async function POST(request: NextRequest) {
  try {
    // 1. 驗證用戶登入狀態
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          error: '請先登入會員',
          code: 'UNAUTHORIZED',
        },
        { status: 401 }
      );
    }

    // 2. 解析請求體
    const body: CreatePaymentRequest = await request.json();
    const { productCode, currency = 'TWD', metadata } = body;

    // 3. 驗證必填欄位
    if (!productCode) {
      return NextResponse.json(
        {
          success: false,
          error: '請選擇要購買的商品',
          code: 'MISSING_PRODUCT',
        },
        { status: 400 }
      );
    }

    // 4. 創建支付意圖
    const result = await createPaymentIntent({
      userId: session.user.id,
      productCode,
      currency,
      metadata,
    });

    // 5. 返回結果
    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error,
          code: 'PAYMENT_FAILED',
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        clientSecret: result.clientSecret,
        orderId: result.orderId,
      },
    });
  } catch (error) {
    console.error('創建支付 API 錯誤:', error);

    return NextResponse.json(
      {
        success: false,
        error: '伺服器錯誤，請稍後再試',
        code: 'SERVER_ERROR',
      },
      { status: 500 }
    );
  }
}

// ============================================
// OPTIONS（CORS 預檢）
// ============================================

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

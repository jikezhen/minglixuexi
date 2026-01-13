/**
 * POST /api/admin/refund
 * 管理員退款 API
 * 功能：手動退款訂單，調用 Stripe refund API
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { stripe } from '@/lib/payment';

// ============================================
// 請求體類型定義
// ============================================

interface RefundRequest {
  orderId: string;
  reason: string;
  ticketId?: string;
}

// ============================================
// POST 處理器
// ============================================

export async function POST(request: NextRequest) {
  try {
    // 1. 驗證管理員權限
    const session = await auth();

    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        {
          success: false,
          error: '需要管理員權限',
          code: 'FORBIDDEN',
        },
        { status: 403 }
      );
    }

    // 2. 解析請求體
    const body: RefundRequest = await request.json();
    const { orderId, reason, ticketId } = body;

    // 3. 驗證必填欄位
    if (!orderId || !reason) {
      return NextResponse.json(
        {
          success: false,
          error: '缺少必要參數',
          code: 'MISSING_PARAMS',
        },
        { status: 400 }
      );
    }

    // 4. 查找訂單
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        tickets: true,
      },
    });

    if (!order) {
      return NextResponse.json(
        {
          success: false,
          error: '訂單不存在',
          code: 'ORDER_NOT_FOUND',
        },
        { status: 404 }
      );
    }

    // 5. 驗證訂單狀態
    if (order.status !== 'PAID' && order.status !== 'COMPLETED') {
      return NextResponse.json(
        {
          success: false,
          error: '只有已付款或已完成的訂單才能退款',
          code: 'INVALID_ORDER_STATUS',
        },
        { status: 400 }
      );
    }

    // 6. 檢查是否已退款
    if (order.refundedAt) {
      return NextResponse.json(
        {
          success: false,
          error: '此訂單已經退款',
          code: 'ALREADY_REFUNDED',
        },
        { status: 400 }
      );
    }

    // 7. 檢查是否有 Payment ID
    if (!order.paymentId) {
      return NextResponse.json(
        {
          success: false,
          error: '此訂單沒有支付 ID，無法退款',
          code: 'NO_PAYMENT_ID',
        },
        { status: 400 }
      );
    }

    // 8. 調用 Stripe 退款 API
    let refund;
    try {
      // 獲取 Payment Intent
      const paymentIntent = await stripe.paymentIntents.retrieve(order.paymentId);

      // 獲取最新的一個 charge
      const charges = paymentIntent.charges.data;
      if (charges.length === 0 || !charges[0].id) {
        throw new Error('沒有找到有效的 charge');
      }

      // 創建退款
      refund = await stripe.refunds.create({
        charge: charges[0].id,
        reason: 'requested_by_customer',
        metadata: {
          orderId: order.id,
          orderNumber: order.orderNumber,
          refundedBy: session.user.id,
          ticketId: ticketId || '',
        },
      });
    } catch (stripeError) {
      console.error('Stripe 退款錯誤:', stripeError);
      return NextResponse.json(
        {
          success: false,
          error: `Stripe 退款失敗: ${stripeError instanceof Error ? stripeError.message : '未知錯誤'}`,
          code: 'STRIPE_REFUND_FAILED',
        },
        { status: 500 }
      );
    }

    // 9. 更新訂單狀態
    await prisma.order.update({
      where: { id: orderId },
      data: {
        status: 'REFUNDED',
        refundedAt: new Date(),
        refundId: refund.id,
        refundReason: reason,
      },
    });

    // 10. 如果有關聯的工單，更新工單狀態
    if (ticketId) {
      await prisma.ticket.update({
        where: { id: ticketId },
        data: {
          status: 'RESOLVED',
          resolvedAt: new Date(),
          adminReply: `已執行退款。退款 ID：${refund.id}。原因：${reason}`,
          adminId: session.user.id,
          repliedAt: new Date(),
        },
      });
    }

    // 11. 鎖定關聯的 AI 記錄（如果有的話）
    if (order.calculationId) {
      await prisma.calculationRecord.updateMany({
        where: {
          id: order.calculationId,
          userId: order.userId,
        },
        data: {
          // 添加退款標記到 result JSON
          result: {
            refundInfo: {
              refunded: true,
              refundedAt: new Date().toISOString(),
              refundId: refund.id,
              reason: reason,
            },
          },
        },
      });
    }

    // 12. 返回成功
    return NextResponse.json({
      success: true,
      data: {
        refundId: refund.id,
        amount: refund.amount,
        currency: refund.currency.toUpperCase(),
        status: refund.status,
      },
    });
  } catch (error) {
    console.error('退款 API 錯誤:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : '退款失敗',
        code: 'SERVER_ERROR',
      },
      { status: 500 }
    );
  }
}

// ============================================
// 確保路由使用動態渲染（SSR）
// ============================================

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

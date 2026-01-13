/**
 * POST /api/tickets
 * 創建工單 API
 * 功能：用戶提交工單
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// ============================================
// 請求體類型定義
// ============================================

interface CreateTicketRequest {
  orderId?: string;
  category: string;
  priority: string;
  title: string;
  content: string;
}

// ============================================
// POST 處理器
// ============================================

export async function POST(request: NextRequest) {
  try {
    // 1. 驗證用戶登入狀態
    const session = await auth();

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
    const body: CreateTicketRequest = await request.json();
    const { orderId, category, priority, title, content } = body;

    // 3. 驗證必填欄位
    if (!category || !priority || !title || !content) {
      return NextResponse.json(
        {
          success: false,
          error: '缺少必要欄位',
          code: 'MISSING_FIELDS',
        },
        { status: 400 }
      );
    }

    // 4. 如果有關聯訂單，驗證訂單是否屬於當前用戶
    let order = null;
    if (orderId) {
      order = await prisma.order.findFirst({
        where: {
          id: orderId,
          userId: session.user.id,
          deletedAt: null,
        },
      });

      if (!order) {
        return NextResponse.json(
          {
            success: false,
            error: '訂單不存在或無權限訪問',
            code: 'ORDER_NOT_FOUND',
          },
          { status: 404 }
        );
      }
    }

    // 5. 驗證類別和優先級
    const validCategories = ['PAYMENT', 'CALCULATION', 'TECHNICAL', 'REFUND', 'ACCOUNT', 'OTHER'];
    const validPriorities = ['LOW', 'NORMAL', 'HIGH', 'URGENT'];

    if (!validCategories.includes(category)) {
      return NextResponse.json(
        {
          success: false,
          error: '無效的工單類別',
          code: 'INVALID_CATEGORY',
        },
        { status: 400 }
      );
    }

    if (!validPriorities.includes(priority)) {
      return NextResponse.json(
        {
          success: false,
          error: '無效的優先級',
          code: 'INVALID_PRIORITY',
        },
        { status: 400 }
      );
    }

    // 6. 創建工單
    const ticket = await prisma.ticket.create({
      data: {
        userId: session.user.id,
        orderId: orderId || null,
        title,
        content,
        category: category as any,
        priority: priority as any,
        status: 'OPEN',
      },
    });

    // 7. 返回成功
    return NextResponse.json({
      success: true,
      data: {
        id: ticket.id,
        title: ticket.title,
        status: ticket.status,
        createdAt: ticket.createdAt,
      },
    });
  } catch (error) {
    console.error('創建工單 API 錯誤:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : '創建工單失敗',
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

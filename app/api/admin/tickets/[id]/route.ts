/**
 * PATCH /api/admin/tickets/[id]
 * 管理員更新工單 API
 * 功能：回覆工單、更新狀態
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// ============================================
// 請求體類型定義
// ============================================

interface UpdateTicketRequest {
  status?: string;
  adminReply?: string;
  adminId: string;
}

// ============================================
// PATCH 處理器
// ============================================

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    const ticketId = params.id;

    // 2. 解析請求體
    const body: UpdateTicketRequest = await request.json();
    const { status, adminReply, adminId } = body;

    // 3. 驗證至少有一個更新字段
    if (!status && !adminReply) {
      return NextResponse.json(
        {
          success: false,
          error: '沒有要更新的內容',
          code: 'NOTHING_TO_UPDATE',
        },
        { status: 400 }
      );
    }

    // 4. 查找工單
    const ticket = await prisma.ticket.findUnique({
      where: { id: ticketId },
    });

    if (!ticket) {
      return NextResponse.json(
        {
          success: false,
          error: '工單不存在',
          code: 'TICKET_NOT_FOUND',
        },
        { status: 404 }
      );
    }

    // 5. 構建更新數據
    const updateData: any = {};

    if (status) {
      const validStatuses = ['OPEN', 'PROCESSING', 'RESOLVED', 'CLOSED', 'REOPENED'];
      if (!validStatuses.includes(status)) {
        return NextResponse.json(
          {
            success: false,
            error: '無效的狀態',
            code: 'INVALID_STATUS',
          },
          { status: 400 }
        );
      }
      updateData.status = status;

      // 根據狀態設置相應時間
      if (status === 'RESOLVED') {
        updateData.resolvedAt = new Date();
      } else if (status === 'CLOSED') {
        updateData.closedAt = new Date();
      }
    }

    if (adminReply) {
      updateData.adminReply = adminReply;
      updateData.adminId = adminId;
      updateData.repliedAt = new Date();
    }

    // 6. 更新工單
    const updatedTicket = await prisma.ticket.update({
      where: { id: ticketId },
      data: updateData,
    });

    // 7. 返回成功
    return NextResponse.json({
      success: true,
      data: {
        id: updatedTicket.id,
        status: updatedTicket.status,
        adminReply: updatedTicket.adminReply,
        repliedAt: updatedTicket.repliedAt,
        resolvedAt: updatedTicket.resolvedAt,
        closedAt: updatedTicket.closedAt,
      },
    });
  } catch (error) {
    console.error('更新工單 API 錯誤:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : '更新工單失敗',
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

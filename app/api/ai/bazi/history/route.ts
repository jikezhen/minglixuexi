/**
 * 八字歷史運勢API
 *
 * 功能：
 * - 計算過去20年的運勢數據（用於K線圖）
 * - 檢查用戶是否已付費
 * - 調用AI生成解讀
 * - 保存結果到數據庫
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { getAIClient } from '@/lib/ai/client';
import { BAZI_HISTORY } from '@/lib/ai/prompts';
import { baziRankPan } from '@/utils/baziRankPan';
import type { BaziHistoryInput, BaziHistoryOutput } from '@/lib/ai/prompts';

// ============================================
// 請求體類型
// ============================================

interface HistoryRequest {
  birthData: {
    birthDate: string; // YYYY-MM-DD
    birthTime: string; // HH:MM
    gender: '男' | '女';
    birthLocation?: string;
  };
  recordId?: string; // 可選：已有記錄ID
}

// ============================================
// POST處理器
// ============================================

export async function POST(request: NextRequest) {
  try {
    // 1. 驗證用戶身份
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '請先登入' },
        { status: 401 }
      );
    }

    // 2. 解析請求體
    const body: HistoryRequest = await request.json();
    const { birthData, recordId } = body;

    // 3. 驗證出生資料
    if (!birthData || !birthData.birthDate || !birthData.birthTime || !birthData.gender) {
      return NextResponse.json(
        { error: '出生資料不完整' },
        { status: 400 }
      );
    }

    // 4. 檢查是否已有緩存結果
    let cachedResult = null;

    if (recordId) {
      const existingRecord = await prisma.calculationRecord.findFirst({
        where: {
          id: recordId,
          userId: session.user.id,
          type: 'BAZI',
          deletedAt: null,
        },
      });

      if (existingRecord?.result) {
        cachedResult = existingRecord.result as BaziHistoryOutput;
      }
    }

    // 5. 如果有緩存，直接返回
    if (cachedResult) {
      return NextResponse.json({
        paid: true,
        data: cachedResult,
        fromCache: true,
      });
    }

    // 6. 檢查是否已付費
    const hasPaid = await checkPaymentStatus(session.user.id);

    if (!hasPaid) {
      return NextResponse.json({
        paid: false,
        message: '此功能需要付費後使用',
        requiredProduct: 'BAZI_HISTORY',
      });
    }

    // 7. 排八字（使用純算法）
    const pan = baziRankPan(birthData);

    // 8. 準備AI輸入
    const currentYear = new Date().getFullYear();
    const aiInput: BaziHistoryInput = {
      birthData,
      panData: {
        yearPillar: pan.yearPillar,
        monthPillar: pan.monthPillar,
        dayPillar: pan.dayPillar,
        hourPillar: pan.hourPillar,
        wuXing: pan.wuXingDesc,
        shiShenYue: pan.shiShenYue,
        dayMaster: pan.dayMaster,
      },
      currentYear,
    };

    // 9. 調用AI生成解讀
    const aiClient = getAIClient();
    const startTime = Date.now();

    const aiResponse = await aiClient.claude(
      [
        { role: 'user', content: BAZI_HISTORY.getUserPrompt(aiInput) },
      ],
      {
        maxTokens: 4096,
        temperature: 0.7,
        timeout: 60000,
        maxRetries: 3,
      }
    );

    const processingTime = Date.now() - startTime;

    // 10. 解析AI響應
    let result: BaziHistoryOutput;
    try {
      result = getAIClient.constructor.parseJSONResponse<BaziHistoryOutput>(aiResponse.content);
    } catch (error) {
      console.error('AI響應解析失敗:', error);
      throw new Error('AI解讀生成失敗，請稍後重試');
    }

    // 11. 保存結果到數據庫
    const calculationRecord = await prisma.calculationRecord.create({
      data: {
        userId: session.user.id,
        type: 'BAZI',
        inputData: {
          birthData,
          panData: aiInput.panData,
        },
        result,
        isPaid: true,
        aiModel: aiResponse.model,
        aiTokens: aiResponse.tokensUsed,
        processingTime,
      },
    });

    // 12. 返回結果
    return NextResponse.json({
      paid: true,
      data: result,
      recordId: calculationRecord.id,
      meta: {
        aiModel: aiResponse.model,
        tokensUsed: aiResponse.tokensUsed,
        processingTime,
      },
    });

  } catch (error) {
    console.error('八字歷史運勢API錯誤:', error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : '伺服器錯誤，請稍後重試',
      },
      { status: 500 }
    );
  }
}

// ============================================
// 輔助函數
// ============================================

/**
 * 檢查用戶是否已付費（八字歷史運勢功能）
 */
async function checkPaymentStatus(userId: string): Promise<boolean> {
  // 檢查是否有已付款的八字訂單
  const paidOrder = await prisma.order.findFirst({
    where: {
      userId,
      status: {
        in: ['PAID', 'COMPLETED'],
      },
      productType: {
        in: ['BAZI_BASIC', 'BAZI_FUTURE', 'DETAILED_YUNSHI', 'COMBO_PACKAGE'],
      },
      paidAt: { not: null },
      deletedAt: null,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return !!paidOrder;
}

// ============================================
// GET處理器（獲取已有記錄）
// ============================================

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '請先登入' },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const recordId = searchParams.get('recordId');

    if (!recordId) {
      return NextResponse.json(
        { error: '缺少記錄ID' },
        { status: 400 }
      );
    }

    // 查詢記錄
    const record = await prisma.calculationRecord.findFirst({
      where: {
        id: recordId,
        userId: session.user.id,
        type: 'BAZI',
        deletedAt: null,
      },
    });

    if (!record) {
      return NextResponse.json(
        { error: '記錄不存在' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      data: record.result,
      meta: {
        createdAt: record.createdAt,
        aiModel: record.aiModel,
        tokensUsed: record.aiTokens,
        processingTime: record.processingTime,
      },
    });

  } catch (error) {
    console.error('獲取八字記錄錯誤:', error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : '伺服器錯誤',
      },
      { status: 500 }
    );
  }
}

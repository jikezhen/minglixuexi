/**
 * 起名建議API
 *
 * 功能：
 * - 根據生辰八字為寶寶起名
 * - 五格剖象法分析
 * - 五行配合分析
 * - 生肖相容性分析
 * - 付費功能
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { getAIClient } from '@/lib/ai/client';
import { QIMING } from '@/lib/ai/prompts';
import { baziRankPan } from '@/utils/baziRankPan';
import type { QimingInput, QimingOutput } from '@/lib/ai/prompts';

// ============================================
// 請求體類型
// ============================================

interface QimingRequest {
  baby: {
    surname: string;
    gender: '男' | '女';
    birthDate?: string;
    birthTime?: string;
  };
  parents?: {
    fatherSurname?: string;
    motherSurname?: string;
    expectations?: string[];
  };
  preferences?: {
    style?: '傳統' | '現代' | '文藝' | '簡約';
    characters?: number;
    avoidCharacters?: string[];
  };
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
    const body: QimingRequest = await request.json();
    const { baby, parents, preferences } = body;

    // 3. 驗證必填欄位
    if (!baby?.surname || !baby?.gender) {
      return NextResponse.json(
        { error: '請提供姓氏和寶寶性別' },
        { status: 400 }
      );
    }

    // 驗證姓氏
    if (!/^[\u4e00-\u9fa5]{1,2}$/.test(baby.surname)) {
      return NextResponse.json(
        { error: '姓氏必須為1-2個中文字' },
        { status: 400 }
      );
    }

    // 驗證避諱字
    if (preferences?.avoidCharacters) {
      for (const char of preferences.avoidCharacters) {
        if (!/^[\u4e00-\u9fa5]$/.test(char)) {
          return NextResponse.json(
            { error: '避諱字必須為單個中文字' },
            { status: 400 }
          );
        }
      }
    }

    // 4. 檢查是否已付費
    const hasPaid = await checkPaymentStatus(session.user.id);

    if (!hasPaid) {
      return NextResponse.json({
        paid: false,
        message: '起名服務需要付費後使用',
        requiredProduct: 'QIMING',
      });
    }

    // 5. 如果有出生日期時間，進行八字排盤
    let panData: any = undefined;
    if (baby.birthDate && baby.birthTime) {
      try {
        const pan = baziRankPan({
          birthDate: baby.birthDate,
          birthTime: baby.birthTime,
          gender: baby.gender,
        });
        panData = {
          dayMaster: pan.dayMaster,
          wuXing: pan.wuXingDesc,
          shengxiao: pan.shengxiao,
        };
      } catch (error) {
        console.error('八字排盤失敗:', error);
        // 排盤失敗不影響起名，繼續進行
      }
    }

    // 6. 準備AI輸入
    const aiInput: QimingInput = {
      baby,
      parents: parents || {},
      preferences: preferences || {},
    };

    // 7. 調用AI生成起名建議
    const aiClient = getAIClient();
    const startTime = Date.now();

    const aiResponse = await aiClient.claude(
      [
        { role: 'user', content: QIMING.getUserPrompt(aiInput) },
      ],
      {
        maxTokens: 4096,
        temperature: 0.8, // 稍高溫度以獲得更多樣化的名字
        timeout: 60000,
        maxRetries: 3,
      }
    );

    const processingTime = Date.now() - startTime;

    // 8. 解析AI響應
    let result: QimingOutput;
    try {
      result = getAIClient.constructor.parseJSONResponse<QimingOutput>(aiResponse.content);
    } catch (error) {
      console.error('AI響應解析失敗:', error);
      throw new Error('起名建議生成失敗，請稍後重試');
    }

    // 9. 驗證AI返回的結果
    if (!result.nameSuggestions || result.nameSuggestions.length === 0) {
      throw new Error('AI未返回名字建議');
    }

    // 驗證每個名字的姓氏是否正確
    for (const nameSuggestion of result.nameSuggestions) {
      if (!nameSuggestion.name.startsWith(baby.surname)) {
        console.warn(`AI返回的姓名${nameSuggestion.name}姓氏不匹配，嘗試修正`);
        nameSuggestion.name = baby.surname + nameSuggestion.name.substring(baby.surname.length);
      }
    }

    // 10. 保存結果到數據庫
    const calculationRecord = await prisma.calculationRecord.create({
      data: {
        userId: session.user.id,
        type: 'QIMING',
        inputData: {
          baby,
          parents,
          preferences,
          panData,
        },
        result,
        isPaid: true,
        aiModel: aiResponse.model,
        aiTokens: aiResponse.tokensUsed,
        processingTime,
        title: `起名：${baby.surname}家${baby.gender === '男' ? '男' : '女'}寶`,
      },
    });

    // 11. 返回結果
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
    console.error('起名API錯誤:', error);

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
 * 檢查用戶是否已付費（起名服務）
 */
async function checkPaymentStatus(userId: string): Promise<boolean> {
  // 檢查是否有已付款的起名訂單
  const paidOrder = await prisma.order.findFirst({
    where: {
      userId,
      status: {
        in: ['PAID', 'COMPLETED'],
      },
      productType: 'QIMING',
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
// GET處理器（獲取歷史記錄）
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

    if (recordId) {
      // 獲取單條記錄
      const record = await prisma.calculationRecord.findFirst({
        where: {
          id: recordId,
          userId: session.user.id,
          type: 'QIMING',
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
    } else {
      // 獲取記錄列表
      const limit = parseInt(searchParams.get('limit') || '10');
      const offset = parseInt(searchParams.get('offset') || '0');

      const records = await prisma.calculationRecord.findMany({
        where: {
          userId: session.user.id,
          type: 'QIMING',
          deletedAt: null,
        },
        orderBy: {
          createdAt: 'desc',
        },
        take: limit,
        skip: offset,
      });

      const total = await prisma.calculationRecord.count({
        where: {
          userId: session.user.id,
          type: 'QIMING',
          deletedAt: null,
        },
      });

      return NextResponse.json({
        records,
        total,
        limit,
        offset,
      });
    }

  } catch (error) {
    console.error('獲取起名記錄錯誤:', error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : '伺服器錯誤',
      },
      { status: 500 }
    );
  }
}

/**
 * 周公解夢API
 *
 * 功能：
 * - 解析夢境含義
 * - 提供傳統周公解夢解釋
 * - 提供現代心理學分析
 * - 免費功能
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { getAIClient } from '@/lib/ai/client';
import { JIEMENG } from '@/lib/ai/prompts';
import type { JiemengInput, JiemengOutput } from '@/lib/ai/prompts';

// ============================================
// 請求體類型
// ============================================

interface JiemengRequest {
  dream: {
    content: string; // 夢境描述
    type?: string;
    emotion?: string;
    frequency?: '一次' | '偶爾' | '經常' | '反覆';
  };
  dreamer?: {
    age?: number;
    gender?: string;
    recentStatus?: string;
  };
}

// ============================================
// POST處理器
// ============================================

export async function POST(request: NextRequest) {
  try {
    // 1. 驗證用戶身份（解夢是免費功能，但仍需登入）
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '請先登入' },
        { status: 401 }
      );
    }

    // 2. 解析請求體
    const body: JiemengRequest = await request.json();
    const { dream, dreamer } = body;

    // 3. 驗證夢境內容
    if (!dream?.content || dream.content.trim().length < 10) {
      return NextResponse.json(
        { error: '請描述您的夢境（至少10個字）' },
        { status: 400 }
      );
    }

    if (dream.content.length > 1000) {
      return NextResponse.json(
        { error: '夢境描述過長，請控制在1000字以內' },
        { status: 400 }
      );
    }

    // 4. 準備AI輸入
    const aiInput: JiemengInput = { dream, dreamer };

    // 5. 調用AI生成解讀
    const aiClient = getAIClient();
    const startTime = Date.now();

    const aiResponse = await aiClient.call(
      [
        { role: 'user', content: JIEMENG.getUserPrompt(aiInput) },
      ],
      {
        maxTokens: 3072,
        temperature: 0.7,
        timeout: 45000,
        maxRetries: 3,
        preferredProvider: 'claude',
      }
    );

    const processingTime = Date.now() - startTime;

    // 6. 解析AI響應
    let result: JiemengOutput;
    try {
      result = getAIClient.constructor.parseJSONResponse<JiemengOutput>(aiResponse.content);
    } catch (error) {
      console.error('AI響應解析失敗:', error);
      throw new Error('夢境解讀生成失敗，請稍後重試');
    }

    // 7. 保存結果到數據庫（免費功能也記錄）
    const calculationRecord = await prisma.calculationRecord.create({
      data: {
        userId: session.user.id,
        type: 'JIEMENG',
        inputData: aiInput,
        result,
        isPaid: false,
        aiModel: aiResponse.model,
        aiTokens: aiResponse.tokensUsed,
        processingTime,
        title: `解夢：${dream.content.substring(0, 20)}...`,
      },
    });

    // 8. 返回結果
    return NextResponse.json({
      data: result,
      recordId: calculationRecord.id,
      meta: {
        aiModel: aiResponse.model,
        tokensUsed: aiResponse.tokensUsed,
        processingTime,
      },
    });

  } catch (error) {
    console.error('解夢API錯誤:', error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : '伺服器錯誤，請稍後重試',
      },
      { status: 500 }
    );
  }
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
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = parseInt(searchParams.get('offset') || '0');

    // 查詢用戶的解夢記錄
    const records = await prisma.calculationRecord.findMany({
      where: {
        userId: session.user.id,
        type: 'JIEMENG',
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
        type: 'JIEMENG',
        deletedAt: null,
      },
    });

    return NextResponse.json({
      records,
      total,
      limit,
      offset,
    });

  } catch (error) {
    console.error('獲取解夢記錄錯誤:', error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : '伺服器錯誤',
      },
      { status: 500 }
    );
  }
}

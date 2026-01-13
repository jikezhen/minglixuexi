/**
 * 每日運勢API
 *
 * 功能：
 * - 計算當日運勢
 * - 分析事業、財運、感情、健康四大維度
 * - 提供開運建議
 * - 免費功能（每日限次）
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { getAIClient } from '@/lib/ai/client';
import { DAILY_YUNSHI } from '@/lib/ai/prompts';
import { baziRankPan } from '@/utils/baziRankPan';
import type { DailyYunshiInput, DailyYunshiOutput } from '@/lib/ai/prompts';

// ============================================
// 請求體類型
// ============================================

interface DailyYunshiRequest {
  birthDate: string; // YYYY-MM-DD
  date?: {
    year: number;
    month: number;
    day: number;
  };
}

// ============================================
// 常量定義
// ============================================

// 每日免費查詢次數限制
const FREE_DAILY_LIMIT = 3;

// 緩存時效（小時）
const CACHE_HOURS = 6;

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
    const body: DailyYunshiRequest = await request.json();
    const { birthDate, date } = body;

    // 3. 驗證出生日期
    if (!birthDate || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) {
      return NextResponse.json(
        { error: '出生日期格式錯誤，應為YYYY-MM-DD' },
        { status: 400 }
      );
    }

    // 4. 確定查詢日期
    const targetDate = date || {
      year: new Date().getFullYear(),
      month: new Date().getMonth() + 1,
      day: new Date().getDate(),
    };

    const dateKey = `${targetDate.year}-${String(targetDate.month).padStart(2, '0')}-${String(targetDate.day).padStart(2, '0')}`;

    // 5. 檢查今日查詢次數
    const todayUsage = await getTodayUsageCount(session.user.id);

    if (todayUsage >= FREE_DAILY_LIMIT) {
      return NextResponse.json({
        error: '今日免費查詢次數已用完',
        limit: FREE_DAILY_LIMIT,
        used: todayUsage,
        message: '升級為付費用戶可無限次查詢',
      }, { status: 429 });
    }

    // 6. 檢查緩存
    const cachedResult = await getCachedResult(session.user.id, birthDate, dateKey);

    if (cachedResult) {
      return NextResponse.json({
        data: cachedResult,
        fromCache: true,
        remainingQuota: FREE_DAILY_LIMIT - todayUsage,
      });
    }

    // 7. 排八字
    const pan = baziRankPan({
      birthDate,
      birthTime: '12:00', // 未知時辰用午時
      gender: '男', // 每日運勢不區分性別
    });

    // 8. 準備AI輸入
    const aiInput: DailyYunshiInput = {
      user: {
        birthDate,
        zodiac: pan.shengxiao,
        constellation: pan.constellation,
      },
      date: targetDate,
    };

    // 9. 調用AI生成運勢
    const aiClient = getAIClient();
    const startTime = Date.now();

    const aiResponse = await aiClient.call(
      [
        { role: 'user', content: DAILY_YUNSHI.getUserPrompt(aiInput) },
      ],
      {
        maxTokens: 2048,
        temperature: 0.7,
        timeout: 30000,
        maxRetries: 2,
        preferredProvider: 'glm', // 每日運勢用GLM即可
      }
    );

    const processingTime = Date.now() - startTime;

    // 10. 解析AI響應
    let result: DailyYunshiOutput;
    try {
      result = getAIClient.constructor.parseJSONResponse<DailyYunshiOutput>(aiResponse.content);
    } catch (error) {
      console.error('AI響應解析失敗:', error);
      throw new Error('每日運勢生成失敗，請稍後重試');
    }

    // 11. 保存結果到數據庫
    const calculationRecord = await prisma.calculationRecord.create({
      data: {
        userId: session.user.id,
        type: 'YUNSHI',
        inputData: aiInput,
        result,
        isPaid: false,
        aiModel: aiResponse.model,
        aiTokens: aiResponse.tokensUsed,
        processingTime,
        title: `每日運勢：${dateKey}`,
        tags: `daily,${dateKey}`,
      },
    });

    // 12. 返回結果
    return NextResponse.json({
      data: result,
      recordId: calculationRecord.id,
      fromCache: false,
      remainingQuota: FREE_DAILY_LIMIT - todayUsage - 1,
      meta: {
        aiModel: aiResponse.model,
        tokensUsed: aiResponse.tokensUsed,
        processingTime,
      },
    });

  } catch (error) {
    console.error('每日運勢API錯誤:', error);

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
 * 獲取用戶今日查詢次數
 */
async function getTodayUsageCount(userId: string): Promise<number> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const count = await prisma.calculationRecord.count({
    where: {
      userId,
      type: 'YUNSHI',
      createdAt: {
        gte: today,
        lt: tomorrow,
      },
      deletedAt: null,
    },
  });

  return count;
}

/**
 * 獲取緩存結果
 */
async function getCachedResult(
  userId: string,
  birthDate: string,
  dateKey: string
): Promise<DailyYunshiOutput | null> {
  const cacheExpiry = new Date();
  cacheExpiry.setHours(cacheExpiry.getHours() - CACHE_HOURS);

  const cachedRecord = await prisma.calculationRecord.findFirst({
    where: {
      userId,
      type: 'YUNSHI',
      tags: `daily,${dateKey}`,
      inputData: {
        path: ['user', 'birthDate'],
        equals: birthDate,
      },
      createdAt: {
        gte: cacheExpiry,
      },
      deletedAt: null,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return cachedRecord?.result as DailyYunshiOutput | null;
}

// ============================================
// GET處理器（獲取今日運勢）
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
    const birthDate = searchParams.get('birthDate');

    if (!birthDate) {
      return NextResponse.json(
        { error: '請提供出生日期' },
        { status: 400 }
      );
    }

    // 獲取今日日期
    const today = new Date();
    const dateKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    // 檢查緩存
    const cachedResult = await getCachedResult(session.user.id, birthDate, dateKey);

    if (cachedResult) {
      const todayUsage = await getTodayUsageCount(session.user.id);
      return NextResponse.json({
        data: cachedResult,
        fromCache: true,
        remainingQuota: FREE_DAILY_LIMIT - todayUsage,
      });
    }

    // 沒有緩存，返回提示需要POST請求
    return NextResponse.json({
      message: '今日運勢尚未計算，請發送POST請求獲取',
      date: dateKey,
    });

  } catch (error) {
    console.error('獲取每日運勢錯誤:', error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : '伺服器錯誤',
      },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/user/profile
 * 更新用戶個人資料 API
 * 功能：更新用戶資料和個人信息
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// ============================================
// 請求體類型定義
// ============================================

interface UpdateProfileRequest {
  name?: string;
  email?: string;
  birthDate?: string;
  birthTime?: string;
  birthLocation?: string;
  gender?: string;
  zodiac?: string;
  constellation?: string;
  phone?: string;
  address?: string;
  notificationsEnabled?: boolean;
  langPreference?: string;
}

// ============================================
// PATCH 處理器
// ============================================

export async function PATCH(request: NextRequest) {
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
    const body: UpdateProfileRequest = await request.json();

    // 3. 分離用戶資料和個人資料
    const userData: { name?: string; langPreference?: string } = {};
    const profileData: {
      birthDate?: Date;
      birthTime?: string;
      birthLocation?: string;
      gender?: string;
      zodiac?: string;
      constellation?: string;
      phone?: string;
      address?: string;
      notificationsEnabled?: boolean;
    } = {};

    if (body.name) userData.name = body.name;
    if (body.langPreference) userData.langPreference = body.langPreference;

    if (body.birthDate) profileData.birthDate = new Date(body.birthDate);
    if (body.birthTime !== undefined) profileData.birthTime = body.birthTime || null;
    if (body.birthLocation !== undefined) profileData.birthLocation = body.birthLocation || null;
    if (body.gender !== undefined) profileData.gender = body.gender || null;
    if (body.zodiac !== undefined) profileData.zodiac = body.zodiac || null;
    if (body.constellation !== undefined) profileData.constellation = body.constellation || null;
    if (body.phone !== undefined) profileData.phone = body.phone || null;
    if (body.address !== undefined) profileData.address = body.address || null;
    if (body.notificationsEnabled !== undefined) profileData.notificationsEnabled = body.notificationsEnabled;

    // 4. 使用事務同時更新用戶資料和個人資料
    await prisma.$transaction(async (tx) => {
      // 更新用戶資料
      if (Object.keys(userData).length > 0) {
        await tx.user.update({
          where: { id: session.user.id },
          data: userData,
        });
      }

      // 更新或創建個人資料
      const existingProfile = await tx.profile.findUnique({
        where: { userId: session.user.id },
      });

      if (existingProfile) {
        await tx.profile.update({
          where: { userId: session.user.id },
          data: profileData,
        });
      } else {
        await tx.profile.create({
          data: {
            userId: session.user.id,
            ...profileData,
          },
        });
      }
    });

    // 5. 返回成功
    return NextResponse.json({
      success: true,
      message: '個人資料更新成功',
    });
  } catch (error) {
    console.error('更新個人資料 API 錯誤:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : '更新失敗',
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

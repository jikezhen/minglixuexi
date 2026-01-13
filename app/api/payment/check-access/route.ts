/**
 * POST /api/payment/check-access
 * 檢查用戶是否有權限訪問付費內容
 * 用於客戶端組件查詢付費狀態
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { checkUserAccess, ProductCode } from '@/lib/payment';
import { authOptions } from '@/lib/auth';

// ============================================
// 請求體類型定義
// ============================================

interface CheckAccessRequest {
  productCode: ProductCode;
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
    const body: CheckAccessRequest = await request.json();
    const { productCode } = body;

    // 3. 驗證必填欄位
    if (!productCode) {
      return NextResponse.json(
        {
          success: false,
          error: '缺少商品代碼',
          code: 'MISSING_PRODUCT_CODE',
        },
        { status: 400 }
      );
    }

    // 4. 檢查付費狀態
    const hasAccess = await checkUserAccess(session.user.id, productCode);

    return NextResponse.json({
      success: true,
      hasAccess,
    });
  } catch (error) {
    console.error('檢查付費狀態 API 錯誤:', error);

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

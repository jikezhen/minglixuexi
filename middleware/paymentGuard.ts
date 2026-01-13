/**
 * 付費牆中間件
 * 用於 API 路由，檢查用戶是否有權限訪問付費內容
 *
 * 使用方式：
 * 1. 在 API 路由中導入並使用
 * 2. 傳入用戶 ID 和商品代碼
 * 3. 如果未支付，返回 403 錯誤
 */

import { NextResponse } from 'next/server';
import { ProductCode, checkUserAccess } from '@/lib/payment';

// ============================================
// 類型定義
// ============================================

interface PaymentGuardResult {
  hasAccess: boolean;
  response?: NextResponse;
}

interface PaymentGuardOptions {
  userId: string;
  productCode: ProductCode;
  errorMessage?: string;
}

// ============================================
// 付費牆檢查函數
// ============================================

export async function paymentGuard({
  userId,
  productCode,
  errorMessage = '此功能需要付費後才能使用',
}: PaymentGuardOptions): Promise<PaymentGuardResult> {
  // 1. 檢查用戶是否已支付
  const hasAccess = await checkUserAccess(userId, productCode);

  if (hasAccess) {
    return { hasAccess: true };
  }

  // 2. 如果未支付，返回 403 錯誤
  const response = NextResponse.json(
    {
      success: false,
      error: errorMessage,
      code: 'PAYMENT_REQUIRED',
      productCode,
    },
    { status: 403 }
  );

  return { hasAccess: false, response };
}

// ============================================
// API 路由裝飾器（TypeScript 裝飾器語法）
// ============================================

/**
 * 用於包裝 API 處理函數，自動檢查付費狀態
 *
 * 使用範例：
 * ```
 * export const GET = withPaymentGuard('BAZI_FUTURE', async (request, context) => {
 *   // 用戶已支付，執行業務邏輯
 *   return NextResponse.json({ ... });
 * });
 * ```
 */
export function withPaymentGuard<T extends any[]>(
  productCode: ProductCode,
  handler: (request: Request, context: any, userId: string) => Promise<Response>,
  options?: { errorMessage?: string }
) {
  return async (request: Request, context: any) => {
    try {
      // 1. 獲取用戶 session（需要 NextAuth）
      const { getServerSession } = await import('next-auth');
      const { authOptions } = await import('@/lib/auth');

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

      // 2. 檢查付費狀態
      const guardResult = await paymentGuard({
        userId: session.user.id,
        productCode,
        errorMessage: options?.errorMessage,
      });

      if (!guardResult.hasAccess) {
        return guardResult.response;
      }

      // 3. 執行實際處理函數
      return handler(request, context, session.user.id);
    } catch (error) {
      console.error('付費牆中間件錯誤:', error);
      return NextResponse.json(
        {
          success: false,
          error: '伺服器錯誤',
          code: 'SERVER_ERROR',
        },
        { status: 500 }
      );
    }
  };
}

// ============================================
// 客戶端付費狀態檢查 Hook
// ============================================

/**
 * 用於客戶端組件檢查付費狀態
 *
 * 使用範例：
 * ```
 * const { hasAccess, isLoading } = usePaymentAccess('BAZI_FUTURE');
 * ```
 */

export async function checkPaymentAccessClient(
  productCode: ProductCode
): Promise<{ hasAccess: boolean; error?: string }> {
  try {
    const response = await fetch('/api/payment/check-access', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ productCode }),
    });

    const result = await response.json();

    if (response.ok) {
      return { hasAccess: result.hasAccess };
    }

    return { hasAccess: false, error: result.error };
  } catch (error) {
    console.error('檢查付費狀態失敗:', error);
    return { hasAccess: false, error: '檢查付費狀態失敗' };
  }
}

// ============================================
// 預設導出
// ============================================

export default paymentGuard;

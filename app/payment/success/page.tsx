/**
 * 支付成功頁面
 * 顯示支付成功信息和訂單詳情
 */

import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CheckCircleIcon } from 'lucide-react';
import { prisma } from '@/lib/prisma';

// ============================================
// 頁面屬性
// ============================================

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// ============================================
// 獲取訂單資訊
// ============================================

async function getOrder(orderId: string) {
  try {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    if (!order) {
      return null;
    }

    return order;
  } catch (error) {
    console.error('獲取訂單失敗:', error);
    return null;
  }
}

// ============================================
// 主組件
// ============================================

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: { orderId?: string };
}) {
  const orderId = searchParams.orderId;

  if (!orderId) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 py-12 px-4">
      <Suspense fallback={<LoadingState />}>
        <SuccessContent orderId={orderId} />
      </Suspense>
    </div>
  );
}

// ============================================
// 成功內容組件
// ============================================

async function SuccessContent({ orderId }: { orderId: string }) {
  const order = await getOrder(orderId);

  if (!order) {
    return <OrderNotFound />;
  }

  // 格式化金額
  const formatAmount = (amount: number, currency: string) => {
    const symbols: Record<string, string> = {
      TWD: 'NT$',
      HKD: 'HK$',
      USD: 'US$',
    };
    return `${symbols[currency] || currency}${Number(amount)}`;
  };

  // 獲取商品資訊
  const productDetails = order.productDetails as any;
  const productName = productDetails?.name || '命理服務';
  const productDescription = productDetails?.description || '';

  return (
    <div className="max-w-2xl mx-auto">
      {/* 成功圖示 */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
          <CheckCircleIcon className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          支付成功！
        </h1>
        <p className="text-gray-600">
          感謝您的購買，您已成功解鎖付費內容
        </p>
      </div>

      {/* 訂單資訊卡片 */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">訂單詳情</h2>

        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">訂單編號</span>
            <span className="font-medium text-gray-900">{order.orderNumber}</span>
          </div>

          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">商品名稱</span>
            <span className="font-medium text-gray-900">{productName}</span>
          </div>

          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">支付金額</span>
            <span className="font-bold text-lg text-purple-600">
              {formatAmount(Number(order.amount), order.currency)}
            </span>
          </div>

          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">支付時間</span>
            <span className="font-medium text-gray-900">
              {order.paidAt ? new Date(order.paidAt).toLocaleString('zh-TW') : '-'}
            </span>
          </div>

          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-gray-600">訂單狀態</span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              ✓ 已付款
            </span>
          </div>
        </div>
      </div>

      {/* 商品描述 */}
      {productDescription && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">商品說明</h3>
          <p className="text-gray-600">{productDescription}</p>
        </div>
      )}

      {/* 下一步操作 */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">下一步操作</h3>
        <ul className="space-y-2 text-gray-600">
          <li className="flex items-start">
            <span className="text-purple-600 mr-2">1.</span>
            <span>前往「會員中心」查看您的訂單記錄</span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-2">2.</span>
            <span>重新進入算命工具頁面，即可查看完整付費內容</span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-2">3.</span>
            <span>如有問題，可透過「客服中心」聯繫我們</span>
          </li>
        </ul>
      </div>

      {/* 操作按鈕 */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/dashboard"
          className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 transition-colors"
        >
          前往會員中心
        </Link>
        <Link
          href="/"
          className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
        >
          回到首頁
        </Link>
      </div>

      {/* 聯繫客服 */}
      <div className="mt-6 text-center text-sm text-gray-500">
        <p>如有任何問題，請聯繫客服：service@minglixuexi.com</p>
      </div>
    </div>
  );
}

// ============================================
// 載入中狀態
// ============================================

function LoadingState() {
  return (
    <div className="max-w-2xl mx-auto text-center py-12">
      <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
      <p className="text-gray-600">載入中...</p>
    </div>
  );
}

// ============================================
// 訂單不存在
// ============================================

function OrderNotFound() {
  return (
    <div className="max-w-2xl mx-auto text-center py-12">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-4">
        <svg className="w-12 h-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">訂單不存在</h1>
      <p className="text-gray-600 mb-6">找不到該訂單，請確認訂單編號是否正確</p>
      <Link
        href="/dashboard"
        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 transition-colors"
      >
        前往會員中心
      </Link>
    </div>
  );
}

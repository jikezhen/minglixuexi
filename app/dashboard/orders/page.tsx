import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { formatPrice } from '@/lib/payment';
import Link from 'next/link';

// ============================================
// 用戶訂單記錄頁面
// 功能：顯示所有訂單記錄，支持查看詳情
// ============================================

const ORDER_STATUS_LABELS: Record<string, { label: string; bg: string; text: string }> = {
  PENDING: { label: '待付款', bg: 'bg-gray-100', text: 'text-gray-700' },
  PAID: { label: '已付款', bg: 'bg-green-100', text: 'text-green-700' },
  PROCESSING: { label: '處理中', bg: 'bg-blue-100', text: 'text-blue-700' },
  COMPLETED: { label: '已完成', bg: 'bg-purple-100', text: 'text-purple-700' },
  REFUNDED: { label: '已退款', bg: 'bg-red-100', text: 'text-red-700' },
  CANCELLED: { label: '已取消', bg: 'bg-gray-100', text: 'text-gray-500' },
  EXPIRED: { label: '已過期', bg: 'bg-gray-100', text: 'text-gray-500' },
};

const PRODUCT_TYPE_LABELS: Record<string, string> = {
  BAZI_BASIC: '基礎八字解析',
  BAZI_FUTURE: '八字未來運勢',
  DETAILED_YUNSHI: '詳細流年運勢',
  JIEMENG: '解夢服務',
  QIMING: '起名服務',
  TAISUI: '太歲解析',
  ZHONGER: '種生基',
  FENGSHUI: '風水諮詢',
  COMBO_PACKAGE: '組合套餐',
};

export default async function OrdersPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/auth/signin');
  }

  // 獲取所有訂單
  const orders = await prisma.order.findMany({
    where: {
      userId: session.user.id,
      deletedAt: null,
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: 50,
  });

  // 計算統計數據
  const totalSpent = orders
    .filter(o => o.status === 'PAID' || o.status === 'COMPLETED')
    .reduce((sum, o) => sum + Number(o.amount), 0);

  const paidOrders = orders.filter(o => o.status === 'PAID' || o.status === 'COMPLETED').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* 頂部導航 */}
      <nav className="border-b border-purple-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-purple-50 hover:text-purple-600"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">訂單記錄</h1>
                <p className="text-sm text-gray-500">共 {orders.length} 條訂單</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* 統計卡片 */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
            <p className="text-sm font-medium text-gray-500">總消費</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">
              {formatPrice(totalSpent, 'TWD')}
            </p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
            <p className="text-sm font-medium text-gray-500">成功訂單</p>
            <p className="mt-2 text-2xl font-bold text-green-600">{paidOrders}</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
            <p className="text-sm font-medium text-gray-500">總訂單數</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">{orders.length}</p>
          </div>
        </div>

        {orders.length === 0 ? (
          // 空狀態
          <div className="flex min-h-[400px] items-center justify-center rounded-xl bg-white p-12 shadow-sm ring-1 ring-gray-900/5">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-purple-100">
                <svg className="h-10 w-10 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">還沒有訂單記錄</h3>
              <p className="mt-2 text-sm text-gray-500">
                開始您的第一次付費算命吧
              </p>
              <Link
                href="/bazi/calculator"
                className="mt-6 inline-flex items-center rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700"
              >
                開始算命
                <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </Link>
            </div>
          </div>
        ) : (
          // 訂單列表
          <div className="space-y-4">
            {orders.map((order) => {
              const status = ORDER_STATUS_LABELS[order.status] || ORDER_STATUS_LABELS.PENDING;
              const productName = (order.productDetails as any)?.name || PRODUCT_TYPE_LABELS[order.productType] || order.productType;

              return (
                <div
                  key={order.id}
                  className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 transition-shadow hover:shadow-md"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex-1">
                      {/* 訂單號和狀態 */}
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-gray-900">{order.orderNumber}</h3>
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${status.bg} ${status.text}`}>
                          {status.label}
                        </span>
                      </div>

                      {/* 商品名稱 */}
                      <p className="mt-2 text-sm text-gray-600">{productName}</p>

                      {/* 商品詳情 */}
                      {order.productDetails && (order.productDetails as any).description && (
                        <p className="mt-1 text-xs text-gray-500">
                          {(order.productDetails as any).description}
                        </p>
                      )}

                      {/* 支付信息 */}
                      <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500">
                        <span>支付方式：{order.paymentMethod || 'Stripe'}</span>
                        {order.paidAt && (
                          <span>付款時間：{new Date(order.paidAt).toLocaleString('zh-TW')}</span>
                        )}
                        <span>下單時間：{new Date(order.createdAt).toLocaleString('zh-TW')}</span>
                      </div>

                      {/* 退款信息 */}
                      {order.status === 'REFUNDED' && (
                        <div className="mt-3 rounded-lg bg-red-50 p-3">
                          <p className="text-sm text-red-700">
                            <span className="font-medium">已退款</span>
                            {order.refundId && <span className="ml-2">（退款ID：{order.refundId}）</span>}
                          </p>
                          {order.refundReason && (
                            <p className="mt-1 text-xs text-red-600">原因：{order.refundReason}</p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* 金額和操作 */}
                    <div className="flex items-center gap-4 sm:border-l sm:pl-4">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-900">
                          {formatPrice(Number(order.amount), order.currency)}
                        </p>
                        <p className="text-xs text-gray-500">{order.currency}</p>
                      </div>

                      {/* 根據訂單狀態顯示不同操作 */}
                      <div className="flex gap-2">
                        {order.status === 'PENDING' && (
                          <Link
                            href={`/payment?orderId=${order.id}`}
                            className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700"
                          >
                            去付款
                          </Link>
                        )}
                        {(order.status === 'PAID' || order.status === 'COMPLETED') && order.calculationId && (
                          <Link
                            href={`/dashboard/calculations/${order.calculationId}`}
                            className="rounded-lg border border-purple-600 px-4 py-2 text-sm font-medium text-purple-600 transition-colors hover:bg-purple-50"
                          >
                            查看結果
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 備註 */}
                  {order.notes && (
                    <div className="mt-4 rounded-lg bg-gray-50 p-3">
                      <p className="text-xs text-gray-500">備註：{order.notes}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// 確保使用 SSR
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

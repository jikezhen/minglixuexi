'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { formatPrice } from '@/lib/payment';

interface OrderUser {
  id: string;
  email: string;
  name: string | null;
}

interface Order {
  id: string;
  orderNumber: string;
  amount: number;
  currency: string;
  status: string;
  productType: string;
  productDetails: any;
  paymentMethod: string | null;
  paymentId: string | null;
  paidAt: Date | null;
  refundedAt: Date | null;
  refundId: string | null;
  refundReason: string | null;
  createdAt: Date;
  user: OrderUser;
}

interface OrdersManagementClientProps {
  orders: Order[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
  currentStatus: string;
  currentSearch: string;
}

const ORDER_STATUS_LABELS: Record<string, { label: string; bg: string; text: string }> = {
  PENDING: { label: '待付款', bg: 'bg-gray-100', text: 'text-gray-700' },
  PAID: { label: '已付款', bg: 'bg-green-100', text: 'text-green-700' },
  PROCESSING: { label: '處理中', bg: 'bg-blue-100', text: 'text-blue-700' },
  COMPLETED: { label: '已完成', bg: 'bg-purple-100', text: 'text-purple-700' },
  REFUNDED: { label: '已退款', bg: 'bg-red-100', text: 'text-red-700' },
  CANCELLED: { label: '已取消', bg: 'bg-gray-100', text: 'text-gray-500' },
  EXPIRED: { label: '已過期', bg: 'bg-gray-100', text: 'text-gray-500' },
};

export function OrdersManagementClient({
  orders,
  totalCount,
  totalPages,
  currentPage,
  currentStatus,
  currentSearch,
}: OrdersManagementClientProps) {
  const router = useRouter();
  const [processingRefund, setProcessingRefund] = useState<string | null>(null);

  // 處理退款
  const handleRefund = async (orderId: string, paymentId: string) => {
    if (!confirm('確定要退款此訂單嗎？此操作不可逆轉。')) {
      return;
    }

    const reason = prompt('請輸入退款原因：');
    if (!reason) return;

    setProcessingRefund(orderId);

    try {
      const response = await fetch('/api/admin/refund', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, reason }),
      });

      const data = await response.json();

      if (data.success) {
        alert('退款成功！');
        router.refresh();
      } else {
        alert(data.error || '退款失敗');
      }
    } catch (error) {
      console.error('退款錯誤:', error);
      alert('退款失敗，請稍後再試');
    } finally {
      setProcessingRefund(null);
    }
  };

  // 處理搜索
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const search = formData.get('search') as string;
    const status = formData.get('status') as string;

    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (status && status !== 'ALL') params.set('status', status);

    router.push(`/admin/orders?${params.toString()}`);
  };

  return (
    <div className="space-y-6">
      {/* 搜索和篩選 */}
      <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-900/5">
        <form onSubmit={handleSearch} className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              name="search"
              defaultValue={currentSearch}
              placeholder="搜索訂單號、信箱或姓名..."
              className="block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
            />
          </div>
          <div>
            <select
              name="status"
              defaultValue={currentStatus}
              className="block rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
            >
              <option value="ALL">所有狀態</option>
              <option value="PENDING">待付款</option>
              <option value="PAID">已付款</option>
              <option value="PROCESSING">處理中</option>
              <option value="COMPLETED">已完成</option>
              <option value="REFUNDED">已退款</option>
              <option value="CANCELLED">已取消</option>
              <option value="EXPIRED">已過期</option>
            </select>
          </div>
          <button
            type="submit"
            className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700"
          >
            搜索
          </button>
        </form>
      </div>

      {/* 訂單列表 */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-900/5">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  訂單號
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  用戶
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  商品
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  金額
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  狀態
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  創建時間
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-gray-500">
                    沒有找到訂單
                  </td>
                </tr>
              ) : (
                orders.map((order) => {
                  const status = ORDER_STATUS_LABELS[order.status] || ORDER_STATUS_LABELS.PENDING;
                  const canRefund = (order.status === 'PAID' || order.status === 'COMPLETED') && !order.refundedAt;
                  const productName = (order.productDetails as any)?.name || order.productType;

                  return (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap px-6 py-4 text-sm">
                        <div className="font-medium text-gray-900">{order.orderNumber}</div>
                        {order.paymentId && (
                          <div className="text-xs text-gray-500">ID: {order.paymentId.slice(0, 12)}...</div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="text-gray-900">{order.user.name || '未設置'}</div>
                        <div className="text-gray-500">{order.user.email}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {productName}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm">
                        <div className="font-semibold text-gray-900">
                          {formatPrice(Number(order.amount), order.currency)}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm">
                        <span className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${status.bg} ${status.text}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                        {new Date(order.createdAt).toLocaleString('zh-TW')}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                        <div className="flex items-center justify-end gap-2">
                          {/* 查看詳情 */}
                          <Link
                            href={`/admin/orders/${order.id}`}
                            className="text-purple-600 hover:text-purple-700"
                          >
                            詳情
                          </Link>

                          {/* 退款按鈕 */}
                          {canRefund && (
                            <>
                              <span className="text-gray-300">|</span>
                              <button
                                onClick={() => order.paymentId && handleRefund(order.id, order.paymentId)}
                                disabled={processingRefund === order.id}
                                className="text-red-600 hover:text-red-700 disabled:text-gray-400"
                              >
                                {processingRefund === order.id ? '處理中...' : '退款'}
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* 分頁 */}
        {totalPages > 1 && (
          <div className="border-t border-gray-200 bg-gray-50 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                顯示第 {(currentPage - 1) * 20 + 1} 到 {Math.min(currentPage * 20, totalCount)} 筆，共 {totalCount} 筆
              </div>
              <div className="flex gap-2">
                {currentPage > 1 && (
                  <Link
                    href={`/admin/orders?page=${currentPage - 1}&status=${currentStatus}&search=${currentSearch}`}
                    className="rounded-lg border border-gray-300 px-3 py-1 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    上一頁
                  </Link>
                )}
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }

                  return (
                    <Link
                      key={pageNum}
                      href={`/admin/orders?page=${pageNum}&status=${currentStatus}&search=${currentSearch}`}
                      className={`rounded-lg px-3 py-1 text-sm ${
                        currentPage === pageNum
                          ? 'bg-purple-600 text-white'
                          : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {pageNum}
                    </Link>
                  );
                })}
                {currentPage < totalPages && (
                  <Link
                    href={`/admin/orders?page=${currentPage + 1}&status=${currentStatus}&search=${currentSearch}`}
                    className="rounded-lg border border-gray-300 px-3 py-1 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    下一頁
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

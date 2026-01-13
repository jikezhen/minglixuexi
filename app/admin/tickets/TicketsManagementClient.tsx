'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { formatPrice } from '@/lib/payment';

interface TicketUser {
  id: string;
  email: string;
  name: string | null;
}

interface TicketOrder {
  id: string;
  orderNumber: string;
  amount: number;
  currency: string;
  status: string;
}

interface Ticket {
  id: string;
  title: string;
  content: string;
  category: string;
  priority: string;
  status: string;
  adminReply: string | null;
  repliedAt: Date | null;
  resolvedAt: Date | null;
  closedAt: Date | null;
  createdAt: Date;
  user: TicketUser;
  order: TicketOrder | null;
}

interface TicketsManagementClientProps {
  tickets: Ticket[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
  currentStatus: string;
  currentCategory: string;
  adminId: string;
}

const TICKET_STATUS_LABELS: Record<string, { label: string; bg: string; text: string }> = {
  OPEN: { label: '待處理', bg: 'bg-orange-100', text: 'text-orange-700' },
  PROCESSING: { label: '處理中', bg: 'bg-blue-100', text: 'text-blue-700' },
  RESOLVED: { label: '已解決', bg: 'bg-green-100', text: 'text-green-700' },
  CLOSED: { label: '已關閉', bg: 'bg-gray-100', text: 'text-gray-500' },
  REOPENED: { label: '已重新開啟', bg: 'bg-purple-100', text: 'text-purple-700' },
};

const TICKET_CATEGORY_LABELS: Record<string, string> = {
  PAYMENT: '付款問題',
  CALCULATION: '算命問題',
  TECHNICAL: '技術問題',
  REFUND: '退款申請',
  ACCOUNT: '帳號問題',
  OTHER: '其他問題',
};

const TICKET_PRIORITY_LABELS: Record<string, { label: string; color: string }> = {
  LOW: { label: '低', color: 'bg-gray-100 text-gray-600' },
  NORMAL: { label: '中', color: 'bg-blue-100 text-blue-600' },
  HIGH: { label: '高', color: 'bg-orange-100 text-orange-600' },
  URGENT: { label: '緊急', color: 'bg-red-100 text-red-600' },
};

export function TicketsManagementClient({
  tickets,
  totalCount,
  totalPages,
  currentPage,
  currentStatus,
  currentCategory,
  adminId,
}: TicketsManagementClientProps) {
  const router = useRouter();
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [replyText, setReplyText] = useState('');

  // 處理工單狀態變更
  const handleStatusChange = async (ticketId: string, newStatus: string) => {
    setIsProcessing(true);
    try {
      const response = await fetch(`/api/admin/tickets/${ticketId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus,
          adminId,
        }),
      });

      const data = await response.json();
      if (data.success) {
        router.refresh();
      } else {
        alert(data.error || '操作失敗');
      }
    } catch (error) {
      console.error('操作錯誤:', error);
      alert('操作失敗，請稍後再試');
    } finally {
      setIsProcessing(false);
    }
  };

  // 提交回覆
  const handleReply = async () => {
    if (!selectedTicket || !replyText.trim()) return;

    setIsProcessing(true);
    try {
      const response = await fetch(`/api/admin/tickets/${selectedTicket.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminReply: replyText,
          status: 'PROCESSING',
          adminId,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setReplyText('');
        setSelectedTicket(null);
        router.refresh();
      } else {
        alert(data.error || '回覆失敗');
      }
    } catch (error) {
      console.error('回覆錯誤:', error);
      alert('回覆失敗，請稍後再試');
    } finally {
      setIsProcessing(false);
    }
  };

  // 處理退款
  const handleRefund = async () => {
    if (!selectedTicket?.order) return;

    if (!confirm(`確定要退款訂單 ${selectedTicket.order.orderNumber} 嗎？金額：${formatPrice(Number(selectedTicket.order.amount), selectedTicket.order.currency)}`)) {
      return;
    }

    const reason = prompt('請輸入退款原因：');
    if (!reason) return;

    setIsProcessing(true);
    try {
      const response = await fetch('/api/admin/refund', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: selectedTicket.order.id,
          reason,
          ticketId: selectedTicket.id,
        }),
      });

      const data = await response.json();
      if (data.success) {
        alert('退款成功！');
        setSelectedTicket(null);
        router.refresh();
      } else {
        alert(data.error || '退款失敗');
      }
    } catch (error) {
      console.error('退款錯誤:', error);
      alert('退款失敗，請稍後再試');
    } finally {
      setIsProcessing(false);
    }
  };

  // 開啟工單詳情
  const openTicketDetail = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setReplyText(ticket.adminReply || '');
  };

  return (
    <div className="space-y-6">
      {/* 篩選器 */}
      <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-900/5">
        <div className="flex flex-wrap gap-4">
          <div>
            <select
              value={currentStatus}
              onChange={(e) => {
                const params = new URLSearchParams();
                if (e.target.value !== 'ALL') params.set('status', e.target.value);
                if (currentCategory !== 'ALL') params.set('category', currentCategory);
                router.push(`/admin/tickets?${params.toString()}`);
              }}
              className="block rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
            >
              <option value="ALL">所有狀態</option>
              <option value="OPEN">待處理</option>
              <option value="PROCESSING">處理中</option>
              <option value="RESOLVED">已解決</option>
              <option value="CLOSED">已關閉</option>
            </select>
          </div>
          <div>
            <select
              value={currentCategory}
              onChange={(e) => {
                const params = new URLSearchParams();
                if (currentStatus !== 'ALL') params.set('status', currentStatus);
                if (e.target.value !== 'ALL') params.set('category', e.target.value);
                router.push(`/admin/tickets?${params.toString()}`);
              }}
              className="block rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
            >
              <option value="ALL">所有類別</option>
              <option value="PAYMENT">付款問題</option>
              <option value="CALCULATION">算命問題</option>
              <option value="TECHNICAL">技術問題</option>
              <option value="REFUND">退款申請</option>
              <option value="ACCOUNT">帳號問題</option>
              <option value="OTHER">其他問題</option>
            </select>
          </div>
        </div>
      </div>

      {/* 工單列表 */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-900/5">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  標題
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  用戶
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  類別
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  優先級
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
              {tickets.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-gray-500">
                    沒有找到工單
                  </td>
                </tr>
              ) : (
                tickets.map((ticket) => {
                  const status = TICKET_STATUS_LABELS[ticket.status] || TICKET_STATUS_LABELS.OPEN;
                  const priority = TICKET_PRIORITY_LABELS[ticket.priority] || TICKET_PRIORITY_LABELS.NORMAL;
                  const category = TICKET_CATEGORY_LABELS[ticket.category] || ticket.category;

                  return (
                    <tr key={ticket.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{ticket.title}</div>
                        <div className="text-xs text-gray-500 line-clamp-1">{ticket.content}</div>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="text-gray-900">{ticket.user.name || '未設置'}</div>
                        <div className="text-gray-500">{ticket.user.email}</div>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className="inline-flex rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
                          {category}
                        </span>
                        {ticket.order && (
                          <div className="mt-1 text-xs text-gray-500">
                            訂單：{ticket.order.orderNumber}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`inline-flex rounded px-2 py-1 text-xs font-medium ${priority.color}`}>
                          {priority.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${status.bg} ${status.text}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                        {new Date(ticket.createdAt).toLocaleString('zh-TW')}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                        <button
                          onClick={() => openTicketDetail(ticket)}
                          className="text-purple-600 hover:text-purple-700"
                        >
                          處理
                        </button>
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
                第 {(currentPage - 1) * 20 + 1} 到 {Math.min(currentPage * 20, totalCount)} 筆，共 {totalCount} 筆
              </div>
              <div className="flex gap-2">
                {currentPage > 1 && (
                  <Link
                    href={`/admin/tickets?page=${currentPage - 1}&status=${currentStatus}&category=${currentCategory}`}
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
                      href={`/admin/tickets?page=${pageNum}&status=${currentStatus}&category=${currentCategory}`}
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
                    href={`/admin/tickets?page=${currentPage + 1}&status=${currentStatus}&category=${currentCategory}`}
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

      {/* 工單詳情彈窗 */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{selectedTicket.title}</h3>
              <button
                onClick={() => setSelectedTicket(null)}
                className="text-gray-400 hover:text-gray-500"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* 工單信息 */}
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">用戶：</span>
                <span className="text-sm font-medium text-gray-900">
                  {selectedTicket.user.name || selectedTicket.user.email}
                </span>
              </div>

              {selectedTicket.order && (
                <div className="rounded-lg bg-gray-50 p-3">
                  <div className="text-sm font-medium text-gray-900">關聯訂單</div>
                  <div className="mt-1 text-sm text-gray-600">
                    {selectedTicket.order.orderNumber} · {formatPrice(Number(selectedTicket.order.amount), selectedTicket.order.currency)}
                  </div>
                </div>
              )}

              <div>
                <div className="text-sm font-medium text-gray-900">工單內容</div>
                <div className="mt-1 text-sm text-gray-600 whitespace-pre-wrap">{selectedTicket.content}</div>
              </div>

              {selectedTicket.adminReply && (
                <div className="rounded-lg bg-purple-50 p-3">
                  <div className="text-sm font-medium text-purple-900">已回覆</div>
                  <div className="mt-1 text-sm text-gray-700 whitespace-pre-wrap">{selectedTicket.adminReply}</div>
                </div>
              )}
            </div>

            {/* 回覆區域 */}
            <div className="space-y-4">
              <div>
                <label htmlFor="reply" className="block text-sm font-medium text-gray-700">
                  管理員回覆
                </label>
                <textarea
                  id="reply"
                  rows={4}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="輸入回覆內容..."
                  className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
                  disabled={isProcessing}
                />
              </div>

              {/* 操作按鈕 */}
              <div className="flex flex-wrap gap-3 border-t border-gray-200 pt-4">
                <button
                  onClick={handleReply}
                  disabled={isProcessing || !replyText.trim()}
                  className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 disabled:bg-gray-400"
                >
                  提交回覆
                </button>

                {selectedTicket.status === 'OPEN' && (
                  <button
                    onClick={() => handleStatusChange(selectedTicket.id, 'PROCESSING')}
                    disabled={isProcessing}
                    className="rounded-lg border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
                  >
                    標記為處理中
                  </button>
                )}

                {(selectedTicket.status === 'OPEN' || selectedTicket.status === 'PROCESSING') && (
                  <button
                    onClick={() => handleStatusChange(selectedTicket.id, 'RESOLVED')}
                    disabled={isProcessing}
                    className="rounded-lg border border-green-600 px-4 py-2 text-sm font-medium text-green-600 hover:bg-green-50"
                  >
                    標記為已解決
                  </button>
                )}

                {selectedTicket.status === 'RESOLVED' && (
                  <button
                    onClick={() => handleStatusChange(selectedTicket.id, 'CLOSED')}
                    disabled={isProcessing}
                    className="rounded-lg border border-gray-600 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
                  >
                    關閉工單
                  </button>
                )}

                {selectedTicket.category === 'REFUND' && selectedTicket.order && selectedTicket.order.status !== 'REFUNDED' && (
                  <button
                    onClick={handleRefund}
                    disabled={isProcessing}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                  >
                    執行退款
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

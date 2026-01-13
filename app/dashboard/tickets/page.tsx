import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

// ============================================
// 用戶工單列表頁面
// 功能：顯示所有工單，支持查看詳情和回覆
// ============================================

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

export default async function TicketsPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/auth/signin');
  }

  // 獲取所有工單
  const tickets = await prisma.ticket.findMany({
    where: {
      userId: session.user.id,
      deletedAt: null,
    },
    include: {
      order: {
        select: {
          orderNumber: true,
          productType: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: 50,
  });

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
                <h1 className="text-2xl font-bold text-gray-900">我的工單</h1>
                <p className="text-sm text-gray-500">共 {tickets.length} 條工單</p>
              </div>
            </div>
            <Link
              href="/dashboard/ticket/new"
              className="inline-flex items-center rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700"
            >
              <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              新建工單
            </Link>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {tickets.length === 0 ? (
          // 空狀態
          <div className="flex min-h-[400px] items-center justify-center rounded-xl bg-white p-12 shadow-sm ring-1 ring-gray-900/5">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-purple-100">
                <svg className="h-10 w-10 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3.75h9m-9 3.75h9m-9 3.75h9m1.5-12H21l-1.5-1.5M16.5 8.25L19.5 5.25m-3 8.25l3 3m0 0l-3 3m3-3H9m-7.5 3L1.5 17.25" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">還沒有工單記錄</h3>
              <p className="mt-2 text-sm text-gray-500">
                有任何問題嗎？提交工單讓我們幫您解決
              </p>
              <Link
                href="/dashboard/ticket/new"
                className="mt-6 inline-flex items-center rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700"
              >
                提交工單
                <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </Link>
            </div>
          </div>
        ) : (
          // 工單列表
          <div className="space-y-4">
            {tickets.map((ticket) => {
              const status = TICKET_STATUS_LABELS[ticket.status] || TICKET_STATUS_LABELS.OPEN;
              const priority = TICKET_PRIORITY_LABELS[ticket.priority] || TICKET_PRIORITY_LABELS.NORMAL;
              const category = TICKET_CATEGORY_LABELS[ticket.category] || ticket.category;

              return (
                <div
                  key={ticket.id}
                  className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 transition-shadow hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {/* 標題和標籤 */}
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-gray-900">{ticket.title}</h3>
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${status.bg} ${status.text}`}>
                          {status.label}
                        </span>
                        <span className={`rounded px-2 py-0.5 text-xs font-medium ${priority.color}`}>
                          {priority.label}優先級
                        </span>
                        <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                          {category}
                        </span>
                      </div>

                      {/* 關聯訂單 */}
                      {ticket.order && (
                        <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                          </svg>
                          <span>訂單：{ticket.order.orderNumber}</span>
                        </div>
                      )}

                      {/* 工單內容 */}
                      <p className="mt-3 text-sm text-gray-600 line-clamp-2">
                        {ticket.content}
                      </p>

                      {/* 管理員回覆 */}
                      {ticket.adminReply && (
                        <div className="mt-4 rounded-lg bg-purple-50 p-4">
                          <div className="flex items-center gap-2 text-sm font-medium text-purple-900">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                            管理員回覆
                          </div>
                          <p className="mt-2 text-sm text-gray-700">{ticket.adminReply}</p>
                          {ticket.repliedAt && (
                            <p className="mt-2 text-xs text-gray-500">
                              回覆時間：{new Date(ticket.repliedAt).toLocaleString('zh-TW')}
                            </p>
                          )}
                        </div>
                      )}

                      {/* 時間信息 */}
                      <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500">
                        <span>建立時間：{new Date(ticket.createdAt).toLocaleString('zh-TW')}</span>
                        {ticket.resolvedAt && (
                          <span>解決時間：{new Date(ticket.resolvedAt).toLocaleString('zh-TW')}</span>
                        )}
                        {ticket.closedAt && (
                          <span>關閉時間：{new Date(ticket.closedAt).toLocaleString('zh-TW')}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 操作按鈕 */}
                  <div className="mt-4 flex gap-2 border-t border-gray-100 pt-4">
                    {ticket.status === 'RESOLVED' && (
                      <button
                        className="rounded-lg border border-purple-600 px-4 py-2 text-sm font-medium text-purple-600 transition-colors hover:bg-purple-50"
                      >
                        重新開啟
                      </button>
                    )}
                    {ticket.status === 'OPEN' && ticket.adminReply && (
                      <button
                        className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700"
                      >
                        標記為已解決
                      </button>
                    )}
                  </div>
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

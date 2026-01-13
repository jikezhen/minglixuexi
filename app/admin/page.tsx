import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { formatPrice } from '@/lib/payment';
import Link from 'next/link';

// ============================================
// 管理員後台儀表板
// 功能：顯示總體統計數據、最新工單、今日支付
// ============================================

export default async function AdminDashboardPage() {
  const session = await auth();

  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/auth/signin');
  }

  // 獲取統計數據
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const [
    totalOrders,
    totalRevenue,
    todayOrders,
    todayRevenue,
    openTickets,
    totalUsers,
    pendingRefunds,
  ] = await Promise.all([
    // 總訂單數
    prisma.order.count({
      where: { deletedAt: null },
    }),
    // 總收入
    prisma.order.aggregate({
      where: {
        deletedAt: null,
        status: { in: ['PAID', 'COMPLETED'] },
      },
      _sum: { amount: true },
    }),
    // 今日訂單
    prisma.order.count({
      where: {
        deletedAt: null,
        createdAt: { gte: todayStart },
      },
    }),
    // 今日收入
    prisma.order.aggregate({
      where: {
        deletedAt: null,
        status: { in: ['PAID', 'COMPLETED'] },
        paidAt: { gte: todayStart },
      },
      _sum: { amount: true },
    }),
    // 待處理工單
    prisma.ticket.count({
      where: {
        deletedAt: null,
        status: { in: ['OPEN', 'PROCESSING'] },
      },
    }),
    // 總用戶數
    prisma.user.count({
      where: { deletedAt: null },
    }),
    // 待退款訂單
    prisma.order.count({
      where: {
        deletedAt: null,
        status: { in: ['PAID', 'COMPLETED'] },
        refundedAt: null,
        tickets: {
          some: {
            category: 'REFUND',
            status: { in: ['OPEN', 'PROCESSING'] },
          },
        },
      },
    }),
  ]);

  // 獲取最新工單
  const recentTickets = await prisma.ticket.findMany({
    where: {
      deletedAt: null,
      status: { in: ['OPEN', 'PROCESSING'] },
    },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          name: true,
        },
      },
      order: {
        select: {
          id: true,
          orderNumber: true,
          amount: true,
          currency: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: 5,
  });

  // 獲取最新訂單
  const recentOrders = await prisma.order.findMany({
    where: {
      deletedAt: null,
    },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: 5,
  });

  const revenue = totalRevenue._sum.amount ? Number(totalRevenue._sum.amount) : 0;
  const todayRev = todayRevenue._sum.amount ? Number(todayRevenue._sum.amount) : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 頂部導航 */}
      <nav className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-600">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">管理員後台</h1>
                <p className="text-sm text-gray-500">歡迎回來，{session.user.name || '管理員'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                返回用戶中心
              </Link>
              <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
                管理員
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* 側邊欄 + 內容區 */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* 側邊欄導航 */}
          <aside className="lg:col-span-3">
            <nav className="space-y-1">
              <Link
                href="/admin"
                className="flex items-center rounded-lg bg-purple-50 px-3 py-2 text-sm font-medium text-purple-700"
              >
                <svg className="mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                </svg>
                儀表板
              </Link>
              <Link
                href="/admin/orders"
                className="flex items-center rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
              >
                <svg className="mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                </svg>
                訂單管理
              </Link>
              <Link
                href="/admin/tickets"
                className="flex items-center rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
              >
                <svg className="mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3.75h9m-9 3.75h9m-9 3.75h9m1.5-12H21l-1.5-1.5M16.5 8.25L19.5 5.25m-3 8.25l3 3m0 0l-3 3m3-3H9m-7.5 3L1.5 17.25" />
                </svg>
                工單管理
                {openTickets > 0 && (
                  <span className="ml-auto rounded-full bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-600">
                    {openTickets}
                  </span>
                )}
              </Link>
            </nav>
          </aside>

          {/* 主內容區 */}
          <main className="lg:col-span-9">
            {/* 統計卡片 */}
            <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">總訂單數</p>
                    <p className="mt-2 text-3xl font-bold text-gray-900">{totalOrders}</p>
                    <p className="mt-1 text-xs text-gray-500">今日新增 {todayOrders} 單</p>
                  </div>
                  <div className="rounded-full bg-blue-100 p-3">
                    <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">總收入</p>
                    <p className="mt-2 text-3xl font-bold text-gray-900">{formatPrice(revenue, 'TWD')}</p>
                    <p className="mt-1 text-xs text-gray-500">今日 {formatPrice(todayRev, 'TWD')}</p>
                  </div>
                  <div className="rounded-full bg-green-100 p-3">
                    <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">待處理工單</p>
                    <p className="mt-2 text-3xl font-bold text-gray-900">{openTickets}</p>
                    <p className="mt-1 text-xs text-gray-500">需儘速處理</p>
                  </div>
                  <div className="rounded-full bg-orange-100 p-3">
                    <svg className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3.75h9m-9 3.75h9m-9 3.75h9m1.5-12H21l-1.5-1.5M16.5 8.25L19.5 5.25m-3 8.25l3 3m0 0l-3 3m3-3H9m-7.5 3L1.5 17.25" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">總用戶數</p>
                    <p className="mt-2 text-3xl font-bold text-gray-900">{totalUsers}</p>
                    <p className="mt-1 text-xs text-gray-500">註冊會員</p>
                  </div>
                  <div className="rounded-full bg-purple-100 p-3">
                    <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* 最新工單 */}
              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">待處理工單</h2>
                  <Link href="/admin/tickets" className="text-sm font-medium text-purple-600 hover:text-purple-700">
                    查看全部
                  </Link>
                </div>
                <div className="space-y-3">
                  {recentTickets.length === 0 ? (
                    <p className="py-4 text-center text-sm text-gray-500">沒有待處理工單</p>
                  ) : (
                    recentTickets.map((ticket) => (
                      <div
                        key={ticket.id}
                        className="flex items-center justify-between rounded-lg border border-gray-100 p-3 hover:bg-gray-50"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 truncate">{ticket.title}</p>
                          <p className="text-xs text-gray-500">
                            {ticket.user.name || ticket.user.email}
                            {ticket.order && ` · ${ticket.order.orderNumber}`}
                          </p>
                        </div>
                        <div className="ml-3 flex items-center gap-2">
                          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            ticket.category === 'REFUND' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                          }`}>
                            {ticket.category === 'REFUND' ? '退款' : ticket.status === 'OPEN' ? '待處理' : '處理中'}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* 最新訂單 */}
              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">最新訂單</h2>
                  <Link href="/admin/orders" className="text-sm font-medium text-purple-600 hover:text-purple-700">
                    查看全部
                  </Link>
                </div>
                <div className="space-y-3">
                  {recentOrders.length === 0 ? (
                    <p className="py-4 text-center text-sm text-gray-500">沒有訂單記錄</p>
                  ) : (
                    recentOrders.map((order) => {
                      const statusConfig = {
                        PENDING: { bg: 'bg-gray-100', text: 'text-gray-700', label: '待付款' },
                        PAID: { bg: 'bg-green-100', text: 'text-green-700', label: '已付款' },
                        REFUNDED: { bg: 'bg-red-100', text: 'text-red-700', label: '已退款' },
                      };
                      const status = statusConfig[order.status as keyof typeof statusConfig] || statusConfig.PENDING;

                      return (
                        <div
                          key={order.id}
                          className="flex items-center justify-between rounded-lg border border-gray-100 p-3 hover:bg-gray-50"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900">{order.orderNumber}</p>
                            <p className="text-xs text-gray-500">{order.user.name || order.user.email}</p>
                          </div>
                          <div className="ml-3 flex items-center gap-3">
                            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${status.bg} ${status.text}`}>
                              {status.label}
                            </span>
                            <p className="text-sm font-semibold text-gray-900">
                              {formatPrice(Number(order.amount), order.currency)}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* 待退款提示 */}
            {pendingRefunds > 0 && (
              <div className="mt-6 rounded-xl border border-orange-200 bg-orange-50 p-4">
                <div className="flex">
                  <svg className="h-5 w-5 text-orange-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                  </svg>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-orange-800">
                      有 {pendingRefunds} 筆退款申請待處理
                    </h3>
                    <p className="mt-1 text-sm text-orange-700">
                      請前往 <Link href="/admin/tickets" className="font-medium underline">工單管理</Link> 處理
                    </p>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

// 確保使用 SSR
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

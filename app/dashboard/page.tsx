import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { formatPrice } from '@/lib/payment';
import Link from 'next/link';

// ============================================
// 用戶中心主頁面
// 功能：顯示用戶資訊、快速統計、快捷入口
// ============================================

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/auth/signin');
  }

  // 獲取用戶統計數據
  const [calculationCount, orderCount, ticketCount] = await Promise.all([
    prisma.calculationRecord.count({
      where: {
        userId: session.user.id,
        deletedAt: null,
      },
    }),
    prisma.order.count({
      where: {
        userId: session.user.id,
        deletedAt: null,
      },
    }),
    prisma.ticket.count({
      where: {
        userId: session.user.id,
        deletedAt: null,
        status: { in: ['OPEN', 'PROCESSING'] },
      },
    }),
  ]);

  // 獲取用戶個人資料
  const profile = await prisma.profile.findUnique({
    where: { userId: session.user.id },
  });

  // 獲取最新訂單
  const recentOrders = await prisma.order.findMany({
    where: {
      userId: session.user.id,
      deletedAt: null,
    },
    orderBy: { createdAt: 'desc' },
    take: 3,
  });

  // 獲取未讀工單
  const pendingTickets = await prisma.ticket.findMany({
    where: {
      userId: session.user.id,
      deletedAt: null,
      status: { in: ['OPEN', 'PROCESSING'] },
    },
    orderBy: { createdAt: 'desc' },
    take: 3,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* 頂部導航 */}
      <nav className="border-b border-purple-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">用戶中心</h1>
              <p className="text-sm text-gray-500">歡迎回來，{session.user.name || session.user.email?.split('@')[0]}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                session.user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'
              }`}>
                {session.user.role === 'ADMIN' ? '管理員' : '會員'}
              </span>
              {session.user.role === 'ADMIN' && (
                <Link
                  href="/admin"
                  className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700"
                >
                  管理後台
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* 統計卡片 */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">算命記錄</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{calculationCount}</p>
              </div>
              <div className="rounded-full bg-purple-100 p-3">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">訂單數量</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{orderCount}</p>
              </div>
              <div className="rounded-full bg-green-100 p-3">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">待處理工單</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{ticketCount}</p>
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
                <p className="text-sm font-medium text-gray-500">會員等級</p>
                <p className="mt-2 text-lg font-bold text-purple-600">基礎會員</p>
              </div>
              <div className="rounded-full bg-yellow-100 p-3">
                <svg className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* 主要功能區域 */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* 左側：個人資料和快捷操作 */}
          <div className="space-y-6 lg:col-span-1">
            {/* 個人資料卡片 */}
            <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
              <h2 className="text-lg font-semibold text-gray-900">個人資料</h2>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">信箱</span>
                  <span className="font-medium text-gray-900">{session.user.email}</span>
                </div>
                {profile?.birthDate && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">出生日期</span>
                    <span className="font-medium text-gray-900">
                      {new Date(profile.birthDate).toLocaleDateString('zh-TW')}
                    </span>
                  </div>
                )}
                {profile?.zodiac && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">生肖</span>
                    <span className="font-medium text-gray-900">{profile.zodiac}</span>
                  </div>
                )}
                {profile?.constellation && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">星座</span>
                    <span className="font-medium text-gray-900">{profile.constellation}</span>
                  </div>
                )}
              </div>
              <Link
                href="/dashboard/profile"
                className="mt-4 block rounded-lg bg-purple-50 px-4 py-2 text-center text-sm font-medium text-purple-700 transition-colors hover:bg-purple-100"
              >
                編輯資料
              </Link>
            </div>

            {/* 快捷操作 */}
            <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
              <h2 className="text-lg font-semibold text-gray-900">快捷操作</h2>
              <div className="mt-4 space-y-2">
                <Link
                  href="/dashboard/calculations"
                  className="flex items-center justify-between rounded-lg p-3 text-gray-700 transition-colors hover:bg-purple-50"
                >
                  <span className="flex items-center gap-3">
                    <svg className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    </svg>
                    <span className="text-sm font-medium">算命記錄</span>
                  </span>
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </Link>

                <Link
                  href="/dashboard/orders"
                  className="flex items-center justify-between rounded-lg p-3 text-gray-700 transition-colors hover:bg-purple-50"
                >
                  <span className="flex items-center gap-3">
                    <svg className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                    </svg>
                    <span className="text-sm font-medium">訂單記錄</span>
                  </span>
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </Link>

                <Link
                  href="/dashboard/tickets"
                  className="flex items-center justify-between rounded-lg p-3 text-gray-700 transition-colors hover:bg-purple-50"
                >
                  <span className="flex items-center gap-3">
                    <svg className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3.75h9m-9 3.75h9m-9 3.75h9m1.5-12H21l-1.5-1.5M16.5 8.25L19.5 5.25m-3 8.25l3 3m0 0l-3 3m3-3H9m-7.5 3L1.5 17.25" />
                    </svg>
                    <span className="text-sm font-medium">我的工單</span>
                  </span>
                  {ticketCount > 0 && (
                    <span className="rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-600">
                      {ticketCount}
                    </span>
                  )}
                </Link>

                <Link
                  href="/dashboard/ticket/new"
                  className="flex items-center justify-between rounded-lg p-3 text-gray-700 transition-colors hover:bg-purple-50"
                >
                  <span className="flex items-center gap-3">
                    <svg className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    <span className="text-sm font-medium">提交工單</span>
                  </span>
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* 右側：最新訂單和工單 */}
          <div className="space-y-6 lg:col-span-2">
            {/* 最新訂單 */}
            <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">最新訂單</h2>
                <Link href="/dashboard/orders" className="text-sm font-medium text-purple-600 hover:text-purple-700">
                  查看全部
                </Link>
              </div>
              <div className="mt-4 space-y-3">
                {recentOrders.length === 0 ? (
                  <div className="py-8 text-center text-sm text-gray-500">
                    <p>暫無訂單記錄</p>
                    <Link
                      href="/bazi/calculator"
                      className="mt-2 inline-block font-medium text-purple-600 hover:text-purple-700"
                    >
                      開始算命 &rarr;
                    </Link>
                  </div>
                ) : (
                  recentOrders.map((order) => {
                    const statusConfig = {
                      PENDING: { bg: 'bg-gray-100', text: 'text-gray-700', label: '待付款' },
                      PAID: { bg: 'bg-green-100', text: 'text-green-700', label: '已付款' },
                      PROCESSING: { bg: 'bg-blue-100', text: 'text-blue-700', label: '處理中' },
                      COMPLETED: { bg: 'bg-purple-100', text: 'text-purple-700', label: '已完成' },
                      REFUNDED: { bg: 'bg-red-100', text: 'text-red-700', label: '已退款' },
                      CANCELLED: { bg: 'bg-gray-100', text: 'text-gray-500', label: '已取消' },
                      EXPIRED: { bg: 'bg-gray-100', text: 'text-gray-500', label: '已過期' },
                    };
                    const status = statusConfig[order.status as keyof typeof statusConfig] || statusConfig.PENDING;

                    return (
                      <div
                        key={order.id}
                        className="flex items-center justify-between rounded-lg border border-gray-100 p-4 transition-colors hover:bg-gray-50"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-gray-900">{order.orderNumber}</p>
                            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${status.bg} ${status.text}`}>
                              {status.label}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-gray-500">
                            {(order.productDetails as any)?.name || order.productType}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">
                            {formatPrice(Number(order.amount), order.currency)}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(order.createdAt).toLocaleDateString('zh-TW')}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* 待處理工單 */}
            <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">待處理工單</h2>
                <Link href="/dashboard/tickets" className="text-sm font-medium text-purple-600 hover:text-purple-700">
                  查看全部
                </Link>
              </div>
              <div className="mt-4 space-y-3">
                {pendingTickets.length === 0 ? (
                  <div className="py-8 text-center text-sm text-gray-500">
                    <p>沒有待處理的工單</p>
                    <Link
                      href="/dashboard/ticket/new"
                      className="mt-2 inline-block font-medium text-purple-600 hover:text-purple-700"
                    >
                      提交工單 &rarr;
                    </Link>
                  </div>
                ) : (
                  pendingTickets.map((ticket) => {
                    const statusConfig = {
                      OPEN: { bg: 'bg-orange-100', text: 'text-orange-700', label: '待處理' },
                      PROCESSING: { bg: 'bg-blue-100', text: 'text-blue-700', label: '處理中' },
                      RESOLVED: { bg: 'bg-green-100', text: 'text-green-700', label: '已解決' },
                      CLOSED: { bg: 'bg-gray-100', text: 'text-gray-500', label: '已關閉' },
                    };
                    const status = statusConfig[ticket.status as keyof typeof statusConfig] || statusConfig.OPEN;

                    return (
                      <div
                        key={ticket.id}
                        className="flex items-center justify-between rounded-lg border border-gray-100 p-4 transition-colors hover:bg-gray-50"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-gray-900">{ticket.title}</p>
                            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${status.bg} ${status.text}`}>
                              {status.label}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-1 text-sm text-gray-500">{ticket.content}</p>
                        </div>
                        <div className="ml-4 text-right">
                          <p className="text-xs text-gray-500">
                            {new Date(ticket.createdAt).toLocaleDateString('zh-TW')}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* 開始探索 */}
            <div className="rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white shadow-lg">
              <h2 className="text-lg font-semibold">開始您的命理探索</h2>
              <p className="mt-2 text-sm text-purple-100">
                選擇一個功能開始您的命理學習之旅
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Link
                  href="/bazi/calculator"
                  className="rounded-lg bg-white/10 p-3 text-center transition-colors hover:bg-white/20"
                >
                  <div className="text-xl">八字</div>
                  <div className="mt-1 text-xs font-medium">八字排盤</div>
                </Link>
                <Link
                  href="/daily"
                  className="rounded-lg bg-white/10 p-3 text-center transition-colors hover:bg-white/20"
                >
                  <div className="text-xl">星座</div>
                  <div className="mt-1 text-xs font-medium">星座運勢</div>
                </Link>
                <Link
                  href="/jiemeng/calculator"
                  className="rounded-lg bg-white/10 p-3 text-center transition-colors hover:bg-white/20"
                >
                  <div className="text-xl">解夢</div>
                  <div className="mt-1 text-xs font-medium">AI 解夢</div>
                </Link>
                <Link
                  href="/qiming/calculator"
                  className="rounded-lg bg-white/10 p-3 text-center transition-colors hover:bg-white/20"
                >
                  <div className="text-xl">起名</div>
                  <div className="mt-1 text-xs font-medium">寶寶起名</div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 確保使用 SSR
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

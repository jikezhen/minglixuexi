import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { NewTicketClient } from './NewTicketClient';

// ============================================
// 新建工單頁面
// 功能：用戶提交工單表單（退款、技術問題等）
// ============================================

export default async function NewTicketPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/auth/signin');
  }

  // 獲取用戶訂單（用於關聯工單）
  const orders = await prisma.order.findMany({
    where: {
      userId: session.user.id,
      deletedAt: null,
      status: {
        in: ['PAID', 'COMPLETED'],
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: 20,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* 頂部導航 */}
      <nav className="border-b border-purple-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard/tickets"
              className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-purple-50 hover:text-purple-600"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">提交工單</h1>
              <p className="text-sm text-gray-500">我們會盡快回應您的問題</p>
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* 提示信息 */}
        <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4">
          <div className="flex">
            <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
            </svg>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">提交工單前請注意</h3>
              <div className="mt-2 text-sm text-blue-700">
                <ul className="list-disc space-y-1 pl-5">
                  <li>請詳細描述您的問題，以便我們更快地幫您解決</li>
                  <li>退款申請會在 1-3 個工作天內處理</li>
                  <li>技術問題通常在 24 小時內回應</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 工單表單 */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 sm:p-8">
          <NewTicketClient orders={orders} userId={session.user.id} />
        </div>

        {/* 聯絡信息 */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>緊急問題請直接聯繫客服</p>
          <p className="mt-1">
            <a href="mailto:support@minglixuexi.com" className="font-medium text-purple-600 hover:text-purple-700">
              support@minglixuexi.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

// 確保使用 SSR
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

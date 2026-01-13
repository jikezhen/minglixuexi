import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { formatPrice } from '@/lib/payment';
import Link from 'next/link';
import { TicketsManagementClient } from './TicketsManagementClient';

// ============================================
// 管理員工單管理頁面
// 功能：查看所有工單、回覆、關閉、觸發退款
// ============================================

export default async function AdminTicketsPage({
  searchParams,
}: {
  searchParams: { page?: string; status?: string; category?: string };
}) {
  const session = await auth();

  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/auth/signin');
  }

  const page = parseInt(searchParams.page || '1');
  const limit = 20;
  const skip = (page - 1) * limit;

  // 構建查詢條件
  const where: any = {
    deletedAt: null,
  };

  if (searchParams.status && searchParams.status !== 'ALL') {
    where.status = searchParams.status;
  }

  if (searchParams.category && searchParams.category !== 'ALL') {
    where.category = searchParams.category;
  }

  // 獲取工單列表和總數
  const [tickets, totalCount] = await Promise.all([
    prisma.ticket.findMany({
      where,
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
            status: string,
          },
        },
      },
      orderBy: [
        { priority: 'desc' },
        { createdAt: 'desc' },
      ],
      skip,
      take: limit,
    }),
    prisma.ticket.count({ where }),
  ]);

  const totalPages = Math.ceil(totalCount / limit);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 頂部導航 */}
      <nav className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900">工單管理</h1>
              <p className="text-sm text-gray-500">共 {totalCount} 條工單</p>
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <TicketsManagementClient
          tickets={tickets}
          totalCount={totalCount}
          totalPages={totalPages}
          currentPage={page}
          currentStatus={searchParams.status || 'ALL'}
          currentCategory={searchParams.category || 'ALL'}
          adminId={session.user.id}
        />
      </div>
    </div>
  );
}

// 確保使用 SSR
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

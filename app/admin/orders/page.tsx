import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { formatPrice } from '@/lib/payment';
import Link from 'next/link';
import { OrdersManagementClient } from './OrdersManagementClient';

// ============================================
// 管理員訂單管理頁面
// 功能：查看所有訂單、搜索篩選、手動標記退款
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

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: { page?: string; status?: string; search?: string };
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

  if (searchParams.search) {
    where.OR = [
      { orderNumber: { contains: searchParams.search } },
      { user: { email: { contains: searchParams.search } } },
      { user: { name: { contains: searchParams.search } } },
    ];
  }

  // 獲取訂單列表和總數
  const [orders, totalCount] = await Promise.all([
    prisma.order.findMany({
      where,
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
      skip,
      take: limit,
    }),
    prisma.order.count({ where }),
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
              <h1 className="text-xl font-bold text-gray-900">訂單管理</h1>
              <p className="text-sm text-gray-500">共 {totalCount} 筆訂單</p>
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <OrdersManagementClient
          orders={orders}
          totalCount={totalCount}
          totalPages={totalPages}
          currentPage={page}
          currentStatus={searchParams.status || 'ALL'}
          currentSearch={searchParams.search || ''}
        />
      </div>
    </div>
  );
}

// 確保使用 SSR
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

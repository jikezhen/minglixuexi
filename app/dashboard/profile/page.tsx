import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { ProfileClient } from './ProfileClient';

// ============================================
// 個人資料頁面
// 功能：編輯用戶個人資料（出生日期、生肖等）
// ============================================

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/auth/signin');
  }

  // 獲取用戶完整資料
  const [user, profile] = await Promise.all([
    prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        email: true,
        name: true,
        image: true,
        langPreference: true,
        createdAt: true,
        lastLoginAt: true,
      },
    }),
    prisma.profile.findUnique({
      where: { userId: session.user.id },
    }),
  ]);

  if (!user) {
    redirect('/auth/signin');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* 頂部導航 */}
      <nav className="border-b border-purple-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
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
              <h1 className="text-2xl font-bold text-gray-900">個人資料</h1>
              <p className="text-sm text-gray-500">管理您的個人資訊</p>
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* 左側：帳號信息卡片 */}
          <div className="lg:col-span-1">
            <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
              {/* 頭像 */}
              <div className="flex flex-col items-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-3xl font-bold text-white">
                  {user.name?.[0] || user.email[0].toUpperCase()}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {user.name || '未設置名稱'}
                </h3>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>

              {/* 帳號信息 */}
              <div className="mt-6 space-y-3 border-t border-gray-100 pt-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">會員 ID</span>
                  <span className="font-medium text-gray-900">{user.id.slice(0, 8)}...</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">註冊時間</span>
                  <span className="font-medium text-gray-900">
                    {new Date(user.createdAt).toLocaleDateString('zh-TW')}
                  </span>
                </div>
                {user.lastLoginAt && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">最後登入</span>
                    <span className="font-medium text-gray-900">
                      {new Date(user.lastLoginAt).toLocaleDateString('zh-TW')}
                    </span>
                  </div>
                )}
              </div>

              {/* 快捷操作 */}
              <div className="mt-6 space-y-2 border-t border-gray-100 pt-6">
                <Link
                  href="/dashboard/calculations"
                  className="flex items-center justify-between rounded-lg p-2 text-sm text-gray-700 transition-colors hover:bg-purple-50"
                >
                  <span>算命記錄</span>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </Link>
                <Link
                  href="/dashboard/orders"
                  className="flex items-center justify-between rounded-lg p-2 text-sm text-gray-700 transition-colors hover:bg-purple-50"
                >
                  <span>訂單記錄</span>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* 右側：編輯表單 */}
          <div className="lg:col-span-2">
            <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 sm:p-8">
              <ProfileClient
                userId={user.id}
                email={user.email}
                name={user.name || ''}
                profile={profile}
                langPreference={user.langPreference}
              />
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

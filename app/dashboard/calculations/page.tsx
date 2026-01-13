import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

// ============================================
// 用戶算命記錄頁面
// 功能：顯示歷史算命記錄，支持查看詳情
// ============================================

const CALCULATION_TYPE_LABELS: Record<string, string> = {
  BAZI: '八字算命',
  JIEMENG: '解夢',
  QIMING: '起名',
  TAISUI: '太歲',
  YUNSHI: '運勢',
  ZHONGER: '種生基',
  FENGSHUI: '風水',
  XIANGSHU: '相術',
};

export default async function CalculationsPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/auth/signin');
  }

  // 獲取算命記錄（分頁）
  const calculations = await prisma.calculationRecord.findMany({
    where: {
      userId: session.user.id,
      deletedAt: null,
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
                <h1 className="text-2xl font-bold text-gray-900">算命記錄</h1>
                <p className="text-sm text-gray-500">共 {calculations.length} 條記錄</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {calculations.length === 0 ? (
          // 空狀態
          <div className="flex min-h-[500px] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-purple-100">
                <svg className="h-10 w-10 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">還沒有算命記錄</h3>
              <p className="mt-2 text-sm text-gray-500">
                開始您的第一次命理探索吧
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <Link
                  href="/bazi/calculator"
                  className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700"
                >
                  八字排盤
                </Link>
                <Link
                  href="/jiemeng/calculator"
                  className="rounded-lg border border-purple-600 px-4 py-2 text-sm font-medium text-purple-600 transition-colors hover:bg-purple-50"
                >
                  AI 解夢
                </Link>
              </div>
            </div>
          </div>
        ) : (
          // 記錄列表
          <div className="space-y-4">
            {calculations.map((calculation) => (
              <div
                key={calculation.id}
                className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {/* 標題和類型 */}
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-gray-900">
                        {calculation.title || CALCULATION_TYPE_LABELS[calculation.type] || calculation.type}
                      </h3>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        calculation.isPaid ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {calculation.isPaid ? '付費' : '免費'}
                      </span>
                      {calculation.tags && (
                        <span className="text-xs text-gray-500">· {calculation.tags}</span>
                      )}
                    </div>

                    {/* 輸入資料摘要 */}
                    <div className="mt-3 text-sm text-gray-600">
                      {calculation.type === 'BAZI' && (
                        <div>
                          <span className="font-medium">出生日期：</span>
                          {(calculation.inputData as any)?.birthDate && (
                            <span>{new Date((calculation.inputData as any).birthDate).toLocaleDateString('zh-TW')}</span>
                          )}
                          {(calculation.inputData as any)?.birthTime && (
                            <span> {(calculation.inputData as any).birthTime}</span>
                          )}
                        </div>
                      )}
                      {calculation.type === 'JIEMENG' && (
                        <div>
                          <span className="font-medium">夢境：</span>
                          <span className="line-clamp-1">{(calculation.inputData as any)?.dream}</span>
                        </div>
                      )}
                      {calculation.type === 'QIMING' && (
                        <div>
                          <span className="font-medium">姓氏：</span>
                          <span>{(calculation.inputData as any)?.surname}</span>
                          <span className="ml-3 font-medium">性別：</span>
                          <span>{(calculation.inputData as any)?.gender === 'male' ? '男' : '女'}</span>
                        </div>
                      )}
                    </div>

                    {/* AI 處理信息 */}
                    <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
                      <span>AI 模型：{calculation.aiModel || 'GPT-4'}</span>
                      {calculation.processingTime && (
                        <span>耗時：{(calculation.processingTime / 1000).toFixed(1)}秒</span>
                      )}
                      {calculation.aiTokens && (
                        <span>Token：{calculation.aiTokens}</span>
                      )}
                    </div>

                    {/* 創建時間 */}
                    <div className="mt-3 text-xs text-gray-400">
                      {new Date(calculation.createdAt).toLocaleString('zh-TW', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>

                  {/* 操作按鈕 */}
                  <div className="ml-4 flex flex-col gap-2">
                    {calculation.result ? (
                      <Link
                        href={`/dashboard/calculations/${calculation.id}`}
                        className="rounded-lg bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700 transition-colors hover:bg-purple-100"
                      >
                        查看詳情
                      </Link>
                    ) : (
                      <span className="text-sm text-gray-400">處理中...</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// 確保使用 SSR
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

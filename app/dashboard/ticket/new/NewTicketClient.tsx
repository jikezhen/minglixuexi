'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Order {
  id: string;
  orderNumber: string;
  productType: string;
  createdAt: Date;
}

interface NewTicketClientProps {
  orders: Order[];
  userId: string;
}

const TICKET_CATEGORIES = [
  { value: 'PAYMENT', label: '付款問題', description: '支付失敗、重複扣款等' },
  { value: 'CALCULATION', label: '算命問題', description: '結果不滿意、需要重新計算等' },
  { value: 'TECHNICAL', label: '技術問題', description: '系統錯誤、無法使用功能等' },
  { value: 'REFUND', label: '退款申請', description: '對服務不滿意申請退款' },
  { value: 'ACCOUNT', label: '帳號問題', description: '無法登入、修改資料等' },
  { value: 'OTHER', label: '其他問題', description: '其他未分類的問題' },
] as const;

const TICKET_PRIORITIES = [
  { value: 'LOW', label: '低', description: '不影響使用的問題' },
  { value: 'NORMAL', label: '中', description: '一般問題，按正常順序處理' },
  { value: 'HIGH', label: '高', description: '影響使用，需要優先處理' },
  { value: 'URGENT', label: '緊急', description: '完全無法使用，緊急處理' },
] as const;

export function NewTicketClient({ orders, userId }: NewTicketClientProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string>('');
  const [category, setCategory] = useState<string>('OTHER');
  const [priority, setPriority] = useState<string>('NORMAL');
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: selectedOrderId || undefined,
          category,
          priority,
          title,
          content,
        }),
      });

      const data = await response.json();

      if (data.success) {
        router.push('/dashboard/tickets');
      } else {
        alert(data.error || '提交失敗，請稍後再試');
      }
    } catch (error) {
      console.error('提交工單錯誤:', error);
      alert('提交失敗，請稍後再試');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 工單標題 */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          工單標題 <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="簡要描述您的問題"
          className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          disabled={isSubmitting}
        />
      </div>

      {/* 關聯訂單（可選） */}
      {orders.length > 0 && (
        <div>
          <label htmlFor="order" className="block text-sm font-medium text-gray-700">
            關聯訂單（可選）
          </label>
          <select
            id="order"
            value={selectedOrderId}
            onChange={(e) => setSelectedOrderId(e.target.value)}
            className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
            disabled={isSubmitting}
          >
            <option value="">選擇訂單（可選）</option>
            {orders.map((order) => (
              <option key={order.id} value={order.id}>
                {order.orderNumber} - {order.productType}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-gray-500">
            如果問題與特定訂單相關，請選擇該訂單
          </p>
        </div>
      )}

      {/* 工單類別 */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700">
          工單類別 <span className="text-red-500">*</span>
        </label>
        <select
          id="category"
          required
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          disabled={isSubmitting}
        >
          {TICKET_CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label} - {cat.description}
            </option>
          ))}
        </select>
      </div>

      {/* 優先級 */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          優先級 <span className="text-red-500">*</span>
        </label>
        <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {TICKET_PRIORITIES.map((prio) => {
            const isSelected = priority === prio.value;
            const colorClasses = {
              LOW: isSelected ? 'bg-gray-100 border-gray-500 text-gray-700' : 'border-gray-200 hover:bg-gray-50',
              NORMAL: isSelected ? 'bg-blue-100 border-blue-500 text-blue-700' : 'border-gray-200 hover:bg-blue-50',
              HIGH: isSelected ? 'bg-orange-100 border-orange-500 text-orange-700' : 'border-gray-200 hover:bg-orange-50',
              URGENT: isSelected ? 'bg-red-100 border-red-500 text-red-700' : 'border-gray-200 hover:bg-red-50',
            };

            return (
              <label
                key={prio.value}
                className={`cursor-pointer rounded-lg border-2 p-3 text-center transition-colors ${
                  colorClasses[prio.value as keyof typeof colorClasses]
                }`}
              >
                <input
                  type="radio"
                  name="priority"
                  value={prio.value}
                  checked={priority === prio.value}
                  onChange={(e) => setPriority(e.target.value)}
                  className="sr-only"
                  disabled={isSubmitting}
                />
                <div className="text-sm font-medium">{prio.label}</div>
                <div className="text-xs text-gray-500">{prio.description}</div>
              </label>
            );
          })}
        </div>
      </div>

      {/* 工單內容 */}
      <div>
        <label htmlFor="content" className="block text-sm font-medium text-gray-700">
          詳細描述 <span className="text-red-500">*</span>
        </label>
        <textarea
          id="content"
          required
          rows={6}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="請詳細描述您的問題，包括：&#10;1. 問題發生的時間&#10;2. 您的操作步驟&#10;3. 預期結果與實際結果&#10;4. 任何相關的截圖或錯誤訊息"
          className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          disabled={isSubmitting}
        />
        <p className="mt-1 text-xs text-gray-500">請盡可能詳細地描述，以便我們更快地幫您解決問題</p>
      </div>

      {/* 提交按鈕 */}
      <div className="flex justify-end gap-3 border-t border-gray-200 pt-6">
        <Link
          href="/dashboard/tickets"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          取消
        </Link>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isSubmitting ? '提交中...' : '提交工單'}
        </button>
      </div>
    </form>
  );
}

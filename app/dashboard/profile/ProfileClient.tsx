'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';

interface Profile {
  id?: string;
  birthDate?: Date | string | null;
  birthTime?: string | null;
  birthLocation?: string | null;
  gender?: string | null;
  zodiac?: string | null;
  constellation?: string | null;
  phone?: string | null;
  address?: string | null;
  notificationsEnabled?: boolean | null;
}

interface ProfileClientProps {
  userId: string;
  email: string;
  name: string;
  profile: Profile | null;
  langPreference: string;
}

const ZODIAC_SIGNS = [
  '鼠', '牛', '虎', '兔', '龍', '蛇', '馬', '羊', '猴', '雞', '狗', '豬',
];

const CONSTELLATIONS = [
  '白羊座', '金牛座', '雙子座', '巨蟹座', '獅子座', '處女座',
  '天秤座', '天蠍座', '射手座', '摩羯座', '水瓶座', '雙魚座',
];

export function ProfileClient({ userId, email, name, profile, langPreference }: ProfileClientProps) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);

  // 表單狀態
  const [formData, setFormData] = useState({
    name,
    email,
    birthDate: profile?.birthDate ? new Date(profile.birthDate).toISOString().split('T')[0] : '',
    birthTime: profile?.birthTime || '',
    birthLocation: profile?.birthLocation || '',
    gender: profile?.gender || '',
    zodiac: profile?.zodiac || '',
    constellation: profile?.constellation || '',
    phone: profile?.phone || '',
    address: profile?.address || '',
    notificationsEnabled: profile?.notificationsEnabled ?? true,
    langPreference,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const response = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert('個人資料更新成功！');
        router.refresh();
      } else {
        alert(data.error || '更新失敗，請稍後再試');
      }
    } catch (error) {
      console.error('更新個人資料錯誤:', error);
      alert('更新失敗，請稍後再試');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 基本資料 */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900">基本資料</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {/* 姓名 */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              姓名
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
              disabled={isSaving}
            />
          </div>

          {/* 信箱（只讀） */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              信箱
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              readOnly
              className="mt-1 block w-full rounded-lg border-gray-300 bg-gray-50 px-3 py-2 text-gray-500 shadow-sm sm:text-sm"
            />
          </div>
        </div>
      </div>

      {/* 出生資料（用於八字計算） */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900">出生資料</h3>
        <p className="mt-1 text-sm text-gray-500">這些資訊將用於更準確的八字計算</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {/* 出生日期 */}
          <div>
            <label htmlFor="birthDate" className="block text-sm font-medium text-gray-700">
              出生日期（農曆/國曆皆可）
            </label>
            <input
              type="date"
              id="birthDate"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
              disabled={isSaving}
            />
          </div>

          {/* 出生時間 */}
          <div>
            <label htmlFor="birthTime" className="block text-sm font-medium text-gray-700">
              出生時間（可選）
            </label>
            <input
              type="time"
              id="birthTime"
              name="birthTime"
              value={formData.birthTime}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
              disabled={isSaving}
            />
          </div>

          {/* 出生地點 */}
          <div className="sm:col-span-2">
            <label htmlFor="birthLocation" className="block text-sm font-medium text-gray-700">
              出生地點
            </label>
            <input
              type="text"
              id="birthLocation"
              name="birthLocation"
              value={formData.birthLocation}
              onChange={handleChange}
              placeholder="例如：台灣台北市"
              className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
              disabled={isSaving}
            />
          </div>
        </div>
      </div>

      {/* 命理資料 */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900">命理資料</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {/* 性別 */}
          <div>
            <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
              性別
            </label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
              disabled={isSaving}
            >
              <option value="">請選擇</option>
              <option value="male">男</option>
              <option value="female">女</option>
              <option value="other">其他</option>
            </select>
          </div>

          {/* 生肖 */}
          <div>
            <label htmlFor="zodiac" className="block text-sm font-medium text-gray-700">
              生肖
            </label>
            <select
              id="zodiac"
              name="zodiac"
              value={formData.zodiac}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
              disabled={isSaving}
            >
              <option value="">請選擇</option>
              {ZODIAC_SIGNS.map((sign) => (
                <option key={sign} value={sign}>
                  {sign}
                </option>
              ))}
            </select>
          </div>

          {/* 星座 */}
          <div className="sm:col-span-2">
            <label htmlFor="constellation" className="block text-sm font-medium text-gray-700">
              星座
            </label>
            <select
              id="constellation"
              name="constellation"
              value={formData.constellation}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
              disabled={isSaving}
            >
              <option value="">請選擇</option>
              {CONSTELLATIONS.map((constellation) => (
                <option key={constellation} value={constellation}>
                  {constellation}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 聯絡資訊 */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900">聯絡資訊</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {/* 電話 */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
              電話號碼
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+886 912345678"
              className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
              disabled={isSaving}
            />
          </div>

          {/* 地址 */}
          <div className="sm:col-span-2">
            <label htmlFor="address" className="block text-sm font-medium text-gray-700">
              聯絡地址
            </label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="請輸入您的聯絡地址"
              className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
              disabled={isSaving}
            />
          </div>
        </div>
      </div>

      {/* 偏好設定 */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900">偏好設定</h3>
        <div className="mt-4 space-y-4">
          {/* 語言偏好 */}
          <div>
            <label htmlFor="langPreference" className="block text-sm font-medium text-gray-700">
              語言偏好
            </label>
            <select
              id="langPreference"
              name="langPreference"
              value={formData.langPreference}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
              disabled={isSaving}
            >
              <option value="zh-TW">繁體中文</option>
              <option value="zh-CN">简体中文</option>
              <option value="en">English</option>
            </select>
          </div>

          {/* 通知設定 */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="notificationsEnabled"
              name="notificationsEnabled"
              checked={formData.notificationsEnabled}
              onChange={handleChange}
              className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              disabled={isSaving}
            />
            <label htmlFor="notificationsEnabled" className="ml-2 block text-sm text-gray-700">
              接收通知郵件（工單回覆、訂單更新等）
            </label>
          </div>
        </div>
      </div>

      {/* 提交按鈕 */}
      <div className="flex justify-end border-t border-gray-200 pt-6">
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-lg bg-purple-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isSaving ? '儲存中...' : '儲存變更'}
        </button>
      </div>
    </form>
  );
}

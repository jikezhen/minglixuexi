'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Language } from '@/types';

interface SignUpFormProps {
  lang: Language;
  callbackUrl: string;
  translations: any;
}

export function SignUpForm({ lang, callbackUrl, translations }: SignUpFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 驗證
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError(translations.errors.invalidEmail);
      return;
    }

    if (formData.password.length < 8) {
      setError(translations.errors.weakPassword);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(translations.errors.passwordMismatch);
      return;
    }

    setIsLoading(true);

    try {
      // 註冊 API 調用
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          name: formData.name || undefined,
          langPreference: lang,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || translations.errors.unknown);
      }

      // 註冊成功，自動登入
      const signInRes = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (signInRes?.error) {
        throw new Error(translations.errors.unknown);
      }

      router.push(callbackUrl);
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn('google', { callbackUrl });
    } catch (err) {
      setError(translations.errors.unknown);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFacebookSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn('facebook', { callbackUrl });
    } catch (err) {
      setError(translations.errors.unknown);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="px-8 pb-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 姓名輸入 */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-purple-200"
          >
            {translations.name}
          </label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="mt-1 block w-full rounded-lg border-0 bg-white/10 px-4 py-3 text-white placeholder-purple-300/50 ring-1 ring-inset ring-white/20 transition-all focus:ring-2 focus:ring-inset focus:ring-pink-500"
            placeholder={translations.name}
          />
        </div>

        {/* 信箱輸入 */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-purple-200"
          >
            {translations.email} <span className="text-red-400">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="mt-1 block w-full rounded-lg border-0 bg-white/10 px-4 py-3 text-white placeholder-purple-300/50 ring-1 ring-inset ring-white/20 transition-all focus:ring-2 focus:ring-inset focus:ring-pink-500"
            placeholder="your@email.com"
          />
        </div>

        {/* 密碼輸入 */}
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-purple-200"
          >
            {translations.password} <span className="text-red-400">*</span>
          </label>
          <input
            id="password"
            type="password"
            required
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="mt-1 block w-full rounded-lg border-0 bg-white/10 px-4 py-3 text-white placeholder-purple-300/50 ring-1 ring-inset ring-white/20 transition-all focus:ring-2 focus:ring-inset focus:ring-pink-500"
            placeholder="••••••••"
          />
        </div>

        {/* 確認密碼輸入 */}
        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-medium text-purple-200"
          >
            {translations.confirmPassword} <span className="text-red-400">*</span>
          </label>
          <input
            id="confirmPassword"
            type="password"
            required
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            className="mt-1 block w-full rounded-lg border-0 bg-white/10 px-4 py-3 text-white placeholder-purple-300/50 ring-1 ring-inset ring-white/20 transition-all focus:ring-2 focus:ring-inset focus:ring-pink-500"
            placeholder="••••••••"
          />
        </div>

        {/* 錯誤訊息 */}
        {error && (
          <div className="rounded-lg bg-red-500/20 px-4 py-3 text-sm text-red-200 ring-1 ring-red-500/30">
            {error}
          </div>
        )}

        {/* 註冊按鈕 */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:from-pink-600 hover:to-purple-600 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? '註冊中...' : translations.signUp}
        </button>

        {/* 服務條款 */}
        <p className="text-center text-xs text-purple-300">
          {translations.agreement}{' '}
          <a href="/terms" className="underline hover:text-white">
            {translations.terms}
          </a>{' '}
          {translations.and}{' '}
          <a href="/privacy" className="underline hover:text-white">
            {translations.privacy}
          </a>
        </p>
      </form>

      {/* 分隔線 */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/20" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-transparent px-4 text-purple-200">或</span>
        </div>
      </div>

      {/* 社交登錄按鈕 */}
      <div className="space-y-3">
        <button
          onClick={handleGoogleSignIn}
          disabled={isLoading}
          className="flex w-full items-center justify-center space-x-3 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white transition-all hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span>繼續使用 Google</span>
        </button>

        <button
          onClick={handleFacebookSignIn}
          disabled={isLoading}
          className="flex w-full items-center justify-center space-x-3 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white transition-all hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          <span>繼續使用 Facebook</span>
        </button>
      </div>
    </div>
  );
}

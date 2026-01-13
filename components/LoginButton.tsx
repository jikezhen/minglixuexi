'use client';

import Link from 'next/link';
import { useTranslations } from '@/hooks/useTranslations';
import { Language } from '@/types';

interface LoginButtonProps {
  lang?: Language;
  className?: string;
}

export function LoginButton({ lang, className = '' }: LoginButtonProps) {
  const t = useTranslations(lang);

  return (
    <Link
      href="/auth/signin"
      className={`inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:from-purple-700 hover:to-pink-700 hover:shadow-xl ${className}`}
    >
      <svg
        className="mr-2 h-5 w-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
        />
      </svg>
      {t.auth.login}
    </Link>
  );
}

'use client';

import { useRouter, usePathname } from 'next/navigation';
import { Language } from '@/types';
import { useState, useEffect } from 'react';

interface LanguageSwitcherProps {
  currentLang: Language;
}

const languages = [
  { code: 'zh-TW' as Language, label: '繁體', flag: '🇹🇼' },
  { code: 'zh-CN' as Language, label: '简体', flag: '🇨🇳' },
  { code: 'en' as Language, label: 'English', flag: '🇬🇧' },
];

export function LanguageSwitcher({ currentLang }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState(currentLang);

  useEffect(() => {
    setSelectedLang(currentLang);
  }, [currentLang]);

  const handleLanguageChange = (langCode: Language) => {
    setSelectedLang(langCode);

    // 保存到 localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferred-language', langCode);
      document.cookie = `preferred-language=${langCode}; path=/; max-age=31536000; SameSite=Lax`;
    }

    // 更新 URL
    const url = new URL(window.location.href);
    if (langCode === 'zh-TW') {
      url.searchParams.delete('lang');
    } else {
      url.searchParams.set('lang', langCode);
    }

    router.push(url.pathname + url.search);
    setIsOpen(false);
  };

  const currentLanguage = languages.find((lang) => lang.code === selectedLang) || languages[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
        aria-label="切换语言"
        aria-expanded={isOpen}
      >
        <span className="text-lg" aria-hidden="true">
          {currentLanguage.flag}
        </span>
        <span className="text-sm font-medium hidden sm:inline">
          {currentLanguage.label}
        </span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <>
          {/* 背景遮罩 */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* 下拉菜单 */}
          <div
            className="absolute right-0 mt-2 w-40 bg-white dark:bg-dark-800 rounded-lg shadow-medium border border-gray-200 dark:border-dark-700 py-2 z-20 animate-scale-in"
            role="menu"
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`w-full flex items-center space-x-3 px-4 py-2 text-sm transition-colors ${
                  selectedLang === lang.code
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-700'
                }`}
                role="menuitem"
              >
                <span className="text-lg" aria-hidden="true">
                  {lang.flag}
                </span>
                <span className="font-medium">{lang.label}</span>
                {selectedLang === lang.code && (
                  <svg
                    className="w-4 h-4 ml-auto text-primary-600 dark:text-primary-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

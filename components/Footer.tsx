import Link from 'next/link';
import { Language } from '@/types';

interface FooterProps {
  lang: Language;
}

const footerLinks = {
  tools: {
    label: {
      'zh-TW': '命理工具',
      'zh-CN': '命理工具',
      'en': 'Tools',
    },
    links: [
      {
        label: {
          'zh-TW': '八字排盤',
          'zh-CN': '八字排盘',
          'en': 'Bazi Calculator',
        },
        href: '/bazi/calculator',
      },
      {
        label: {
          'zh-TW': 'AI解夢',
          'zh-CN': 'AI解梦',
          'en': 'AI Dream',
        },
        href: '/dream',
      },
      {
        label: {
          'zh-TW': '寶寶起名',
          'zh-CN': '宝宝起名',
          'en': 'Baby Naming',
        },
        href: '/naming',
      },
      {
        label: {
          'zh-TW': '黃曆查詢',
          'zh-CN': '黄历查询',
          'en': 'Calendar',
        },
        href: '/calendar',
      },
    ],
  },
  categories: {
    label: {
      'zh-TW': '分類瀏覽',
      'zh-CN': '分类浏览',
      'en': 'Categories',
    },
    links: [
      {
        label: {
          'zh-TW': '八字命理',
          'zh-CN': '八字命理',
          'en': 'Bazi',
        },
        href: '/bazi',
      },
      {
        label: {
          'zh-TW': '風水布局',
          'zh-CN': '风水布局',
          'en': 'Feng Shui',
        },
        href: '/fengshui',
      },
      {
        label: {
          'zh-TW': '星座運勢',
          'zh-CN': '星座运势',
          'en': 'Horoscope',
        },
        href: '/horoscope',
      },
      {
        label: {
          'zh-TW': '生肖運勢',
          'zh-CN': '生肖运势',
          'en': 'Zodiac',
        },
        href: '/zodiac',
      },
    ],
  },
  company: {
    label: {
      'zh-TW': '關於我們',
      'zh-CN': '关于我们',
      'en': 'About',
    },
    links: [
      {
        label: {
          'zh-TW': '關於命理學習',
          'zh-CN': '关于命理学习',
          'en': 'About Us',
        },
        href: '/about',
      },
      {
        label: {
          'zh-TW': '聯絡我們',
          'zh-CN': '联系我们',
          'en': 'Contact',
        },
        href: '/contact',
      },
      {
        label: {
          'zh-TW': '隱私權政策',
          'zh-CN': '隐私权政策',
          'en': 'Privacy',
        },
        href: '/privacy',
      },
      {
        label: {
          'zh-TW': '服務條款',
          'zh-CN': '服务条款',
          'en': 'Terms',
        },
        href: '/terms',
      },
    ],
  },
};

const socialLinks = [
  { name: 'Facebook', href: 'https://facebook.com/minglixuexi', icon: 'facebook' },
  { name: 'Instagram', href: 'https://instagram.com/minglixuexi', icon: 'instagram' },
  { name: 'YouTube', href: 'https://youtube.com/@minglixuexi', icon: 'youtube' },
  { name: 'Line', href: 'https://line.me/ti/p/minglixuexi', icon: 'line' },
];

export function Footer({ lang }: FooterProps) {
  const getLabel = (item: { label: Record<Language, string> }) =>
    item.label[lang] || item.label['zh-TW'];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 text-gray-300">
      {/* 主要内容区 */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo 和简介 */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">命</span>
                </div>
                <span className="text-2xl font-bold text-white">命理學習</span>
              </div>
            </Link>
            <p className="text-gray-400 mb-6">
              {lang === 'zh-TW'
                ? '提供專業的八字算命、星座運勢、風水布局等命理服務，是台灣香港最受歡迎的命理學習平台。'
                : lang === 'zh-CN'
                ? '提供专业的八字算命、星座运势、风水布局等命理服务，是台湾香港最受欢迎的命理学习平台。'
                : 'Professional fortune telling, horoscope, and feng shui services. The most popular metaphysical learning platform in Taiwan and Hong Kong.'}
            </p>
            {/* 社交链接 */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-dark-800 hover:bg-primary-600 flex items-center justify-center transition-colors"
                  aria-label={social.name}
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {social.icon === 'facebook' && (
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    )}
                    {social.icon === 'instagram' && (
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    )}
                    {social.icon === 'youtube' && (
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    )}
                    {social.icon === 'line' && (
                      <path d="M12 .04C5.5.04.4 4.25.4 9.45c0 3.15 1.85 5.95 4.65 7.65l-.6 3.35 3.6-1.85c.7.1 1.4.2 2.1.2 6.5 0 11.6-4.2 11.6-9.35C23.6 4.25 18.5.04 12 .04z" />
                    )}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* 命理工具 */}
          <div>
            <h3 className="text-white font-semibold mb-4">{getLabel(footerLinks.tools)}</h3>
            <ul className="space-y-3">
              {footerLinks.tools.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {getLabel(link)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 分类浏览 */}
          <div>
            <h3 className="text-white font-semibold mb-4">{getLabel(footerLinks.categories)}</h3>
            <ul className="space-y-3">
              {footerLinks.categories.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {getLabel(link)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 关于我们 */}
          <div>
            <h3 className="text-white font-semibold mb-4">{getLabel(footerLinks.company)}</h3>
            <ul className="space-y-3">
              {footerLinks.company.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {getLabel(link)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 底部版权 */}
      <div className="border-t border-dark-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {currentYear}{' '}
              <Link href="/" className="text-primary-500 hover:text-primary-400">
                命理學習
              </Link>
              {lang === 'zh-TW'
                ? '。保留所有權利。'
                : lang === 'zh-CN'
                ? '。保留所有权利。'
                : '. All rights reserved.'}
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <Link href="/sitemap.xml" className="hover:text-primary-400 transition-colors">
                Sitemap
              </Link>
              <Link href="/rss" className="hover:text-primary-400 transition-colors">
                RSS
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

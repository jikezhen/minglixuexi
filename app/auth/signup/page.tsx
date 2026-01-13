import { SignUpForm } from '@/components/auth/SignUpForm';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata = {
  title: `註冊 - ${SITE_CONFIG.name['zh-TW']}`,
  description: SITE_CONFIG.description['zh-TW'],
};

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; callbackUrl?: string }>;
}) {
  const params = await searchParams;
  const lang = (params.lang as 'zh-TW' | 'zh-CN' | 'en') || 'zh-TW';
  const callbackUrl = params.callbackUrl || '/dashboard';

  const content = {
    'zh-TW': {
      title: '歡迎加入命理學習',
      subtitle: '開始您的命理探索之旅',
      email: '信箱',
      password: '密碼',
      confirmPassword: '確認密碼',
      name: '姓名（選填）',
      signUp: '註冊',
      hasAccount: '已有帳號？',
      signIn: '登入',
      agreement: '註冊即表示您同意我們的',
      terms: '服務條款',
      and: '和',
      privacy: '隱私政策',
      errors: {
        invalidEmail: '請輸入有效的信箱地址',
        weakPassword: '密碼至少需要8個字元',
        passwordMismatch: '兩次輸入的密碼不一致',
        emailExists: '此信箱已被註冊',
        unknown: '註冊失敗，請稍後再試',
      },
    },
    'zh-CN': {
      title: '欢迎加入命理学习',
      subtitle: '开始您的命理探索之旅',
      email: '邮箱',
      password: '密码',
      confirmPassword: '确认密码',
      name: '姓名（选填）',
      signUp: '注册',
      hasAccount: '已有账号？',
      signIn: '登录',
      agreement: '注册即表示您同意我们的',
      terms: '服务条款',
      and: '和',
      privacy: '隐私政策',
      errors: {
        invalidEmail: '请输入有效的邮箱地址',
        weakPassword: '密码至少需要8个字符',
        passwordMismatch: '两次输入的密码不一致',
        emailExists: '此邮箱已被注册',
        unknown: '注册失败，请稍后再试',
      },
    },
    en: {
      title: 'Welcome to Mingli Learning',
      subtitle: 'Start your fortune telling journey',
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      name: 'Name (optional)',
      signUp: 'Sign Up',
      hasAccount: 'Already have an account?',
      signIn: 'Sign In',
      agreement: 'By signing up, you agree to our',
      terms: 'Terms of Service',
      and: 'and',
      privacy: 'Privacy Policy',
      errors: {
        invalidEmail: 'Please enter a valid email address',
        weakPassword: 'Password must be at least 8 characters',
        passwordMismatch: 'Passwords do not match',
        emailExists: 'This email is already registered',
        unknown: 'Registration failed, please try again later',
      },
    },
  };

  const t = content[lang];

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900">
      {/* 背景動畫效果 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 h-[200%] w-[200%] animate-spin-slow rounded-full bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-indigo-500/20 blur-3xl" />
        <div className="absolute top-1/4 right-1/4 h-96 w-96 animate-pulse rounded-full bg-purple-400/10 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 h-96 w-96 animate-pulse rounded-full bg-pink-400/10 blur-3xl delay-1000" />
      </div>

      {/* 主卡片 */}
      <div className="relative z-10 w-full max-w-md px-6 py-12">
        <div className="overflow-hidden rounded-2xl bg-white/10 backdrop-blur-xl ring-1 ring-white/20 shadow-2xl">
          {/* Logo 和標題 */}
          <div className="px-8 pt-8 pb-6 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
              <svg
                className="h-8 w-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white">{t.title}</h1>
            <p className="mt-2 text-purple-200">{t.subtitle}</p>
          </div>

          {/* 註冊表單 */}
          <SignUpForm lang={lang} callbackUrl={callbackUrl} translations={t} />

          {/* 登入連結 */}
          <div className="px-8 pb-8 text-center">
            <p className="text-sm text-purple-200">
              {t.hasAccount}{' '}
              <a
                href={`/auth/signin?lang=${lang}${callbackUrl ? `&callbackUrl=${encodeURIComponent(callbackUrl)}` : ''}`}
                className="font-semibold text-pink-300 transition-colors hover:text-pink-200"
              >
                {t.signIn}
              </a>
            </p>
          </div>
        </div>

        {/* 語言切換 */}
        <div className="mt-6 flex justify-center space-x-4">
          <a
            href="?lang=zh-TW"
            className={`text-sm transition-colors ${lang === 'zh-TW' ? 'font-semibold text-white' : 'text-purple-300 hover:text-white'}`}
          >
            繁體
          </a>
          <span className="text-purple-400">|</span>
          <a
            href="?lang=zh-CN"
            className={`text-sm transition-colors ${lang === 'zh-CN' ? 'font-semibold text-white' : 'text-purple-300 hover:text-white'}`}
          >
            简体
          </a>
          <span className="text-purple-400">|</span>
          <a
            href="?lang=en"
            className={`text-sm transition-colors ${lang === 'en' ? 'font-semibold text-white' : 'text-purple-300 hover:text-white'}`}
          >
            EN
          </a>
        </div>
      </div>
    </div>
  );
}

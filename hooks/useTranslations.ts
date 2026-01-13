import { Language } from '@/types';

// 翻譯字典
const translations = {
  'zh-TW': {
    auth: {
      login: '登入',
      signup: '註冊',
      logout: '登出',
      email: '信箱',
      password: '密碼',
      confirmPassword: '確認密碼',
      name: '姓名',
      forgotPassword: '忘記密碼？',
      noAccount: '還沒有帳號？',
      hasAccount: '已有帳號？',
      orContinueWith: '或使用以下方式繼續',
      welcome: '歡迎加入命理學習',
      welcomeSubtitle: '開始您的命理探索之旅',
    },
    menu: {
      dashboard: '儀表板',
      profile: '個人資料',
      settings: '設定',
      logout: '登出',
    },
  },
  'zh-CN': {
    auth: {
      login: '登录',
      signup: '注册',
      logout: '登出',
      email: '邮箱',
      password: '密码',
      confirmPassword: '确认密码',
      name: '姓名',
      forgotPassword: '忘记密码？',
      noAccount: '还没有账号？',
      hasAccount: '已有账号？',
      orContinueWith: '或使用以下方式继续',
      welcome: '欢迎加入命理学习',
      welcomeSubtitle: '开始您的命理探索之旅',
    },
    menu: {
      dashboard: '仪表板',
      profile: '个人资料',
      settings: '设置',
      logout: '登出',
    },
  },
  en: {
    auth: {
      login: 'Login',
      signup: 'Sign Up',
      logout: 'Logout',
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      name: 'Name',
      forgotPassword: 'Forgot password?',
      noAccount: "Don't have an account?",
      hasAccount: 'Already have an account?',
      orContinueWith: 'Or continue with',
      welcome: 'Welcome to Mingli Learning',
      welcomeSubtitle: 'Start your fortune telling journey',
    },
    menu: {
      dashboard: 'Dashboard',
      profile: 'Profile',
      settings: 'Settings',
      logout: 'Logout',
    },
  },
};

export function useTranslations(lang: Language = 'zh-TW') {
  const t = translations[lang] || translations['zh-TW'];
  return t;
}

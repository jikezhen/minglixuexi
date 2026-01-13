你是NextAuth.js专家，使用NextAuth v5（最新app router版本）为"命理學習"（minglixuexi.com）实现完整认证系统。

要求：
1. 支持邮箱密码登录 + Google/Facebook社交登录（台湾香港常用）
2. 支持繁简体界面（错误提示等用繁体）
3. 登录后session包含user.id, role, lang
4. 保护路由：/dashboard/* 和付费内容需登录
5. 注册时默认lang=zh-TW

必须文件：
- app/api/auth/[...nextauth]/route.ts
- lib/auth.ts（配置NextAuth选项）
- components/LoginButton.tsx
- components/UserMenu.tsx（登录后显示用户名、仪表板、退出）
- middleware.ts 更新：保护/dashboard路径

请输出以上所有文件完整代码，确保可直接运行，支持Prisma Adapter（连接模块2的schema）。

注册页面 /auth/signup 和登录页面 /auth/signin 使用漂亮的Tailwind表单，标题"歡迎加入命理學習"（支持繁简英三版本）。
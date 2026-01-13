import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hash } from 'bcryptjs';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name, langPreference = 'zh-TW' } = body;

    // 驗證必填欄位
    if (!email || !password) {
      return NextResponse.json(
        { error: '請輸入信箱和密碼' },
        { status: 400 }
      );
    }

    // 檢查信箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: '請輸入有效的信箱地址' },
        { status: 400 }
      );
    }

    // 檢查密碼長度
    if (password.length < 8) {
      return NextResponse.json(
        { error: '密碼至少需要8個字元' },
        { status: 400 }
      );
    }

    // 檢查用戶是否已存在
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: '此信箱已被註冊' },
        { status: 400 }
      );
    }

    // 雜湊密碼
    const passwordHash = await hash(password, 12);

    // 創建用戶
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        name,
        langPreference,
        isActive: true,
      },
      select: {
        id: true,
        email: true,
        name: true,
        langPreference: true,
      },
    });

    return NextResponse.json(
      {
        message: '註冊成功',
        user,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('註冊錯誤:', error);
    return NextResponse.json(
      { error: '註冊失敗，請稍後再試' },
      { status: 500 }
    );
  }
}

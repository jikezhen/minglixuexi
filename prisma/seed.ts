import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 開始資料庫種子數據...')

  // ============================================
  // 1. 創建管理員帳號
  // ============================================
  const adminPasswordHash = await hash('admin123456', 10)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@minglixuexi.com' },
    update: {},
    create: {
      id: 'admin-user-id-001',
      email: 'admin@minglixuexi.com',
      name: '系統管理員',
      passwordHash: adminPasswordHash,
      role: 'ADMIN',
      langPreference: 'zh-TW',
      isActive: true,
    },
  })
  console.log('✅ 管理員帳號創建成功:', admin.email)

  // ============================================
  // 2. 創建測試用戶
  // ============================================
  const userPasswordHash = await hash('user123456', 10)

  const testUser = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      name: '測試用戶',
      passwordHash: userPasswordHash,
      role: 'USER',
      langPreference: 'zh-TW',
    },
  })
  console.log('✅ 測試用戶創建成功:', testUser.email)

  const testUser2 = await prisma.user.upsert({
    where: { email: 'chen@test.com' },
    update: {},
    create: {
      email: 'chen@test.com',
      name: '陳小明',
      passwordHash: userPasswordHash,
      role: 'USER',
      langPreference: 'zh-CN',
    },
  })
  console.log('✅ 測試用戶2創建成功:', testUser2.email)

  // ============================================
  // 3. 創建用戶個人資料
  // ============================================
  await prisma.profile.upsert({
    where: { userId: testUser.id },
    update: {},
    create: {
      userId: testUser.id,
      birthDate: new Date('1990-05-15'),
      birthTime: '14:30',
      birthLocation: '台北市',
      gender: '男',
      zodiac: '馬',
      constellation: '金牛座',
      phone: '0912345678',
      baziData: JSON.stringify({
        year: '庚午',
        month: '辛巳',
        day: '壬申',
        hour: '丁未'
      }),
      notificationsEnabled: true,
    },
  })
  console.log('✅ 測試用戶個人資料創建成功')

  await prisma.profile.upsert({
    where: { userId: testUser2.id },
    update: {},
    create: {
      userId: testUser2.id,
      birthDate: new Date('1988-03-20'),
      birthTime: '08:45',
      birthLocation: '高雄市',
      gender: '女',
      zodiac: '龍',
      constellation: '雙魚座',
      phone: '0923456789',
      baziData: JSON.stringify({
        year: '戊辰',
        month: '乙卯',
        day: '甲子',
        hour: '丙寅'
      }),
      notificationsEnabled: true,
    },
  })
  console.log('✅ 測試用戶2個人資料創建成功')

  // ============================================
  // 4. 創建測試訂單
  // ============================================
  const order1 = await prisma.order.create({
    data: {
      userId: testUser.id,
      orderNumber: 'ORD-20250112-00001',
      amount: 888.00,
      currency: 'TWD',
      status: 'PAID',
      productType: 'BAZI_FUTURE',
      productDetails: JSON.stringify({
        name: '八字未來運勢',
        description: '詳細解析未來十年的事業、財運、感情運勢',
        duration: '10年'
      }),
      paymentMethod: 'CREDIT_CARD',
      paymentId: 'PAY-20250112-00001',
      paidAt: new Date('2025-01-12T10:30:00Z'),
      aiProcessingStatus: 'COMPLETED',
      calculationId: 'calc-001',
    },
  })
  console.log('✅ 測試訂單1創建成功:', order1.orderNumber)

  const order2 = await prisma.order.create({
    data: {
      userId: testUser.id,
      orderNumber: 'ORD-20250112-00002',
      amount: 388.00,
      currency: 'TWD',
      status: 'PENDING',
      productType: 'JIEMENG',
      productDetails: JSON.stringify({
        name: '解夢服務',
        description: '專業解析夢境含義',
        dreams: ['夢見掉牙齒', '夢見被追趕']
      }),
    },
  })
  console.log('✅ 測試訂單2創建成功:', order2.orderNumber)

  const order3 = await prisma.order.create({
    data: {
      userId: testUser2.id,
      orderNumber: 'ORD-20250111-00001',
      amount: 1288.00,
      currency: 'TWD',
      status: 'COMPLETED',
      productType: 'DETAILED_YUNSHI',
      productDetails: JSON.stringify({
        name: '詳細流年運勢',
        description: '完整的一年運勢分析',
        year: 2025
      }),
      paymentMethod: 'LINE_PAY',
      paymentId: 'LP-20250111-00001',
      paidAt: new Date('2025-01-11T15:20:00Z'),
      aiProcessingStatus: 'COMPLETED',
      calculationId: 'calc-002',
    },
  })
  console.log('✅ 測試訂單3創建成功:', order3.orderNumber)

  // ============================================
  // 5. 創建算命記錄
  // ============================================
  await prisma.calculationRecord.create({
    data: {
      userId: testUser.id,
      type: 'BAZI',
      inputData: JSON.stringify({
        birthDate: '1990-05-15',
        birthTime: '14:30',
        gender: '男',
        birthLocation: '台北市'
      }),
      result: JSON.stringify({
        summary: '天生具備領導才能，適合從事管理職',
        career: '事業運勢良好，2025年有升職機會',
        wealth: '財運平穩，適合穩健投資',
        love: '感情運今年下半年轉旺',
        health: '注意肝膽保養'
      }),
      isPaid: true,
      orderId: order1.id,
      aiModel: 'gpt-4-turbo',
      aiTokens: 2500,
      processingTime: 3500,
      title: '我的八字解析',
      tags: '八字,運勢,2025',
    },
  })
  console.log('✅ 算命記錄1創建成功')

  await prisma.calculationRecord.create({
    data: {
      userId: testUser.id,
      type: 'JIEMENG',
      inputData: JSON.stringify({
        dream: '夢見掉牙齒',
        dreamDetails: '夢見前牙掉了一顆，但不痛',
        sleeperGender: '男',
        sleeperAge: 35
      }),
      result: JSON.stringify({
        interpretation: '夢見掉牙齒通常象徵焦慮或變化',
        meaning: '可能代表對年齡增長的焦慮，或生活即將有變化',
        advice: '保持平常心，正面迎接生活中的變化'
      }),
      isPaid: false,
      aiModel: 'gpt-3.5-turbo',
      aiTokens: 800,
      processingTime: 1200,
      title: '解夢：掉牙齒',
    },
  })
  console.log('✅ 算命記錄2創建成功')

  await prisma.calculationRecord.create({
    data: {
      userId: testUser2.id,
      type: 'YUNSHI',
      inputData: JSON.stringify({
        birthDate: '1988-03-20',
        birthTime: '08:45',
        gender: '女',
        focusYear: 2025
      }),
      result: JSON.stringify({
        overall: '2025年是充滿機遇的一年',
        career: '事業上有突破性發展的機會',
        wealth: '偏財運旺盛，可適當嘗試投資',
        love: '單身者有望遇到真命天子',
        health: '注意休息，避免過度勞累',
        luckyColor: '紫色、金色',
        luckyNumber: '3、8',
        luckyDirection: '東南'
      }),
      isPaid: true,
      orderId: order3.id,
      aiModel: 'gpt-4-turbo',
      aiTokens: 3200,
      processingTime: 4200,
      title: '2025年運勢總覽',
      tags: '運勢,2025,流年',
    },
  })
  console.log('✅ 算命記錄3創建成功')

  await prisma.calculationRecord.create({
    data: {
      userId: testUser2.id,
      type: 'QIMING',
      inputData: JSON.stringify({
        surname: '陳',
        gender: '女',
        birthDate: '2025-01-01',
        fatherName: '陳大明',
        motherName: '林美麗'
      }),
      result: JSON.stringify({
        suggestedNames: [
          '陳欣怡',
          '陳雅婷',
          '陳詩涵'
        ],
        analysis: '這些名字符合五行相生原則，寓意美好'
      }),
      isPaid: true,
      aiModel: 'gpt-4-turbo',
      aiTokens: 1500,
      processingTime: 2000,
      title: '女嬰起名',
    },
  })
  console.log('✅ 算命記錄4創建成功')

  // ============================================
  // 6. 創建工單
  // ============================================
  await prisma.ticket.create({
    data: {
      userId: testUser.id,
      orderId: order2.id,
      title: '付款失敗問題',
      content: '我在嘗試付款解夢服務時，信用卡付款一直顯示失敗，請協助處理。',
      category: 'PAYMENT',
      priority: 'HIGH',
      status: 'PROCESSING',
      adminReply: '您好，我們已收到您的問題。技術團隊正在排查中，預計今日內會回覆您。',
      adminId: admin.id,
      repliedAt: new Date('2025-01-12T11:00:00Z'),
    },
  })
  console.log('✅ 工單1創建成功')

  await prisma.ticket.create({
    data: {
      userId: testUser2.id,
      orderId: order3.id,
      title: '算命結果有疑問',
      content: '我收到的流年運勢報告中，事業運勢部分似乎有些矛盾，能請您再詳細說明一下嗎？',
      category: 'CALCULATION',
      priority: 'NORMAL',
      status: 'RESOLVED',
      adminReply: '您好，感謝您的反饋。我們已經重新審核您的報告，並補充了更詳細的說明，請您再查看一下更新後的內容。',
      adminId: admin.id,
      repliedAt: new Date('2025-01-11T18:30:00Z'),
      resolvedAt: new Date('2025-01-11T19:00:00Z'),
    },
  })
  console.log('✅ 工單2創建成功')

  await prisma.ticket.create({
    data: {
      userId: testUser.id,
      title: '建議增加生肖合婚功能',
      content: '覺得網站功能很不錯！建議可以增加生肖合婚的功能，這樣我就能和朋友一起測試了。',
      category: 'OTHER',
      priority: 'LOW',
      status: 'OPEN',
    },
  })
  console.log('✅ 工單3創建成功')

  // ============================================
  // 7. 創建系統設定
  // ============================================
  await prisma.systemConfig.createMany({
    data: [
      {
        key: 'ai_provider',
        value: JSON.stringify({ provider: 'openai', model: 'gpt-4-turbo' }),
        category: 'AI',
        description: '預設AI提供商設定',
      },
      {
        key: 'payment_methods',
        value: JSON.stringify({
          methods: ['CREDIT_CARD', 'LINE_PAY', 'JPAY'],
          default: 'CREDIT_CARD'
        }),
        category: 'PAYMENT',
        description: '可用的付款方式',
      },
      {
        key: 'pricing',
        value: JSON.stringify({
          BAZI_BASIC: 388,
          BAZI_FUTURE: 888,
          DETAILED_YUNSHI: 1288,
          JIEMENG: 288,
          QIMING: 588,
          TAISUI: 488,
        }),
        category: 'PRICING',
        description: '各服務定價（TWD）',
      },
    ],
    skipDuplicates: true,
  })
  console.log('✅ 系統設定創建成功')

  // ============================================
  // 8. 創建API使用記錄（示例）
  // ============================================
  await prisma.apiUsageLog.createMany({
    data: [
      {
        userId: testUser.id,
        endpoint: '/api/calculation/bazi',
        method: 'POST',
        statusCode: 200,
        aiProvider: 'OpenAI',
        aiModel: 'gpt-4-turbo',
        tokensUsed: 2500,
        cost: 0.15,
        ipAddress: '127.0.0.1',
      },
      {
        userId: testUser2.id,
        endpoint: '/api/calculation/yunshi',
        method: 'POST',
        statusCode: 200,
        aiProvider: 'OpenAI',
        aiModel: 'gpt-4-turbo',
        tokensUsed: 3200,
        cost: 0.19,
        ipAddress: '127.0.0.1',
      },
    ],
    skipDuplicates: true,
  })
  console.log('✅ API使用記錄創建成功')

  console.log('🎉 資料庫種子數據創建完成！')
  console.log('\n📋 測試帳號資訊：')
  console.log('管理員帳號：admin@minglixuexi.com / admin123456')
  console.log('測試用戶1：test@example.com / user123456')
  console.log('測試用戶2：chen@test.com / user123456')
}

main()
  .catch((e) => {
    console.error('❌ 種子數據創建失敗:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

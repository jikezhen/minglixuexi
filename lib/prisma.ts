import { PrismaClient } from '@prisma/client';
import { PrismaD1 } from '@prisma/adapter-d1';

// 类型定义：Cloudflare D1 数据库
declare global {
  // eslint-disable-next-line no-var
  var __db__: D1Database | undefined;
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// 检测是否在 Cloudflare Workers/Pages 环境中
function getPrismaClient(d1Database?: D1Database) {
  // 在 Cloudflare Workers/Pages 环境中，使用 D1 adapter
  // 优先使用传入的 d1Database，然后是全局的 __db__，最后是环境变量
  const db = d1Database || globalThis.__db__ || (process.env.DB as unknown as D1Database);
  
  if (db && typeof db === 'object' && 'prepare' in db) {
    const adapter = new PrismaD1(db as D1Database);
    return new PrismaClient({ adapter });
  }

  // 在本地开发环境或其他环境中，使用标准 SQLite
  // DATABASE_URL 应该指向本地 SQLite 文件，例如：file:./dev.db
  return new PrismaClient({
    datasources: {
      db: {
        url: process.env.DATABASE_URL || 'file:./dev.db',
      },
    },
  });
}

// 默认导出：用于全局使用（本地开发或非 Cloudflare 环境）
export const prisma = globalForPrisma.prisma ?? getPrismaClient();

// 导出函数：用于在 Cloudflare Pages API 路由中传入 D1 绑定
export function getPrisma(d1Database?: D1Database) {
  if (d1Database) {
    return getPrismaClient(d1Database);
  }
  return prisma;
}

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

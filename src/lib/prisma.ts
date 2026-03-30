import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | null | undefined;
  prismaPool: Pool | undefined;
};

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.warn("Failed to create PrismaClient — DATABASE_URL is not configured");
    return null;
  }

  try {
    const pool = globalForPrisma.prismaPool ?? new Pool({ connectionString });
    const adapter = new PrismaPg(pool);

    if (process.env.NODE_ENV !== "production") {
      globalForPrisma.prismaPool = pool;
    }

    return new PrismaClient({ adapter });
  } catch {
    console.warn("Failed to create PrismaClient — DB may not be configured");
    return null;
  }
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()!;

if (process.env.NODE_ENV !== "production" && prisma) {
  globalForPrisma.prisma = prisma;
}

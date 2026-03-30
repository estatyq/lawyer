import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  try {
    return new PrismaClient();
  } catch {
    console.warn("Failed to create PrismaClient — DB may not be configured");
    return null;
  }
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()!;

if (process.env.NODE_ENV !== "production" && prisma) {
  globalForPrisma.prisma = prisma;
}

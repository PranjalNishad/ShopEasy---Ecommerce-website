import { PrismaClient } from "@prisma/client";

/**
 * Prisma client singleton. In dev, Next's hot reload would otherwise spawn many
 * clients (and exhaust DB connections), so we cache one on `globalThis`.
 */
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;

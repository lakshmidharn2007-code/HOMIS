import { PrismaClient } from "@prisma/client";

declare global {
  var __hospitalPrisma__: PrismaClient | undefined;
}

export const prisma =
  global.__hospitalPrisma__ ??
  new PrismaClient({
    log: ["warn", "error"]
  });

if (process.env.NODE_ENV !== "production") {
  global.__hospitalPrisma__ = prisma;
}

export * from "@prisma/client";


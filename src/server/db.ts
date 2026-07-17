import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { env } from "@/env";

const adapter = new PrismaPg({
  connectionString: env.DATABASE_URL,
});

const createPrismaClient = () => 
  new PrismaClient({
    adapter,
    log:
      process.env.NODE_ENV === "development"
        ? [
          { level: "query", emit: "event" },
          { level: "warn", emit: "event" },
          { level: "error", emit: "event" },
        ]
        : [
          { level: "error", emit: "event" },
        ]
  });

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
}

export const db = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
import { PrismaClient } from "../../generated/prisma/client.js";

export const prismaClient = new PrismaClient({
  log: ["query"],
  accelerateUrl: process.env.DATABASE_URL!,
});

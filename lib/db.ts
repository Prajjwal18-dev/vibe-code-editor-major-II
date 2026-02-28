import { PrismaClient } from "@prisma/client"

const globalForPrsisma = globalThis as unknown as { prisma: PrismaClient }

export const db = globalForPrsisma.prisma || new PrismaClient()

if (process.env.NODE_ENV !=="production") globalForPrsisma.prisma = db 
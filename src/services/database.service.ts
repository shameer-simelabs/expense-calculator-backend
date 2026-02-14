import { PrismaClient } from '@prisma/client'

let prisma: PrismaClient

export const initializeDatabase = async (): Promise<void> => {
  try {
    if (!prisma) {
      prisma = new PrismaClient()
    }
    // eslint-disable-next-line no-console
    console.log('✅ Database client initialized successfully')
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('❌ Database initialization failed:', error)
    throw error
  }
}

export const getPrismaClient = (): PrismaClient => {
  if (!prisma) {
    prisma = new PrismaClient()
  }
  return prisma
}
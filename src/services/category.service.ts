import { getPrismaClient } from './database.service.js'
import { User } from '../types/auth.types.js'

export const getCategoryList = async (userId: string): Promise<User | null> => {
  const prisma = getPrismaClient()
  return await prisma.category.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' }
  })
}

export const createCategoryData = async (
  userId: string,
  title: string,
  description: string,
  createdAt: Date
): Promise<void> => {
  const prisma = getPrismaClient()
  return await prisma.category.create({
    data: {
        userId,
        title,
        description,
        createdAt
    }   
   })
}
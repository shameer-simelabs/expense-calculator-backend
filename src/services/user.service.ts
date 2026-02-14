import { getPrismaClient } from './database.service.js'
import { User } from '../types/auth.types.js'

export const getUserProfile = async (userId: string): Promise<User | null> => {
  const prisma = getPrismaClient()
  return await prisma.user.findUnique({
    where: { id: userId },
  })
}

export const updateUserProfile = async (
  userId: string,
  updates: Partial<Pick<User, 'name' | 'email'>>
): Promise<User | null> => {
  const prisma = getPrismaClient()
  return await prisma.user.update({
    where: { id: userId },
    data: updates,
  })
}
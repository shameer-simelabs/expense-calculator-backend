import { getPrismaClient } from './database.service.js'
import { RegisterData, User } from '../types/auth.types.js'

export const registerUser = async (data: RegisterData): Promise<User> => {
  const prisma = getPrismaClient()
  return await prisma.user.create({
    data,
  })
}

export const findUserByEmail = async (email: string): Promise<User | null> => {
  const prisma = getPrismaClient()
  return await prisma.user.findUnique({
    where: { email },
  })
}

export const findUserById = async (id: string): Promise<User | null> => {
  const prisma = getPrismaClient()
  return await prisma.user.findUnique({
    where: { id },
  })
}
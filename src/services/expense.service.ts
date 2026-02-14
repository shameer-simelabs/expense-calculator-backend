import { getPrismaClient } from './database.service.js'
import { expenseSummary } from '../types/auth.types.js'
import type { Expense } from '@prisma/client'

export const getExpenseList = async (userId: string): Promise<expenseSummary | null> => {
  const prisma = getPrismaClient()
  const [expenses, totalSum] = await Promise.all([
    prisma.expense.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        category: {
          select: {
            id: true,
            title: true
          }
        }
      }
    }),
    prisma.expense.aggregate({

      where: { userId },
      _sum: {
        amount: true
      }
    })
  ])
  return { expenses, totalSum : Number(totalSum._sum.amount) || 0 }
}

export const createExpenseData = async (
  userId: string,
  title: string,
  amount: number,
  expenseDate: Date,
  categoryId: number,
  createdAt: Date,
): Promise<Expense> => {
  const prisma = getPrismaClient()
  return await prisma.expense.create({
    data: {
      user: {
        connect: { id: userId } // Connect the expense to an existing user
      },
      title,
      amount,
      expenseDate,
      category: {
        connect: { id: categoryId } // Connect the expense to an existing category
      },
      createdAt
    }
  })
}

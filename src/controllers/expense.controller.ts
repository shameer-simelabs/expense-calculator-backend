import { Response, NextFunction } from 'express'
import { createError } from '../middleware/error.middleware.js'
import { getExpenseList, createExpenseData } from '../services/expense.service.js'
import { AuthenticatedRequest } from '../types/auth.types.js'


export const getExpense = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?.userId
    if (!userId) {
      throw createError('Unauthorized', 401)
    }

    const expense = await getExpenseList(userId)

    res.json({ data: expense })
  } catch (error) {
    next(error)
  }
}

export const createExpense = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
    ): Promise<void> => {
    try {
    const userId = req.user?.userId
    if (!userId) {
        throw createError('Unauthorized', 401)
    }
    // Here you would typically extract expense details from req.body
    // and call a service function to create the expense in the database.
    const expenseData = await createExpenseData(
        userId,
        req.body.title,
        req.body.amount,
        req.body.expenseDate,
        req.body.categoryId,
        new Date()
    );

    res.status(201).json({ message: 'Expense created successfully', expense: expenseData });
    } catch (error) {
      next(error)
    }
}
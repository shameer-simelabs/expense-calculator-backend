import { Response, NextFunction } from 'express'
import { createError } from '../middleware/error.middleware.js'
import { AuthenticatedRequest } from '../types/auth.types.js'
import { createCategoryData, getCategoryList } from 'src/services/category.service.js'


export const getCategory = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?.userId
    if (!userId) {
      throw createError('Unauthorized', 401)
    }

    const expense = await getCategoryList(userId)
    res.json({ expenses: expense })
  } catch (error) {
    next(error)
  }
}

export const createCategory = async (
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
    const categoryData = await createCategoryData(
        userId,
        req.body.title,
        req.body.description,
        new Date()
    );

    res.status(201).json({ message: 'Category created successfully', expense: categoryData });
    } catch (error) {
      next(error)
    }
}
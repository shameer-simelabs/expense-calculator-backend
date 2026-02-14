import { Response, NextFunction } from 'express'
import { z } from 'zod'
import { createError } from '../middleware/error.middleware.js'
import { getUserProfile, updateUserProfile } from '../services/user.service.js'
import { AuthenticatedRequest } from '../types/auth.types.js'

// Validation schemas
const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
})

export const getProfile = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?.userId
    if (!userId) {
      throw createError('Unauthorized', 401)
    }

    const user = await getUserProfile(userId)
    if (!user) {
      throw createError('User not found', 404)
    }

    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt,
      },
    })
  } catch (error) {
    next(error)
  }
}

export const updateProfile = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?.userId
    if (!userId) {
      throw createError('Unauthorized', 401)
    }

    const updates = updateProfileSchema.parse(req.body)

    const user = await updateUserProfile(userId, updates)
    if (!user) {
      throw createError('User not found', 404)
    }

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        updatedAt: user.updatedAt,
      },
    })
  } catch (error) {
    next(error)
  }
}
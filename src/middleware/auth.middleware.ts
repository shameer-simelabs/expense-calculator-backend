import {  Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { Config } from '../config.js'
import { createError } from './error.middleware.js'
import { AuthenticatedRequest } from '../types/auth.types.js'

export const authenticateToken = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization
    const token = authHeader && authHeader.split(' ')[1] // Bearer TOKEN

    if (!token) {
      throw createError('Access token required', 401)
    }

    const decoded = jwt.verify(token, Config.jwt.secret) as { userId: string }
    req.user = { userId: decoded.userId }

    next()
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      next(createError('Invalid token', 401))
    } else {
      next(error)
    }
  }
}
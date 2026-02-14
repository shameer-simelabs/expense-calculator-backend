import { Request, Response, NextFunction } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { z } from 'zod'
import { Config } from '../config.js'
import { createError } from '../middleware/error.middleware.js'
import { registerUser, findUserByEmail } from '../services/auth.service.js'

// Validation schemas
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
})

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { email, password, name } = registerSchema.parse(req.body)

    const existingUser = await findUserByEmail(email)
    if (existingUser) {
      throw createError('User already exists', 409)
    }

    const hashedPassword = await bcrypt.hash(password, 12)
    const user = await registerUser({ email, password: hashedPassword, name })

    const token = (jwt.sign as any)({ userId: user.id }, Config.jwt.secret, {
      expiresIn: Config.jwt.expiresIn,
    })

    res.status(201).json({
      message: 'User registered successfully',
      user: { id: user.id, email: user.email, name: user.name },
      token,
    })
  } catch (error) {
    next(error)
  }
}

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { email, password } = loginSchema.parse(req.body)

    const user = await findUserByEmail(email)
    if (!user) {
      throw createError('Invalid credentials', 401)
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      throw createError('Invalid credentials', 401)
    }

    const token = (jwt.sign as any)({ userId: user.id }, Config.jwt.secret, {
      expiresIn: Config.jwt.expiresIn,
    })

    res.json({
      message: 'Login successful',
      user: { id: user.id, email: user.email, name: user.name },
      token,
    })
  } catch (error) {
    next(error)
  }
}
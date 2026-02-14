import { Router } from 'express'
import { getProfile, updateProfile } from '../controllers/user.controller.js'
import { authenticateToken } from '../middleware/auth.middleware.js'

const router = Router()

// All user routes require authentication
router.use(authenticateToken)

// GET /api/users/profile
router.get('/profile', getProfile)

// PUT /api/users/profile
router.put('/profile', updateProfile)

export default router
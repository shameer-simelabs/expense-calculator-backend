import { Router } from 'express'
import { authenticateToken } from '../middleware/auth.middleware.js'
import { createCategory, getCategory } from 'src/controllers/category-controller.js'

const router = Router()

// All user routes require authentication
router.use(authenticateToken)

// GET /api/users/profile
router.get('/getCategory', getCategory)

router.post('/createCategory', createCategory)

export default router
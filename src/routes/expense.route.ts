import { Router } from 'express'
import { getExpense, createExpense } from '../controllers/expense.controller.js'
import { authenticateToken } from '../middleware/auth.middleware.js'

const router = Router()

// All user routes require authentication
router.use(authenticateToken)

// GET /api/users/profile
router.get('/getExpense', getExpense)

router.post('/createExpense', createExpense)

export default router
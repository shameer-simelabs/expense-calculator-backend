import { Router } from 'express'
import authRoutes from './auth.routes.js'
import userRoutes from './user.routes.js'
import expenseRoutes from './expense.route.js'
import categoryRoutes from './category.router.js'

const router = Router()

// Mount route modules
router.use('/auth', authRoutes)
router.use('/users', userRoutes)
router.use('/expenses', expenseRoutes)
router.use('/category', categoryRoutes);

// API info endpoint
router.get('/', (req, res) => {
  res.json({
    message: 'API v1.0',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      users: '/api/users',
      expesnes: '/api/expenses',
      category: '/api/category',
      health: '/health',
    },
  })
})

export default router
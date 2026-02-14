#!/usr/bin/env node

/**
 * Main application entry point.
 * Sets up Express server with middleware, routes, and database connection.
 */

import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import swaggerUi from 'swagger-ui-express'
import { resolve } from 'path'
import { fileURLToPath } from 'url'
import { Config } from './config.js'
import { errorHandler } from './middleware/error.middleware.js'
import routes from './routes/index.js'
import { initializeDatabase } from './services/database.service.js'
import { swaggerConfig } from './swagger.js'

const nodePath = resolve(process.argv[1])
const modulePath = resolve(fileURLToPath(import.meta.url))
const isCLI = nodePath === modulePath

export default async function main(port: number = Config.port) {
  // Initialize Express app
  const app = express()

  // Security middleware
  app.use(helmet())

  // CORS configuration
  app.use(cors(Config.cors))

  // Logging middleware
  app.use(morgan('combined'))

  // Body parsing middleware
  app.use(express.json({ limit: '10mb' }))
  app.use(express.urlencoded({ extended: true }))

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() })
  })

  // Swagger/OpenAPI documentation
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerConfig))

  // API routes
  app.use('/api', routes)

  // 404 handler
  app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' })
  })

  // Error handling middleware (must be last)
  app.use(errorHandler)

  // Initialize database connection
  await initializeDatabase()

  if (isCLI) {
    app.listen(port, () => {
      // eslint-disable-next-line no-console
      console.log(`🚀 Server running on port: ${port}`)
      // eslint-disable-next-line no-console
      console.log(`📊 Health check: http://localhost:${port}/health`)
      // eslint-disable-next-line no-console
      console.log(`📚 API Documentation: http://localhost:${port}/api-docs`)
    })
  }

  return app
}

if (isCLI) {
  main().catch((error) => {
    // eslint-disable-next-line no-console
    console.error('❌ Failed to start server:', error)
    process.exit(1)
  })
}

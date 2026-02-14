/**
 * Main application tests.
 */

import { spawn } from 'child_process'
import SuperTest from 'supertest'
import Path, { dirname } from 'path'
import { fileURLToPath } from 'url'
import main from './main.js'

describe('API Tests', function () {
  it('should GET /health with 200 OK', async function () {
    const app = await main(0)
    const response = await SuperTest(app).get('/health')

    expect(response.status).toEqual(200)
    expect(response.body).toHaveProperty('status', 'OK')
    expect(response.body).toHaveProperty('timestamp')
  })

  it('should GET /api with API info', async function () {
    const app = await main(0)
    const response = await SuperTest(app).get('/api')

    expect(response.status).toEqual(200)
    expect(response.body).toHaveProperty('message', 'API v1.0')
    expect(response.body).toHaveProperty('endpoints')
  })

  it('should return 404 for unknown routes', async function () {
    const app = await main(0)
    const response = await SuperTest(app).get('/unknown-route')

    expect(response.status).toEqual(404)
    expect(response.body).toHaveProperty('error', 'Route not found')
  })

  it('should init without errors', async function () {
    process.env.PORT = '0'

    const dir = dirname(fileURLToPath(import.meta.url))
    const index = Path.resolve(dir, 'main.ts')
    const tsNodeExe = process.platform === 'win32' ? './node_modules/.bin/ts-node.cmd' : './node_modules/.bin/ts-node'
    const proc = await spawn(tsNodeExe, [index])

    expect(proc.pid).toBeDefined()

    process.kill(proc.pid || 0, 'SIGTERM')
  })
})

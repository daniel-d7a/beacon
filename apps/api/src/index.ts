import { OpenAPIHono } from '@hono/zod-openapi'
import { apiReference } from '@scalar/hono-api-reference'
import { auth } from './config/auth'
import { env } from './config/env'
import { corsMiddleware } from './middleware/cors'
import { tenantMiddleware } from './middleware/tenant'
import tenantRoutes from './modules/tenant/tenant.routes'
import userRoutes from './modules/users/user.routes'
import { Context } from './types/context'

const app = new OpenAPIHono<Context>()

// Middleware
app.use("/api/auth/*", corsMiddleware)
app.use('*', tenantMiddleware)

// Better Auth routes
app.on(['POST', 'GET'], '/api/v1/auth/*', (c) => auth.handler(c.req.raw))

// Main Domain / Landing Page
app.get('/', (c) => {
  const tenantId = c.get('tenantId')
  if (tenantId) {
    return c.json({
      message: `Welcome to Store ID: ${tenantId}`,
      type: 'tenant'
    })
  }
  return c.json({
    message: 'Welcome to Eyad Mega Store Platform',
    type: 'platform'
  })
})

// API Versioning
const v1 = new OpenAPIHono<Context>()

v1.route('/tenants', tenantRoutes)
v1.route('/users', userRoutes)

app.route('/api/v1', v1)

// OpenAPI Documentation
app.doc('/doc', {
  openapi: '3.0.0',
  info: {
    version: '1.0.0',
    title: 'Eyad Mega Store API',
  },
})

app.get('/ui', apiReference({ spec: { url: '/doc' } }))

export default {
  port: parseInt(env.PORT),
  fetch: app.fetch,
}

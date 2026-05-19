import { Hono } from 'hono'
import { tenantMiddleware, TenantContext } from './middleware/tenant'
import tenantRoutes from './modules/tenant/tenant.routes'
import userRoutes from './modules/users/user.routes'

const app = new Hono<TenantContext>()

app.use('*', tenantMiddleware)

app.get('/', (c) => {
  const tenantId = c.get('tenantId')
  if (tenantId) {
    return c.text(`Welcome to Store ID: ${tenantId}`)
  }
  return c.text('Welcome to Eyad Mega Store Platform')
})

app.route('/tenants', tenantRoutes)
app.route('/users', userRoutes)

const port = process.env.PORT ? parseInt(process.env.PORT) : 3000

export default {
  port,
  fetch: app.fetch,
}

import { createMiddleware } from 'hono/factory'
import { tenantService } from '../modules/tenant/tenant.service'

export const tenantMiddleware = createMiddleware(async (c, next) => {
  const host = c.req.header('host') || ''
  const subdomain = host.split('.')[0]

  // TODO: handle the case of the main domain
  if (subdomain && subdomain !== 'localhost' && subdomain !== 'www') {
    const tenant = await tenantService.getTenantBySubdomain(subdomain)
    if (tenant) {
      c.set('tenantId', tenant.id)
    }
  }

  await next()
})

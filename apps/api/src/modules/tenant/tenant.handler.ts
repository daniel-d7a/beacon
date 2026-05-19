import { RouteHandler } from '@hono/zod-openapi'
import { tenantService } from './tenant.service'
import { createTenantRoute, listTenantsRoute } from './tenant.routes'

const create: RouteHandler<typeof createTenantRoute> = async (c) => {
  const validated = c.req.valid('json')

  try {
    const tenant = await tenantService.createTenant(validated)
    return c.json({ success: true, message: 'Tenant created successfully', data: tenant }, 201)
  } catch (e) {
    console.error(e)
    return c.json({ success: false, message: 'Failed to create tenant' }, 500)
  }
}

const list: RouteHandler<typeof listTenantsRoute> = async (c) => {
  try {
    const tenants = await tenantService.getAllTenants()
    return c.json({ success: true, message: 'Success', data: tenants }, 200)
  } catch (e) {
    console.error(e)
    return c.json({ success: false, message: 'Failed to list tenants' }, 500)
  }
}

export const tenantHandlers = { create, list }

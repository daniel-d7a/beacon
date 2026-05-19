import { Context } from 'hono'
import { tenantQueries } from './tenant.query'
import { createTenantSchema } from './tenant.schema'

export const tenantHandlers = {
  create: async (c: Context) => {
    const body = await c.req.json()
    const validated = createTenantSchema.safeParse(body)
    
    if (!validated.success) {
      return c.json({ error: validated.error.flatten() }, 400)
    }

    try {
      const tenant = await tenantQueries.create(validated.data)
      return c.json(tenant, 201)
    } catch (e) {
      return c.json({ error: 'Failed to create tenant' }, 500)
    }
  },
  list: async (c: Context) => {
    const tenants = await tenantQueries.getAll()
    return c.json(tenants)
  }
}

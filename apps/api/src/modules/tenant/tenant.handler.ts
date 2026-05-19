import { Context } from 'hono'
import { tenantQueries } from './tenant.query'
import { successResponse, errorResponse } from '../../shared/responses'
import { NewTenant } from './tenant.schema'

export const tenantHandlers = {
  create: async (c: Context) => {
    const validated = c.req.valid('json') as NewTenant

    try {
      const tenant = await tenantQueries.create(validated)
      return successResponse(c, tenant, 'Tenant created successfully', 201)
    } catch (e) {
      console.error(e)
      return errorResponse(c, 'Failed to create tenant', 500)
    }
  },
  list: async (c: Context) => {
    try {
      const tenants = await tenantQueries.getAll()
      return successResponse(c, tenants)
    } catch (e) {
      console.error(e)
      return errorResponse(c, 'Failed to list tenants', 500)
    }
  }
}

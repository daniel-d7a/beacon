import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { tenantHandlers } from './tenant.handler'
import { insertTenantSchema } from './tenant.schema'

const tenantRoutes = new Hono()

tenantRoutes.post('/', zValidator('json', insertTenantSchema), tenantHandlers.create)
tenantRoutes.get('/', tenantHandlers.list)

export default tenantRoutes

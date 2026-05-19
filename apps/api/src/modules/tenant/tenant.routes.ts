import { Hono } from 'hono'
import { tenantHandlers } from './tenant.handler'

const tenantRoutes = new Hono()

tenantRoutes.post('/', tenantHandlers.create)
tenantRoutes.get('/', tenantHandlers.list)

export default tenantRoutes

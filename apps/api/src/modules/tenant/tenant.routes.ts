import { createRoute, OpenAPIHono } from '@hono/zod-openapi'
import { tenantHandlers } from './tenant.handler'
import { insertTenantSchema, selectTenantSchema } from './tenant.schema'
import { SuccessSchema, ErrorSchema } from '../../shared/responses'
import { z } from '@hono/zod-openapi'

const tenantRoutes = new OpenAPIHono()

export const createTenantRoute = createRoute({
  method: 'post',
  path: '/',
  request: {
    body: {
      content: {
        'application/json': {
          schema: insertTenantSchema,
        },
      },
    },
  },
  responses: {
    201: {
      content: {
        'application/json': {
          schema: SuccessSchema(selectTenantSchema),
        },
      },
      description: 'Tenant created successfully',
    },
    500: {
      content: {
        'application/json': {
          schema: ErrorSchema,
        },
      },
      description: 'Internal server error',
    },
  },
})

export const listTenantsRoute = createRoute({
  method: 'get',
  path: '/',
  responses: {
    200: {
      content: {
        'application/json': {
          schema: SuccessSchema(z.array(selectTenantSchema)),
        },
      },
      description: 'List of tenants',
    },
    500: {
      content: {
        'application/json': {
          schema: ErrorSchema,
        },
      },
      description: 'Internal server error',
    },
  },
})

tenantRoutes.openapi(createTenantRoute, tenantHandlers.create)
tenantRoutes.openapi(listTenantsRoute, tenantHandlers.list)

export default tenantRoutes

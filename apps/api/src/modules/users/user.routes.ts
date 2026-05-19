import { createRoute, OpenAPIHono } from '@hono/zod-openapi'
import { userHandlers } from './user.handler'
import { insertUserSchema, selectUserSchema } from './user.schema'
import { SuccessSchema, ErrorSchema } from '../../shared/responses'
import { z } from '@hono/zod-openapi'

const userRoutes = new OpenAPIHono()

export const createUserRoute = createRoute({
  method: 'post',
  path: '/',
  request: {
    body: {
      content: {
        'application/json': {
          schema: insertUserSchema,
        },
      },
    },
  },
  responses: {
    201: {
      content: {
        'application/json': {
          schema: SuccessSchema(selectUserSchema),
        },
      },
      description: 'User created successfully',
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

export const listUsersRoute = createRoute({
  method: 'get',
  path: '/',
  responses: {
    200: {
      content: {
        'application/json': {
          schema: SuccessSchema(z.array(z.any())),
        },
      },
      description: 'List of users',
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

userRoutes.openapi(createUserRoute, userHandlers.create)
userRoutes.openapi(listUsersRoute, userHandlers.list)

export default userRoutes

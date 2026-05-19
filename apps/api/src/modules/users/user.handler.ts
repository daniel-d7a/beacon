import { Context } from 'hono'
import { userQueries } from './user.query'
import { successResponse, errorResponse } from '../../shared/responses'
import { NewUser } from './user.schema'

export const userHandlers = {
  create: async (c: Context) => {
    const validated = c.req.valid('json') as NewUser

    try {
      const user = await userQueries.create(validated)
      return successResponse(c, user, 'User created successfully', 201)
    } catch (e) {
      console.error(e)
      return errorResponse(c, 'Failed to create user', 500)
    }
  },
  list: async (c: Context) => {
    try {
      const users = await userQueries.listWithTenants()
      return successResponse(c, users)
    } catch (e) {
      console.error(e)
      return errorResponse(c, 'Failed to list users', 500)
    }
  }
}

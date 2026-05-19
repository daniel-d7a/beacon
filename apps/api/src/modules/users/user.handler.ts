import { RouteHandler } from '@hono/zod-openapi'
import { userService } from './user.service'
import { createUserRoute, listUsersRoute } from './user.routes'

const create: RouteHandler<typeof createUserRoute> = async (c) => {
  const validated = c.req.valid('json')

  try {
    const user = await userService.createUser(validated)
    return c.json({ success: true, message: 'User created successfully', data: user }, 201)
  } catch (e) {
    console.error(e)
    return c.json({ success: false, message: 'Failed to create user' }, 500)
  }
}

const list: RouteHandler<typeof listUsersRoute> = async (c) => {
  try {
    const users = await userService.listUsers()
    return c.json({ success: true, message: 'Success', data: users }, 200)
  } catch (e) {
    console.error(e)
    return c.json({ success: false, message: 'Failed to list users' }, 500)
  }
}

export const userHandlers = { create, list }

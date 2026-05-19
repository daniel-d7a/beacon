import { Context } from 'hono'
import { userQueries } from './user.query'
import { createUserSchema } from './user.schema'

export const userHandlers = {
  create: async (c: Context) => {
    const body = await c.req.json()
    const validated = createUserSchema.safeParse(body)
    
    if (!validated.success) {
      return c.json({ error: validated.error.flatten() }, 400)
    }

    try {
      const user = await userQueries.create(validated.data)
      return c.json(user, 201)
    } catch (e) {
      console.error(e)
      return c.json({ error: 'Failed to create user' }, 500)
    }
  },
  list: async (c: Context) => {
    const users = await userQueries.listWithTenants()
    return c.json(users)
  }
}

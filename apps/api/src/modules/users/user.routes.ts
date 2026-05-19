import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { userHandlers } from './user.handler'
import { insertUserSchema } from './user.schema'

const userRoutes = new Hono()

userRoutes.post('/', zValidator('json', insertUserSchema), userHandlers.create)
userRoutes.get('/', userHandlers.list)

export default userRoutes

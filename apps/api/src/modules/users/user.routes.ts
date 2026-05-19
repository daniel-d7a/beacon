import { Hono } from 'hono'
import { userHandlers } from './user.handler'

const userRoutes = new Hono()

userRoutes.post('/', userHandlers.create)
userRoutes.get('/', userHandlers.list)

export default userRoutes

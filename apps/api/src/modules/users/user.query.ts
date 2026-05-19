import { db } from '../../config/db'
import { users, tenants } from '@eyad-mega-store/db/schema'
import { NewUser } from './user.schema'
import { eq } from 'drizzle-orm'
import { nanoid } from 'nanoid'

export const userQueries = {
  create: async (data: NewUser) => {
    const id = data.id || nanoid()
    const [result] = await db.insert(users).values({
      ...data,
      id,
      emailVerified: data.emailVerified ?? false,
      createdAt: data.createdAt || new Date(),
      updatedAt: data.updatedAt || new Date(),
    }).returning()
    return result
  },
  listWithTenants: async () => {
    return db.select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      tenant: {
        id: tenants.id,
        name: tenants.name,
      }
    })
    .from(users)
    .leftJoin(tenants, eq(users.tenantId, tenants.id))
  }
}

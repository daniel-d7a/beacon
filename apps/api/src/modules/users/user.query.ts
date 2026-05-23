import { users, tenants } from '@eyad-mega-store/db/schema'
import { NewUser, User } from '@eyad-mega-store/schemas'
import { eq } from 'drizzle-orm'
import { UserRepository } from './user.repository'
import { db as defaultDb } from '@eyad-mega-store/db'

export class DrizzleUserRepository implements UserRepository {
  constructor(private db: any = defaultDb) {}

  async create(data: NewUser): Promise<User> {
    const [result] = await this.db.insert(users).values(data).returning()
    return result
  }

  async listWithTenants(): Promise<any[]> {
    return this.db.select({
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

export const userRepository = new DrizzleUserRepository()

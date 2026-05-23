import { user, tenants } from '@eyad-mega-store/db/schema'
import { NewUser, User } from '@eyad-mega-store/schemas'
import { eq } from 'drizzle-orm'
import { UserRepository } from './user.repository'
import { db as defaultDb } from '@eyad-mega-store/db'

export class DrizzleUserRepository implements UserRepository {
  constructor(private db: any = defaultDb) { }

  async create(data: NewUser): Promise<User> {
    const [result] = await this.db.insert(user).values(data).returning()
    return result
  }

  async listWithTenants(): Promise<any[]> {
    return this.db.select({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      tenant: {
        id: tenants.id,
        companyName: tenants.companyName,
      }
    })
      .from(user)
      .leftJoin(tenants, eq(user.tenantId, tenants.id))
  }
}

export const userRepository = new DrizzleUserRepository()

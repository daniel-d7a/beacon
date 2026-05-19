import { db } from '../../config/db'
import { tenants } from '@eyad-mega-store/db/schema'
import { NewTenant } from './tenant.schema'
import { eq } from 'drizzle-orm'

export const tenantQueries = {
  create: async (data: NewTenant) => {
    const [result] = await db.insert(tenants).values(data).returning()
    return result
  },
  getBySlug: async (slug: string) => {
    const [result] = await db.select().from(tenants).where(eq(tenants.slug, slug)).limit(1)
    return result
  },
  getAll: async () => {
    return db.select().from(tenants)
  }
}

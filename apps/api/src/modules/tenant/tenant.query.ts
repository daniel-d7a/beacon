import { tenants } from '@eyad-mega-store/db/schema'
import { NewTenant, Tenant } from './tenant.schema'
import { eq } from 'drizzle-orm'
import { TenantRepository } from './tenant.repository'
import { db as defaultDb } from '@eyad-mega-store/db'

export class DrizzleTenantRepository implements TenantRepository {
  constructor(private db: any = defaultDb) {}

  async create(data: NewTenant): Promise<Tenant> {
    const [result] = await this.db.insert(tenants).values(data).returning()
    return result
  }

  async getBySlug(slug: string): Promise<Tenant | undefined> {
    const [result] = await this.db.select().from(tenants).where(eq(tenants.slug, slug)).limit(1)
    return result
  }

  async getAll(): Promise<Tenant[]> {
    return this.db.select().from(tenants)
  }
}

export const tenantRepository = new DrizzleTenantRepository()

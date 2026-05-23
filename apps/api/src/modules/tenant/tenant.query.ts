import { tenants } from '@eyad-mega-store/db/schema'
import { NewTenant, Tenant, UpdateTenant } from '@eyad-mega-store/schemas'
import { eq } from 'drizzle-orm'
import { TenantRepository } from './tenant.repository'
import { db as defaultDb } from '@eyad-mega-store/db'

export class DrizzleTenantRepository implements TenantRepository {
  constructor(private db: any = defaultDb) {}

  async create(data: NewTenant): Promise<Tenant> {
    const [result] = await this.db.insert(tenants).values(data).returning()
    return result
  }

  async getBySubdomain(subdomain: string): Promise<Tenant | undefined> {
    const [result] = await this.db.select().from(tenants).where(eq(tenants.subdomain, subdomain)).limit(1)
    return result
  }

  async getById(id: string): Promise<Tenant | undefined> {
    const [result] = await this.db.select().from(tenants).where(eq(tenants.id, id)).limit(1)
    return result
  }

  async update(id: string, data: UpdateTenant): Promise<Tenant> {
    const [result] = await this.db.update(tenants).set(data).where(eq(tenants.id, id)).returning()
    return result
  }

  async getAll(): Promise<Tenant[]> {
    return this.db.select().from(tenants)
  }
}

export const tenantRepository = new DrizzleTenantRepository()

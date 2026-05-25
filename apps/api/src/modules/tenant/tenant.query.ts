import { tenants } from '@eyad-mega-store/db/schema'
import { NewTenant, Tenant, UpdateTenant } from '@eyad-mega-store/schemas'
import { count, eq, or, ilike } from 'drizzle-orm'
import { TenantRepository } from './tenant.repository'
import { db as defaultDb } from '@eyad-mega-store/db'
import { buildOrderBy, buildWhereClause, CustomFilters, QueryParams } from '@/shared/query-builder'
import { getPagination } from '@/shared/pagination'

export class DrizzleTenantRepository implements TenantRepository {
  constructor(private db = defaultDb) { }

  customFilters: CustomFilters = {
    search: (val: unknown) => or(
      ilike(tenants.companyName, `%${val}%`),
      ilike(tenants.subdomain, `%${val}%`)
    )
  }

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

  async getAll(params: QueryParams): Promise<{ items: Tenant[]; total: number }> {
    const { page, limit, sortBy, sortOrder, ...filters } = params
    const { limit: l, offset } = getPagination({ page, limit })

    const where = buildWhereClause(tenants, filters, this.customFilters)
    const orderBy = buildOrderBy(tenants, sortBy, sortOrder)

    const itemsQuery = this.db
      .select()
      .from(tenants)
      .where(where)
      .orderBy(orderBy)
      .limit(l)
      .offset(offset)

    const totalQuery = this.db
      .select({ count: count() })
      .from(tenants)
      .where(where)

    const [items, [totalResult]] = await Promise.all([itemsQuery, totalQuery])


    return { items, total: totalResult.count }
  }
}

export const tenantRepository = new DrizzleTenantRepository()

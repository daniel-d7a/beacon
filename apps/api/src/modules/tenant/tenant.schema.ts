import { tenants } from '@eyad-mega-store/db/schema'
import { createInsertSchema, createSelectSchema } from 'drizzle-zod'

export const selectTenantSchema = createSelectSchema(tenants)
export const insertTenantSchema = createInsertSchema(tenants, {
  slug: (schema) => schema.regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
})

export type Tenant = typeof tenants.$inferSelect
export type NewTenant = typeof tenants.$inferInsert

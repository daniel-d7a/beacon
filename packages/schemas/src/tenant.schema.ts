import { tenants } from "@eyad-mega-store/db/schema";
import { createInsertSchema, createSelectSchema, createUpdateSchema } from "drizzle-zod";
import * as z from "zod";

export const selectTenantSchema = createSelectSchema(tenants);

export const insertTenantSchema = createInsertSchema(tenants, {
  subdomain: (schema) =>
    schema.regex(
      /^[a-z0-9-]+$/,
      "Subdomain must be lowercase alphanumeric with hyphens"
    ),
}).omit({ id: true, createdAt: true, updatedAt: true, deletedAt: true });

export const updateTenantSchema = createUpdateSchema(tenants, {
  subdomain: (schema) =>
    schema.regex(
      /^[a-z0-9-]+$/,
      "Subdomain must be lowercase alphanumeric with hyphens"
    ),
}).omit({ id: true, createdAt: true, updatedAt: true, deletedAt: true });

export const TenantWithRelationsSchema = selectTenantSchema.extend({
  // TODO: add courses schema here, make it nullable
  // courses: 
})


export const TenantResourceSchema = TenantWithRelationsSchema.transform((data) => ({ ...data }));

export type Tenant = typeof tenants.$inferSelect;
export type NewTenant = typeof tenants.$inferInsert;
export type UpdateTenant = Partial<NewTenant>;
export type TenantResource = z.output<typeof TenantResourceSchema>;

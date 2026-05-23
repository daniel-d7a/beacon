import { tenants } from "@eyad-mega-store/db/schema";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import * as z from "zod";

export const selectTenantSchema = createSelectSchema(tenants);
export const insertTenantSchema = createInsertSchema(tenants, {
  subdomain: (schema) =>
    schema.regex(
      /^[a-z0-9-]+$/,
      "Subdomain must be lowercase alphanumeric with hyphens"
    ),
});
export const updateTenantSchema = insertTenantSchema.partial();

export const TenantResourceSchema = selectTenantSchema.transform((data) => ({
  id: data.id,
  companyName: data.companyName,
  companyDescription: data.companyDescription,
  subdomain: data.subdomain,
  status: data.status,
  createdAt: data.createdAt,
  updatedAt: data.updatedAt,
  deletedAt: data.deletedAt
}));

export type Tenant = typeof tenants.$inferSelect;
export type NewTenant = typeof tenants.$inferInsert;
export type UpdateTenant = Partial<NewTenant>;
export type TenantResource = z.output<typeof TenantResourceSchema>;

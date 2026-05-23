import { tenantService } from "@/modules/tenant/tenant.service";
import { insertTenantSchema, TenantResourceSchema, updateTenantSchema } from "@eyad-mega-store/schemas";
import { ErrorSchema, SuccessSchema } from "@/shared/responses";
import { createRoute, defineOpenAPIRoute } from "@hono/zod-openapi";
import { z } from "zod";

export const listTenantsRoute = defineOpenAPIRoute({
  route: createRoute({
    method: "get",
    path: "/tenants",
    responses: {
      200: {
        content: { "application/json": { schema: SuccessSchema(z.array(TenantResourceSchema)) } },
        description: "List of tenants",
      },
    },
  }),
  handler: async (c) => {
    const tenants = await tenantService.getAllTenants();
    const data = z.array(TenantResourceSchema).parse(tenants);
    return c.json({ success: true, message: "Tenants fetched", data }, 200);
  }
})

export const getTenantRoute = defineOpenAPIRoute({
  route: createRoute({
    method: "get",
    path: "/tenants/{id}",
    request: { params: z.object({ id: z.string() }) },
    responses: {
      200: {
        content: { "application/json": { schema: SuccessSchema(TenantResourceSchema) } },
        description: "Tenant profile",
      },
      404: {
        content: { "application/json": { schema: ErrorSchema } },
        description: "Tenant not found",
      },
    },
  }),
  handler: async (c) => {
    const { id } = c.req.valid("param");
    const tenant = await tenantService.getTenantById(id);
    if (!tenant) return c.json({ success: false, message: "Tenant not found" }, 404);
    const data = TenantResourceSchema.parse(tenant);
    return c.json({ success: true, message: "Tenant fetched", data }, 200);
  }
});

export const createTenantRoute = defineOpenAPIRoute({
  route: createRoute({
    method: "post",
    path: "/tenants",
    request: { body: { content: { "application/json": { schema: insertTenantSchema } } } },
    responses: {
      201: {
        content: { "application/json": { schema: SuccessSchema(TenantResourceSchema) } },
        description: "Tenant created",
      },
    },
  }),
  handler: async (c) => {
    const data = c.req.valid("json");
    const tenant = await tenantService.createTenant(data);
    const resource = TenantResourceSchema.parse(tenant);
    return c.json({ success: true, message: "Tenant created", data: resource }, 201);
  }
})

export const updateTenantRoute = defineOpenAPIRoute({
  route: createRoute({
    method: "patch",
    path: "/tenants/{id}",
    request: {
      params: z.object({ id: z.string() }),
      body: { content: { "application/json": { schema: updateTenantSchema } } },
    },
    responses: {
      200: {
        content: { "application/json": { schema: SuccessSchema(TenantResourceSchema) } },
        description: "Tenant updated",
      },
      404: {
        content: { "application/json": { schema: ErrorSchema } },
        description: "Tenant not found",
      },
    },
  }),
  handler: async (c) => {
    const { id } = c.req.valid("param");
    const data = c.req.valid("json");
    const tenant = await tenantService.updateTenant(id, data);
    if (!tenant) return c.json({ success: false, message: "Tenant not found" }, 404);
    const resource = TenantResourceSchema.parse(tenant);
    return c.json({ success: true, message: "Tenant updated", data: resource }, 200);
  }
});


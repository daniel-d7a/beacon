import { roleMiddleware } from "@/middleware/role";
import { Context } from "@/types/context";
import { OpenAPIHono } from "@hono/zod-openapi";

import * as DashboardRoutes from "./dashboard.routes"
import * as StudentRoutes from "./student.routes"
import * as TenantRoutes from "./tenant.routes"

export const superAdminRoutes = new OpenAPIHono<Context>();

superAdminRoutes.use(roleMiddleware(['super_admin']))

superAdminRoutes.openapiRoutes([
    DashboardRoutes.getDashboardRoute,
    StudentRoutes.getStudentRoute,
    StudentRoutes.listStudentsRoute,
    TenantRoutes.createTenantRoute,
    TenantRoutes.getTenantRoute,
    TenantRoutes.listTenantsRoute,
    TenantRoutes.updateTenantRoute,
] as const);

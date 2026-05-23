import { DashboardStatsSchema } from "@eyad-mega-store/schemas";
import { superAdminService } from "@/modules/super-admin/super-admin.service";
import { SuccessSchema } from "@/shared/responses";
import { createRoute, defineOpenAPIRoute } from "@hono/zod-openapi";

export const getDashboardRoute = defineOpenAPIRoute({
    route: createRoute({
        method: "get",
        path: "/dashboard",
        responses: {
            200: {
                content: { "application/json": { schema: SuccessSchema(DashboardStatsSchema) } },
                description: "Dashboard stats",
            },
        },
    }),
    handler: async (c) => {
        const stats = await superAdminService.getDashboardStats();
        const data = DashboardStatsSchema.parse(stats);
        return c.json({ success: true, message: "Dashboard stats fetched", data }, 200);
    }
});

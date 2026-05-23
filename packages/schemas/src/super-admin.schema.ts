import { z } from "@hono/zod-openapi";

export const DashboardStatsSchema = z.object({
  totalTenants: z.number(),
  totalStudents: z.number(),
  totalCourses: z.number(),
  totalEnrollments: z.number(),
});

export type DashboardStats = z.infer<typeof DashboardStatsSchema>;

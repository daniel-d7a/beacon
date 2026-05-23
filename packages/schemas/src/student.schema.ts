import { z } from "@hono/zod-openapi";
import { students } from "@eyad-mega-store/db/schema";
import { createSelectSchema } from "drizzle-zod";

export const selectStudentSchema = createSelectSchema(students);

export const StudentWithUserSchema = selectStudentSchema.extend({
  user: z.object({
    name: z.string(),
    email: z.string(),
    phoneNumber: z.string().nullable(),
  }),
  tenant: z.object({
    companyName: z.string(),
  }),
});

export const StudentResourceSchema = StudentWithUserSchema.transform((data) => ({
  id: data.id,
  createdAt: data.createdAt,
  updatedAt: data.updatedAt,
  profile: {
    name: data.user.name,
    email: data.user.email,
    phone: data.user.phoneNumber,
  },
  tenant: {
    name: data.tenant.companyName,
  },
}));

export type Student = typeof students.$inferSelect;
export type StudentWithUser = z.infer<typeof StudentWithUserSchema>;
export type StudentResource = z.output<typeof StudentResourceSchema>;

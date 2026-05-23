import { students } from "@eyad-mega-store/db/schema";
import { createSelectSchema } from "drizzle-zod";
import * as z from "zod";
import { UserResourceSchema } from "./user.schema";
import { TenantResourceSchema } from "./tenant.schema";

export const selectStudentSchema = createSelectSchema(students);

export const StudentWithUserSchema = selectStudentSchema.extend({
  user: UserResourceSchema.nullable(),
  tenant: TenantResourceSchema.nullable(),
});

export const StudentResourceSchema = StudentWithUserSchema.transform((data) => ({
  id: data.id,
  userId: data.userId,
  tenantId: data.tenantId,
  gender: data.gender,
  status: data.status,
  createdAt: data.createdAt,
  updatedAt: data.updatedAt,
  deletedAt: data.deletedAt,
  user: data.user ?? null,
  tenant: data.tenant ?? null,
}));

// export type Student = typeof students.$inferSelect;
export type StudentWithUser = z.infer<typeof StudentWithUserSchema>;
export type StudentResource = z.output<typeof StudentResourceSchema>;

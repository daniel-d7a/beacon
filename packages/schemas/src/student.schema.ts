import { students } from "@eyad-mega-store/db/schema";
import { createInsertSchema, createSelectSchema, createUpdateSchema } from "drizzle-zod";
import * as z from "zod";
import { UserResourceSchema } from "./user.schema";
import { TenantResourceSchema } from "./tenant.schema";

export const selectStudentSchema = createSelectSchema(students);
export const insertStudentSchema = createInsertSchema(students);
export const updateStudentSchema = createUpdateSchema(students);

export const StudentWithUserSchema = selectStudentSchema.extend({
  user: UserResourceSchema.nullable(),
  tenant: TenantResourceSchema.nullable(),
  // TODO: add enrollments
});

export const StudentResourceSchema = StudentWithUserSchema.transform((data) => ({ ...data }));

export type Student = typeof students.$inferSelect;
export type NewStudent = typeof students.$inferInsert;
export type UpdateStudent = Partial<NewStudent>;
export type StudentWithUser = z.infer<typeof StudentWithUserSchema>;
export type StudentResource = z.output<typeof StudentResourceSchema>;

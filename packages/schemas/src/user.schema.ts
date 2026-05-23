import { users } from "@eyad-mega-store/db/schema";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

export const selectUserSchema = createSelectSchema(users);
export const insertUserSchema = createInsertSchema(users, {
  email: (schema) => schema.email(),
});

export const UserResourceSchema = selectUserSchema.transform((data) => ({
  id: data.id,
  name: data.name,
  email: data.email,
  role: data.role,
  createdAt: data.createdAt,
}));

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type UserResource = z.output<typeof UserResourceSchema>;

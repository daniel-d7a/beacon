import { user } from "@eyad-mega-store/db/schema";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import * as z from "zod";

export const selectUserSchema = createSelectSchema(user);
export const insertUserSchema = createInsertSchema(user, {
  email: () => z.email(),
});

export const UserResourceSchema = selectUserSchema.transform((data) => ({
  id: data.id,
  name: data.name,
  email: data.email,
  image: data.image,
  phoneNumber: data.phoneNumber,
  role: data.role,
  banned: data.banned,
  banReason: data.banReason,
  banExpires: data.banExpires,
  tenantId: data.tenantId,
  createdAt: data.createdAt,
  updatedAt: data.updatedAt,
}));

export type User = typeof user.$inferSelect;
export type NewUser = typeof user.$inferInsert;
export type UserResource = z.output<typeof UserResourceSchema>;

import { users } from '@eyad-mega-store/db/schema'
import { createInsertSchema, createSelectSchema } from 'drizzle-zod'

export const selectUserSchema = createSelectSchema(users)
export const insertUserSchema = createInsertSchema(users, {
  email: (schema) => schema.email(),
})

export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert

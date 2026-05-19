import { z } from 'zod'

export const createUserSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  role: z.enum(['SUPER_ADMIN', 'STORE_ADMIN', 'CUSTOMER']),
  tenantId: z.string().uuid().optional(),
})

export type CreateUserInput = z.infer<typeof createUserSchema>

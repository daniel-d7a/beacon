import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { db } from '@eyad-mega-store/db'
import { env } from './env'

export const auth = betterAuth({

  database: drizzleAdapter(db, {
    provider: 'pg',
  }),
  user: {
    additionalFields: {
      role: {
        type: ["super_admin", "tenant", "student"] as const,
        required: true,
        defaultValue: "student",
        input: false, // never let users set their own role
      },
      tenantId: {
        type: "string",
        required: false,
        input: false, // assigned server-side on invite/signup
      },
      phone:{
        type: "string",
        required: false,
      }
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,
})

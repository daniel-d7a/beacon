import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { db } from '@eyad-mega-store/db'
import { env } from './env'
import { admin } from 'better-auth/plugins'
import { ac, studentRole, superAdminRole, tenantRole } from "./permissions"

export const auth = betterAuth({

  database: drizzleAdapter(db, {
    provider: 'pg',
  }),
  user: {
    additionalFields: {
      // role: {
      //   type: ["super_admin", "tenant", "student"] as const,
      //   required: true,
      //   defaultValue: "student",
      //   input: false, // never let users set their own role
      // },
      tenantId: {
        type: "string",
        required: false,
        input: false, // assigned server-side on invite/signup
      },
      phoneNumber: {
        type: "string",
        required: false,
      }
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  plugins: [
    admin({
      ac,
      roles: {
        "superAdmin": superAdminRole,
        "tenant": tenantRole,
        "student": studentRole
      },
      defaultRole: "student",
      adminRoles: ["superAdmin"],
    }),
  ],
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,
})

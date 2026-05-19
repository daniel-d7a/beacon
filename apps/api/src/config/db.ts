import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from '@eyad-mega-store/db/schema'
import { env } from './env'

const queryClient = postgres(env.DATABASE_URL)
export const db = drizzle(queryClient, { schema })

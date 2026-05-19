import { createMiddleware } from 'hono/factory'
import { db } from '../config/db'
import { tenants } from '@eyad-mega-store/db/schema'
import { eq } from 'drizzle-orm'

export type TenantContext = {
  Variables: {
    tenantId: string | null
  }
}

export const tenantMiddleware = createMiddleware<TenantContext>(async (c, next) => {
  const host = c.req.header('host') || ''
  const subdomain = host.split('.')[0]

  // TODO: handle the case of the main domain
  if (subdomain && subdomain !== 'localhost' && subdomain !== 'www') {
    const [tenant] = await db.select().from(tenants).where(eq(tenants.slug, subdomain)).limit(1)
    if (tenant) {
      c.set('tenantId', tenant.id)
    }
  }

  await next()
})

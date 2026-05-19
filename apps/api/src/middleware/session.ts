import { createMiddleware } from "hono/factory";
import { authProvider } from "../infra/auth/better-auth.provider";

export const sessionMiddleware = createMiddleware( async (c, next) => {
	const session = await authProvider.getSession(c.req.raw.headers);
  if (!session) {
        c.set("user", null);
        c.set("session", null);
        await next();
          return;
      }
  c.set("user", session.user);
  c.set("session", session.session);
  await next();
})
import { createMiddleware } from "hono/factory";
import { Context } from "../types/context";

export const roleMiddleware = (roles: ("super_admin" | "tenant" | "student")[]) => {
  return createMiddleware<Context>(async (c, next) => {
    const user = c.get("user");
    if (!user) {
      return c.json({ success: false, message: "Unauthorized" }, 401);
    }

    if (!roles.includes(user.role as any)) {
      return c.json({ success: false, message: "Forbidden" }, 403);
    }

    await next();
  });
};

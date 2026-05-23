import type { Session } from "better-auth"
import { User } from "@eyad-mega-store/schemas"


export type Context = {
    Variables: {
        tenantId: string | null,
        session: Session | null,
        user: User | null,
    }
}
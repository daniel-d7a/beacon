import { Session, User } from "better-auth/types"

export type Context = {
    Variables: {
        tenantId: string | null,
        session: Session | null,
        user: User | null,
    }
}
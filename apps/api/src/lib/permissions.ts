import { createAccessControl } from "better-auth/plugins/access"
import { adminAc, defaultStatements } from "better-auth/plugins/admin/access"

const statements = {
    ...defaultStatements,
    course: ["create", "read", "update", "delete"],
    tenant: ["create", "read", "update", "delete"],
    student: ["create", "read", "update", "delete", "ban"],
} as const

export const ac = createAccessControl(statements)

export const superAdminRole = ac.newRole({
    ...adminAc.statements,
    course: ["create", "read", "update", "delete"],
    tenant: ["create", "read", "update", "delete"],
    student: ["create", "read", "update", "delete", "ban"],
})

export const tenantRole = ac.newRole({
    course: ["create", "read", "update", "delete"],
    student: ["create", "read", "update", "ban"],
})

export const studentRole = ac.newRole({
    course: ["read"],       
})

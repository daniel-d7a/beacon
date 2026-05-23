import { students, user, tenants } from "@eyad-mega-store/db/schema";
import { eq } from "drizzle-orm";
import { StudentRepository } from "./student.repository";
import { StudentWithUser } from "@eyad-mega-store/schemas";
import { db as defaultDb } from "@eyad-mega-store/db";

export class DrizzleStudentRepository implements StudentRepository {
  constructor(private db: any = defaultDb) {}

  async getAll(): Promise<StudentWithUser[]> {
    return this.db
      .select({
        id: students.id,
        userId: students.userId,
        tenantId: students.tenantId,
        createdAt: students.createdAt,
        updatedAt: students.updatedAt,
        user: {
          name: user.name,
          email: user.email,
          phoneNumber: user.phoneNumber,
        },
        tenant: {
          companyName: tenants.companyName,
        },
      })
      .from(students)
      .innerJoin(user, eq(students.userId, user.id))
      .innerJoin(tenants, eq(students.tenantId, tenants.id));
  }

  async getById(id: string): Promise<StudentWithUser | undefined> {
    const [result] = await this.db
      .select({
        id: students.id,
        userId: students.userId,
        tenantId: students.tenantId,
        createdAt: students.createdAt,
        updatedAt: students.updatedAt,
        user: {
          name: user.name,
          email: user.email,
          phoneNumber: user.phoneNumber,
        },
        tenant: {
          companyName: tenants.companyName,
        },
      })
      .from(students)
      .where(eq(students.id, id))
      .innerJoin(user, eq(students.userId, user.id))
      .innerJoin(tenants, eq(students.tenantId, tenants.id))
      .limit(1);
    return result;
  }
}

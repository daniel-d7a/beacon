import { students, user, tenants } from "@eyad-mega-store/db/schema";
import { count, eq, getTableColumns, ilike, or } from "drizzle-orm";
import { StudentRepository } from "./student.repository";
import { NewStudent, Student, StudentWithUser, UpdateStudent } from "@eyad-mega-store/schemas";
import { db as defaultDb } from "@eyad-mega-store/db";
import { buildOrderBy, buildWhereClause, CustomFilters, QueryParams } from "@/shared/query-builder";
import { getPagination } from "@/shared/pagination";

export class DrizzleStudentRepository implements StudentRepository {
  constructor(private db = defaultDb) { }

  customFilters: CustomFilters = {
    search: (val: string) => or(
      ilike(user.name, `%${val}%`),
      ilike(user.email, `%${val}%`)
    ),
  };

  async getAll(params: QueryParams): Promise<{ items: StudentWithUser[]; total: number }> {
    const { page, limit, sortBy, sortOrder, ...filters } = params;
    const { limit: l, offset } = getPagination({ page, limit });

    const where = buildWhereClause(students, filters, this.customFilters);
    const orderBy = buildOrderBy(students, sortBy, sortOrder);

    const items = await this.db
      .select({
        ...getTableColumns(students),
        user: {
          ...getTableColumns(user),
        },
        tenant: {
          ...getTableColumns(tenants),
        },
      })
      .from(students)
      .where(where)
      .orderBy(orderBy)
      .limit(l)
      .offset(offset)
      .innerJoin(user, eq(students.userId, user.id))
      .innerJoin(tenants, eq(students.tenantId, tenants.id));

    const [totalRes] = await this.db
      .select({ count: count() })
      .from(students)
      .where(where)
      .innerJoin(user, eq(students.userId, user.id));

    return { items, total: totalRes.count };
  }

  async create(data: NewStudent): Promise<Student> {
    const [result] = await this.db.insert(students).values(data).returning();
    return result;
  }

  async update(id: string, data: UpdateStudent): Promise<Student> {
    const [result] = await this.db.update(students).set(data).where(eq(students.id, id)).returning();
    return result;
  }

  async delete(id: string): Promise<void> {
    await this.db.delete(students).where(eq(students.id, id));
  }

  async getById(id: string): Promise<StudentWithUser | undefined> {
    const [result] = await this.db
      .select({
        ...getTableColumns(students),
        user: {
          ...getTableColumns(user),
        },
        tenant: {
          ...getTableColumns(tenants),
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

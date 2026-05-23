import { db as defaultDb } from "@eyad-mega-store/db";
import { DrizzleTenantRepository } from "../../modules/tenant/tenant.query";
import { DrizzleUserRepository } from "../../modules/users/user.query";
import { DrizzleStudentRepository } from "../../modules/student/student.query";
import { UnitOfWork } from "../../shared/unit-of-work";

export class DrizzleUnitOfWork implements UnitOfWork {
  constructor(private db: any = defaultDb) { }

  get users() {
    return new DrizzleUserRepository(this.db);
  }

  get tenants() {
    return new DrizzleTenantRepository(this.db);
  }

  get students() {
    return new DrizzleStudentRepository(this.db);
  }

  get courses(): any {
    throw new Error("Method not implemented.");
  }

  get enrollments(): any {
    throw new Error("Method not implemented.");
  }

  async transaction<T>(work: (uow: UnitOfWork) => Promise<T>): Promise<T> {
    return await this.db.transaction(async (tx: any) => {
      const uow = new DrizzleUnitOfWork(tx);
      return await work(uow);
    });
  }
}

export const unitOfWork = new DrizzleUnitOfWork();

import { db as defaultDb, tenants, students, courses, enrollments } from "@eyad-mega-store/db";
import { count } from "drizzle-orm";

export class SuperAdminRepository {
  constructor(private db: any = defaultDb) {}

  async getDashboardStats() {
    const [tenantsCount] = await this.db.select({ count: count() }).from(tenants);
    const [studentsCount] = await this.db.select({ count: count() }).from(students);
    const [coursesCount] = await this.db.select({ count: count() }).from(courses);
    const [enrollmentsCount] = await this.db.select({ count: count() }).from(enrollments);

    return {
      totalTenants: Number(tenantsCount.count),
      totalStudents: Number(studentsCount.count),
      totalCourses: Number(coursesCount.count),
      totalEnrollments: Number(enrollmentsCount.count),
    };
  }
}

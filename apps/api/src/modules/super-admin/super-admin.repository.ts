import { db as defaultDb, tenants, students, courses, enrollments } from "@eyad-mega-store/db";
import { count } from "drizzle-orm";

export class SuperAdminRepository {
  constructor(private db = defaultDb) { }

  async getDashboardStats() {
    const tenantsCountQuery = this.db.select({ count: count() }).from(tenants);
    const studentsCountQuery = this.db.select({ count: count() }).from(students);
    const coursesCountQuery = this.db.select({ count: count() }).from(courses);
    const enrollmentsCountQuery = this.db.select({ count: count() }).from(enrollments);

    const [
      [tenantsResult],
      [studentsResult],
      [coursesResult],
      [enrollmentsResult]
    ] = await Promise.all([
      tenantsCountQuery,
      studentsCountQuery,
      coursesCountQuery,
      enrollmentsCountQuery,
    ]);

    return {
      totalTenants: Number(tenantsResult.count),
      totalStudents: Number(studentsResult.count),
      totalCourses: Number(coursesResult.count),
      totalEnrollments: Number(enrollmentsResult.count),
    };
  }
}

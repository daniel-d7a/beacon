import { UserRepository } from '../modules/users/user.repository';
import { TenantRepository } from '../modules/tenant/tenant.repository';
import { StudentRepository } from '../modules/student/student.repository';

export interface UnitOfWork {
  users: UserRepository;
  tenants: TenantRepository;
  students: StudentRepository;
  courses: any;
  enrollments: any;
  transaction<T>(work: (uow: UnitOfWork) => Promise<T>): Promise<T>;
}

import { UnitOfWork } from '../../shared/unit-of-work';
import { StudentWithUser } from '@eyad-mega-store/schemas';

export class StudentService {
  constructor(private uow: UnitOfWork) {}

  async getAllStudents(): Promise<StudentWithUser[]> {
    return this.uow.students.getAll();
  }

  async getStudentById(id: string): Promise<StudentWithUser | undefined> {
    return this.uow.students.getById(id);
  }
}

import { unitOfWork } from '../../infra/db/drizzle.uow';
export const studentService = new StudentService(unitOfWork);

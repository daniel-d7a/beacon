import { UnitOfWork } from '../../shared/unit-of-work';
import { NewStudent, Student, StudentWithUser, UpdateStudent } from '@eyad-mega-store/schemas';
import { QueryParams } from '@/shared/query-builder';

export class StudentService {
  constructor(private uow: UnitOfWork) {}

  async createStudent(data: NewStudent): Promise<Student> {
    return this.uow.students.create(data);
  }

  async updateStudent(id: string, data: UpdateStudent): Promise<Student> {
    return this.uow.students.update(id, data);
  }

  async deleteStudent(id: string): Promise<void> {
    return this.uow.students.delete(id);
  }

  async getAllStudents(params: QueryParams): Promise<{ items: StudentWithUser[]; total: number }> {
    return this.uow.students.getAll(params);
  }

  async getStudentById(id: string): Promise<StudentWithUser | undefined> {
    return this.uow.students.getById(id);
  }
}

import { unitOfWork } from '../../infra/db/drizzle.uow';
export const studentService = new StudentService(unitOfWork);

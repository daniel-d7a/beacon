import { NewStudent, Student, StudentWithUser, UpdateStudent } from '@eyad-mega-store/schemas';
import { CustomFilters, QueryParams } from '@/shared/query-builder';

export interface StudentRepository {
  customFilters: CustomFilters
  create(data: NewStudent): Promise<Student>;
  getAll(params: QueryParams): Promise<{ items: StudentWithUser[]; total: number }>;
  getById(id: string): Promise<StudentWithUser | undefined>;
  update(id: string, data: UpdateStudent): Promise<Student>;
  delete(id: string): Promise<void>;
}

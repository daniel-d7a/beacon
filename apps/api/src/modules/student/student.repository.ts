import { StudentWithUser } from '@eyad-mega-store/schemas';

export interface StudentRepository {
  getAll(): Promise<StudentWithUser[]>;
  getById(id: string): Promise<StudentWithUser | undefined>;
}

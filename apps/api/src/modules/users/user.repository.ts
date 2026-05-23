import { User, NewUser } from '@eyad-mega-store/schemas';

export interface UserRepository {
  create(data: NewUser): Promise<User>;
  listWithTenants(): Promise<any[]>;
}

import { User, NewUser } from './user.schema';

export interface UserRepository {
  create(data: NewUser): Promise<User>;
  listWithTenants(): Promise<any[]>;
}

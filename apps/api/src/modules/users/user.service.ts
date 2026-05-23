import { UnitOfWork } from '../../shared/unit-of-work';
import { NewUser, User } from '@eyad-mega-store/schemas';
import { nanoid } from 'nanoid';

export class UserService {
  constructor(private uow: UnitOfWork) {}

  async createUser(data: NewUser): Promise<User> {
    const id = data.id || nanoid();
    const userData = {
      ...data,
      id,
      emailVerified: data.emailVerified ?? false,
      createdAt: data.createdAt || new Date(),
      updatedAt: data.updatedAt || new Date(),
    };
    return this.uow.users.create(userData);
  }

  async listUsers() {
    return this.uow.users.listWithTenants();
  }
}

import { unitOfWork } from '../../infra/db/drizzle.uow';
export const userService = new UserService(unitOfWork);

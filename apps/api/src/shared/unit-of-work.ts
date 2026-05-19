import { UserRepository } from '../modules/users/user.repository';
import { TenantRepository } from '../modules/tenant/tenant.repository';

export interface UnitOfWork {
  users: UserRepository;
  tenants: TenantRepository;
  transaction<T>(work: (uow: UnitOfWork) => Promise<T>): Promise<T>;
}

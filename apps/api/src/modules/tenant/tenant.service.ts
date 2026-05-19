import { UnitOfWork } from '../../shared/unit-of-work';
import { NewTenant, Tenant } from './tenant.schema';

export class TenantService {
  constructor(private uow: UnitOfWork) {}

  async createTenant(data: NewTenant): Promise<Tenant> {
    return this.uow.tenants.create(data);
  }

  async getAllTenants(): Promise<Tenant[]> {
    return this.uow.tenants.getAll();
  }

  async getTenantBySlug(slug: string): Promise<Tenant | undefined> {
    return this.uow.tenants.getBySlug(slug);
  }
}

import { unitOfWork } from '../../infra/db/drizzle.uow';
export const tenantService = new TenantService(unitOfWork);

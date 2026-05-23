import { UnitOfWork } from '../../shared/unit-of-work';
import { NewTenant, Tenant, UpdateTenant } from '@eyad-mega-store/schemas';

export class TenantService {
  constructor(private uow: UnitOfWork) {}

  async createTenant(data: NewTenant): Promise<Tenant> {
    return this.uow.tenants.create(data);
  }

  async getAllTenants(): Promise<Tenant[]> {
    return this.uow.tenants.getAll();
  }

  async getTenantBySubdomain(subdomain: string): Promise<Tenant | undefined> {
    return this.uow.tenants.getBySubdomain(subdomain);
  }

  async getTenantById(id: string): Promise<Tenant | undefined> {
    return this.uow.tenants.getById(id);
  }

  async updateTenant(id: string, data: UpdateTenant): Promise<Tenant> {
    return this.uow.tenants.update(id, data);
  }
}

import { unitOfWork } from '../../infra/db/drizzle.uow';
export const tenantService = new TenantService(unitOfWork);

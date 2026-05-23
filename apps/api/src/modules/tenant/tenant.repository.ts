import { Tenant, NewTenant, UpdateTenant } from '@eyad-mega-store/schemas';

export interface TenantRepository {
  create(data: NewTenant): Promise<Tenant>;
  getBySubdomain(subdomain: string): Promise<Tenant | undefined>;
  getById(id: string): Promise<Tenant | undefined>;
  update(id: string, data: UpdateTenant): Promise<Tenant>;
  getAll(): Promise<Tenant[]>;
}

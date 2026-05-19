import { Tenant, NewTenant } from './tenant.schema';

export interface TenantRepository {
  create(data: NewTenant): Promise<Tenant>;
  getBySlug(slug: string): Promise<Tenant | undefined>;
  getAll(): Promise<Tenant[]>;
}

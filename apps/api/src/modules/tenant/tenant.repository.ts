import { Tenant, NewTenant, UpdateTenant } from '@eyad-mega-store/schemas';
import { CustomFilters, QueryParams } from '@/shared/query-builder';

export interface TenantRepository {
  customFilters: CustomFilters
  create(data: NewTenant): Promise<Tenant>;
  getBySubdomain(subdomain: string): Promise<Tenant | undefined>;
  getById(id: string): Promise<Tenant | undefined>;
  update(id: string, data: UpdateTenant): Promise<Tenant>;
  getAll(params: QueryParams): Promise<{ items: Tenant[]; total: number }>;
}

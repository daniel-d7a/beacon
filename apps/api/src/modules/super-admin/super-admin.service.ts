import { SuperAdminRepository } from "./super-admin.repository";

export class SuperAdminService {
  constructor(private repo: SuperAdminRepository) {}

  async getDashboardStats() {
    return this.repo.getDashboardStats();
  }
}

export const superAdminService = new SuperAdminService(new SuperAdminRepository());

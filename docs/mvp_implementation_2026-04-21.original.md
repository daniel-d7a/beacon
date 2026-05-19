# MVP Implementation Plan: Multi-Tenant E-Commerce Platform (2026-04-21)

This plan outlines the steps to build the multi-tenant e-commerce SaaS platform as specified in `@docs/mvp_plan.md`, incorporating user preferences for `npm`, `shadcn/ui`, `Local Storage`, and `Mock Payments`.

## 1. Foundation & Infrastructure (Phase 1)

### 1.1 Development Environment
- [ ] Configure root `tsconfig.json` for monorepo support.
- [ ] Set up `docker-compose.yml` in `packages/db` for a PostgreSQL instance.
- [ ] Initialize Drizzle ORM in `packages/db`:
    - Define schemas for `tenants`, `users`, `sessions`, `accounts`, `verifications`.
    - Define schemas for `products`, `orders`, `order_items`, `carts`, `cart_items`.
    - Ensure every tenant-specific table has a `tenant_id` column.

### 1.2 Frontend Setup (`apps/web`)
- [ ] Initialize Tailwind CSS.
- [ ] Install and configure `shadcn/ui` and its dependencies.
- [ ] Set up TanStack Query for data fetching.
- [ ] Configure Vite to handle local proxy/domain for development testing.

### 1.3 Backend Setup (`apps/api`)
- [ ] Integrate `@hono/zod-openapi` for typed API documentation.
- [ ] Setup `Better Auth` with the Drizzle adapter in `apps/api/src/config/auth.ts`.
- [ ] Implement `TenantContext` middleware to extract `tenantId` from the subdomain.
- [ ] Implement `BaseRepository` in `apps/api/src/shared/repository.ts` to automatically scope queries by `tenant_id`.

## 2. Platform Management & Onboarding (Phase 2)

### 2.1 Authentication & RBAC
- [ ] Implement auth routes (Login, Register, Logout) using Better Auth.
- [ ] Define roles: `SUPER_ADMIN`, `STORE_ADMIN`, `CUSTOMER`.
- [ ] Implement Super Admin impersonation logic.

### 2.2 Tenant Onboarding
- [ ] Create Super Admin API for tenant lifecycle management.
- [ ] Build the Tenant Onboarding workflow (Create tenant -> Link Admin user).
- [ ] Implement dynamic store configuration (JSON-based branding stored in `tenants` table).

## 3. Store Operations: Catalog & Inventory (Phase 3)

### 3.1 Product Management
- [ ] Build Catalog CRUD APIs for Store Admins.
- [ ] Implement SKU uniqueness validation within the scope of a `tenant_id`.
- [ ] Support `is_global` flag for products to be visible on the main platform.

### 3.2 Media & Search
- [ ] Implement local file upload handling in Hono (storing in a dedicated `uploads` directory).
- [ ] Implement product search using PostgreSQL's Full-Text Search and GiST indexes.
- [ ] Build the Hybrid Catalog Engine (route-based selection between store-specific and global catalogs).

## 4. Client Experience & Order Routing (Phase 4)

### 4.1 Cart & Browsing
- [ ] Build contextual browsing logic on the frontend (Storefront vs. Platform).
- [ ] Implement Cart management (Zustand) with DB persistence.

### 4.2 Unified Checkout & Order Splitting
- [ ] Implement mock payment intent logic.
- [ ] **Crucial**: Implement post-payment order splitting. Split cart items by `tenant_id` and generate isolated orders for each tenant.
- [ ] Build a unified dashboard for clients to view their purchase history across all tenants.

---

## Unresolved Questions
1. dev domain (e.g. `lvh.me`)?
2. catalog fields (variants/attributes)?
3. `tenant_id` storage on frontend (URL vs Session)?

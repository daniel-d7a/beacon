# MVP Implementation Plan: Multi-Tenant E-Commerce Platform (2026-04-21)

Plan to build multi-tenant e-commerce SaaS. Use `npm`, `shadcn/ui`, `Local Storage`, `Mock Payments`.

## 1. Foundation & Infrastructure (Phase 1)

### 1.1 Development Environment
- [ ] Config root `tsconfig.json` for monorepo.
- [ ] Setup `docker-compose.yml` in `packages/db` for Postgres.
- [ ] Init Drizzle ORM in `packages/db`:
    - Define schemas for `tenants`, `users`, `sessions`, `accounts`, `verifications`.
    - Define schemas for `products`, `orders`, `order_items`, `carts`, `cart_items`.
    - Add `tenant_id` column to tenant tables.

### 1.2 Frontend Setup (`apps/web`)
- [ ] Init Tailwind CSS.
- [ ] Install/config `shadcn/ui`.
- [ ] Setup TanStack Query.
- [ ] Config Vite for local proxy/domain dev testing.

### 1.3 Backend Setup (`apps/api`)
- [ ] Integrate `@hono/zod-openapi` for typed API docs.
- [ ] Setup `Better Auth` + Drizzle adapter in `apps/api/src/config/auth.ts`.
- [ ] Implement `TenantContext` middleware. Extract `tenantId` from subdomain.
- [ ] Implement `BaseRepository` in `apps/api/src/shared/repository.ts`. Auto-scope queries by `tenant_id`.

## 2. Platform Management & Onboarding (Phase 2)

### 2.1 Authentication & RBAC
- [ ] Auth routes (Login, Register, Logout) via Better Auth.
- [ ] Define roles: `SUPER_ADMIN`, `STORE_ADMIN`, `CUSTOMER`.
- [ ] Implement Super Admin impersonation.

### 2.2 Tenant Onboarding
- [ ] Super Admin API for tenant lifecycle.
- [ ] Build Tenant Onboarding workflow (Create tenant -> Link Admin).
- [ ] Dynamic store config (JSON branding in `tenants` table).

## 3. Store Operations: Catalog & Inventory (Phase 3)

### 3.1 Product Management
- [ ] Catalog CRUD APIs for Store Admins.
- [ ] SKU uniqueness validation in `tenant_id` scope.
- [ ] `is_global` flag for products.

### 3.2 Media & Search
- [ ] Local file upload in Hono (store in `uploads/`).
- [ ] Product search via Postgres Full-Text Search + GiST.
- [ ] Hybrid Catalog Engine (store-specific vs global catalog).

## 4. Client Experience & Order Routing (Phase 4)

### 4.1 Cart & Browsing
- [ ] Frontend contextual browsing (Storefront vs Platform).
- [ ] Cart management (Zustand) + DB persistence.

### 4.2 Unified Checkout & Order Splitting
- [ ] Mock payment intent logic.
- [ ] **Crucial**: Post-payment order splitting. Split by `tenant_id`, gen isolated orders.
- [ ] Unified dashboard for client purchase history.

---

## Unresolved Questions
1. dev domain (e.g. `lvh.me`)?
2. catalog fields (variants/attributes)?
3. `tenant_id` storage on frontend (URL vs Session)?

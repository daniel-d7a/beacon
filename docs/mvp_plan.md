summary

MVP execution plan for multi-tenant e-commerce platform:

### Core Architecture & Technologies
* **Tech Stack**: Node.js, Hono, Drizzle ORM (PostgreSQL), Zod, React + Vite frontend.
* **Architecture Pattern**: Modular Monolith. Simple deploy, rapid dev, future scale.
* **Data Isolation**: Logical tenancy, single DB. Row-Level Tenancy via `tenant_id` column.
* **Repository Pattern**: Drizzle queries wrap in repo. Auto-append `WHERE tenant_id = ?`. Prevent data leak.
* **Authentication**: Better Auth + Drizzle adapter. Secure sessions, auto schema, type safety. Support Super Admin impersonation.

### MVP Execution Phases
Four logical phases:

* **Phase 1: Foundation & Security**: Core infra, type safety, tenant boundaries. Init monorepo, Drizzle schemas with `tenant_id`. Better Auth validate cookies, inject `role` + `tenantId` to Hono Context.
* **Phase 2: Platform Management & Onboarding**: Super Admin oversight, Admin store creation. APIs for SaaS subs. Tenant onboarding (create records, link Admin). Admin manage store branding via JSON.
* **Phase 3: Store Operations (Catalog & Inventory)**: Admins populate stores. CRUD APIs for SKUs/stock. Hono handle `multipart/form-data` for media uploads. Hybrid Catalog Engine routes to store or global catalog.
* **Phase 4: Client Experience & Order Routing**: Frictionless purchase across tenants. Frontend contextual browsing (store-specific vs global cart). Unified checkout. Backend split global cart to multiple orders (one per `tenant_id`). Unified client dashboard for purchase history.

details

Execution plan for AI agent. Outline architecture, DB schema, execution phases.

***

# AI Agent Execution Plan: Multi-Tenant E-Commerce Platform

Roadmap for scalable multi-tenant e-commerce SaaS. Focus technical execution, data boundaries, scale.

## 1. System Architecture & Tech Stack
Modular Monolith.

* **Backend Backend:** Node.js, Hono, Drizzle ORM (PostgreSQL), Zod, OpenAPI, TypeScript.
* **Frontend:** React, Vite, TypeScript, TanStack Query.
* **Authentication:** Better Auth + Drizzle adapter.
* **Data Isolation (Logical Tenancy):** Single DB. Row-Level Tenancy via `tenant_id` column on tenant tables.
* **Repository Pattern:** Wrap Drizzle queries in repo. Intercept Hono context. Auto-append `WHERE tenant_id = ?`.
* **API Validation:** Hono routes use `@hono/zod-openapi` to validate input against Zod schemas.

## 2. High-Level Database Schema (Drizzle ORM)
Support hybrid catalog, enforce logical tenancy.

* **Auth Tables (`users`, `sessions`, `accounts`, `verifications`):** Better Auth Drizzle adapter auto-gen.
* **`tenants`:** `id` (PK), `name`, `subdomain`, `subscription_tier`, `created_at`.
* **`products` (Hybrid Catalog):** `id` (PK), `tenant_id` (FK), `sku`, `title`, `description`, `price`, `stock`, `is_global` (Boolean), `search_vector`.
    * *Indexes:* Composite on `(tenant_id, sku)`, GiST on `search_vector`.
* **`carts` & `cart_items`:** Context-aware. `user_id`, `tenant_id` (nullable for global).
* **`orders` & `order_items`:** `order_id`, `tenant_id`, `total_amount`, `status`.

## 3. Execution Phases

### Phase 1: Foundation & Security
Core infra, type safety, tenant boundaries.
* **Step 1:** Init monorepo. Hono + `@hono/zod-openapi`, React/Vite.
* **Step 2:** Define Drizzle schemas. Add `tenant_id` to tables. Config read/write pools.
* **Step 3:** Init Better Auth + Drizzle adapter. Hono middleware validate session, inject `userId`, `role`, `tenantId` to Context.
* **Step 4:** Build Base Repository Pattern. Auto-apply `tenant_id` scope to `SELECT`, `UPDATE`, `DELETE`.

### Phase 2: Platform Management & Onboarding
Super Admin oversight, Admin store creation.
* **Step 1:** Super Admin APIs manage tenant SaaS subs.
* **Step 2:** Tenant Onboarding workflow. Create tenant record, gen `tenant_id`, link Admin.
* **Step 3:** Basic Store Configuration. Admin manage branding/theme via JSON.
* **Step 4:** Stateful Super Admin impersonation via Better Auth sessions. Hono middleware read session, inject target `tenantId`.

### Phase 3: Store Operations (Catalog & Inventory)
Admins populate stores.
* **Step 1:** Catalog CRUD APIs for local SKUs, price, stock.
* **Step 2:** Media Uploads. Hono parse `multipart/form-data`, validate, stream to S3/R2.
* **Step 3:** Hybrid Catalog Engine. Fetch from isolated store or global catalog based on route.

### Phase 4: Client Experience & Order Routing
Frictionless purchase across tenants.
* **Step 1:** Contextual Browsing & Carts. TanStack Query maintain store-specific cart (`/store/:id`) or global cart (`/`).
* **Step 2:** Unified Checkout. Payment intent logic calculate totals across stores.
* **Step 3:** Order Splitting. Post-payment, split global cart to multiple orders (one per `tenant_id`).
* **Step 4:** Unified Order History dashboard for Clients.
summary

Here is a summary of the MVP execution plan for your multi-tenant e-commerce platform:

### Core Architecture & Technologies
* [cite_start]**Tech Stack**: The platform is built using Node.js, Hono, Drizzle ORM (PostgreSQL), Zod, and a React + Vite frontend[cite: 25].
* [cite_start]**Architecture Pattern**: A Modular Monolith architecture is recommended to keep deployment simple while balancing rapid development with future scalability[cite: 27, 28].
* [cite_start]**Data Isolation**: The system relies on logical tenancy utilizing a single unified database[cite: 28, 166]. [cite_start]Strict data boundaries are enforced via Row-Level Tenancy, requiring a `tenant_id` column on every tenant-specific table[cite: 29].
* [cite_start]**Repository Pattern**: Drizzle queries are wrapped in a repository pattern that intercepts the Hono request context and automatically appends a `WHERE tenant_id = ?` clause to prevent data leakage[cite: 30, 31, 169].
* [cite_start]**Authentication**: The strategy utilizes the Better Auth library with its Drizzle adapter, which provides secure, database-backed sessions, automatic schema generation, and strict type safety[cite: 80, 81, 83]. [cite_start]This also inherently supports complex workflows like stateful Super Admin impersonation[cite: 87, 88].

### MVP Execution Phases
The technical roadmap is divided into four logical phases:

* [cite_start]**Phase 1: Foundation & Security**: The primary goal is to establish the core infrastructure, type safety, and the unbreachable tenant boundaries[cite: 39]. [cite_start]This involves initializing the monorepo, defining Drizzle schemas with the `tenant_id` column, and integrating Better Auth to validate session cookies and inject the active user's role and `tenantId` into the Hono Context[cite: 40, 41, 92].
* [cite_start]**Phase 2: Platform Management & Onboarding**: This phase focuses on enabling Super Admin oversight and allowing Admins to create stores[cite: 45]. [cite_start]Key steps include building APIs to manage tenant SaaS subscriptions, executing the tenant onboarding workflow to create records and link the initial Admin user, and allowing Admins to manage basic store branding via JSON configurations[cite: 46, 47, 48].
* [cite_start]**Phase 3: Store Operations (Catalog & Inventory)**: Admins are empowered to populate their isolated stores[cite: 50]. [cite_start]This includes building CRUD APIs for managing local SKUs and stock, configuring Hono to directly handle `multipart/form-data` for media uploads, and establishing a Hybrid Catalog Engine to route queries to either isolated store catalogs or the unified global platform[cite: 51, 52, 53].
* [cite_start]**Phase 4: Client Experience & Order Routing**: The final phase delivers a frictionless purchasing experience across tenants[cite: 54]. [cite_start]This involves configuring the frontend to maintain contextual browsing (store-specific carts versus a consolidated global cart) and developing a unified checkout[cite: 55, 56]. [cite_start]Crucially, the backend must split the global cart into multiple isolated orders post-payment (one per `tenant_id`) so Admins only see their respective fulfillments[cite: 57]. [cite_start]Lastly, it includes building a unified dashboard for clients to view their cross-store purchase history[cite: 58].

details

Here is a comprehensive execution plan formatted for your AI developer agent. It strictly outlines the architecture, database schema, and step-by-step execution phases based on your finalized requirements.

***

# AI Agent Execution Plan: Multi-Tenant E-Commerce Platform

[cite_start]This document serves as the technical roadmap for building a scalable, multi-tenant e-commerce SaaS platform[cite: 24]. [cite_start]Focus strictly on technical execution, data boundaries, and scalability[cite: 128].

## 1. System Architecture & Tech Stack
[cite_start]To balance rapid MVP development with future scalability, implement a **Modular Monolith** architecture[cite: 27]. 

* [cite_start]**Backend Backend:** Node.js, Hono, Drizzle ORM (PostgreSQL), Zod, OpenAPI, TypeScript[cite: 115, 133].
* [cite_start]**Frontend:** React, Vite, TypeScript, TanStack Query[cite: 115, 134].
* [cite_start]**Authentication:** Use the Better Auth library with its Drizzle adapter[cite: 101].
* [cite_start]**Data Isolation (Logical Tenancy):** The system relies on a single unified database[cite: 97]. [cite_start]Strict data boundaries must be enforced via Row-Level Tenancy, requiring a `tenant_id` column on every tenant-specific table[cite: 98].
* [cite_start]**Repository Pattern:** Wrap Drizzle queries in a repository pattern that intercepts the Hono request context[cite: 99]. [cite_start]It must automatically append a `WHERE tenant_id = ?` clause to prevent data leakage[cite: 99, 100].
* [cite_start]**API Validation:** All Hono routes must utilize `@hono/zod-openapi` to validate input payloads and URL segments against Zod schemas before hitting controller logic[cite: 173, 174].

## 2. High-Level Database Schema (Drizzle ORM)
[cite_start]The schema must support the hybrid catalog system and enforce logical tenancy[cite: 33].

* [cite_start]**Auth Tables (`users`, `sessions`, `accounts`, `verifications`):** Rely on Better Auth’s Drizzle adapter to automatically generate these core tables[cite: 81, 82].
* [cite_start]**`tenants`:** `id` (PK), `name`, `subdomain`, `subscription_tier`, `created_at`[cite: 34].
* [cite_start]**`products` (Hybrid Catalog):** `id` (PK), `tenant_id` (FK), `sku`, `title`, `description`, `price`, `stock`, `is_global` (Boolean to surface on global catalog), `search_vector`[cite: 35]. 
    * [cite_start]*Indexes:* You must create a composite index on `(tenant_id, sku)` and a GiST index on `search_vector` for performance[cite: 36, 172].
* [cite_start]**`carts` & `cart_items`:** Context-aware; the cart needs a `user_id` and a `tenant_id` (which is nullable if it is the global cart)[cite: 37].
* [cite_start]**`orders` & `order_items`:** `order_id`, `tenant_id`, `total_amount`, `status`[cite: 38].

## 3. Execution Phases

### Phase 1: Foundation & Security
[cite_start]Establish the core infrastructure, type safety, and the unbreachable tenant boundaries[cite: 103].
* [cite_start]**Step 1:** Initialize the monorepo structure, setting up the Hono backend with `@hono/zod-openapi` and the React/Vite frontend[cite: 40].
* [cite_start]**Step 2:** Define Drizzle schemas and implement the `tenant_id` column on all tenant-specific tables[cite: 41]. [cite_start]Configure primary (Writes) and replica (Reads) connection pools[cite: 42].
* [cite_start]**Step 3:** Initialize Better Auth using the Drizzle adapter[cite: 91]. [cite_start]Configure the Hono middleware to validate the session cookie, extract the active session object, and inject the `userId`, `role`, and active `tenantId` into the Hono Context[cite: 92].
* [cite_start]**Step 4:** Build the Base Repository Pattern ensuring it accepts the Hono context and automatically applies the `tenant_id` scope to all `SELECT`, `UPDATE`, and `DELETE` operations[cite: 44].

### Phase 2: Platform Management & Onboarding
[cite_start]Enable Super Admin oversight and allow Admins to create stores[cite: 105].
* [cite_start]**Step 1:** Build Super Admin APIs to view, suspend, and manage tenant SaaS subscriptions[cite: 46].
* [cite_start]**Step 2:** Implement the Tenant Onboarding workflow to create the tenant record, generate the `tenant_id`, and link the initial Admin user[cite: 47].
* [cite_start]**Step 3:** Set up Basic Store Configuration allowing Admins to manage branding and dynamic theme settings via JSON configuration[cite: 48].
* [cite_start]**Step 4:** Implement stateful Super Admin impersonation by utilizing Better Auth's database-backed sessions[cite: 87]. [cite_start]Configure the Hono middleware to read this session securely via cookies and inject the target tenant's ID into the context[cite: 89].

### Phase 3: Store Operations (Catalog & Inventory)
[cite_start]Empower Admins to populate their isolated stores[cite: 107].
* [cite_start]**Step 1:** Build Catalog CRUD APIs allowing Admins to manage local SKUs, pricing, and stock levels[cite: 51].
* [cite_start]**Step 2:** Implement Media Uploads by configuring Hono to parse `multipart/form-data` directly, validate file types, and stream to S3/Cloudflare R2[cite: 52].
* [cite_start]**Step 3:** Establish the Hybrid Catalog Engine to ensure queries can either fetch from an isolated store catalog or the unified global platform catalog based on the API route[cite: 53].

### Phase 4: Client Experience & Order Routing
[cite_start]Deliver a frictionless purchasing experience across tenants[cite: 109].
* [cite_start]**Step 1:** Build Contextual Browsing & Carts by configuring TanStack Query on the frontend to maintain a store-specific cart (`/store/:id`) or a consolidated global cart (`/`)[cite: 55].
* [cite_start]**Step 2:** Develop Unified Checkout by building the payment intent logic to calculate totals across multiple stores[cite: 56].
* [cite_start]**Step 3:** Implement Order Splitting so that after successful payment, the backend splits the global cart into multiple isolated orders (one per `tenant_id`) ensuring Admins only see their respective fulfillments[cite: 57, 111].
* [cite_start]**Step 4:** Build a Unified Order History dashboard for Clients to view past purchases across all platform stores[cite: 58].
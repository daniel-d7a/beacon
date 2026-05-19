Abstract to protect business logic. Use Dependency Inversion. Domain dictate interfaces, infrastructure implement them.

**Database & ORM**
- **Abstract:** Data access. Use Repository Pattern. Define interfaces (`findById`, `save`). Return plain domain objects, not ORM models. Hide `save()`/`find()` syntax.
- **Not abstract:** Schema definitions, migrations. Complex analytical queries. Abstracting complex joins waste time. Use raw DB for heavy reports.

```typescript
// Interface belong to domain
interface UserRepository {
  findById(id: string): Promise<User | null>;
}

// Implementation belong to infra
class DrizzleUserRepo implements UserRepository {
  async findById(id: string) {
    const raw = await db.query.users.findFirst({ where: eq(users.id, id) });
    return mapToDomain(raw);
  }
}
```

**Validation**
- **Abstract:** Validation execution. Use middleware. Handlers receive clean data. Handlers not know validation library.
- **Not abstract:** Schema definitions. Keep Zod/TypeBox schemas tied to library. Wrapping schema builder API = bad idea.

```typescript
// Middleware hide validation lib execution
router.post('/users', validateBody(UserZodSchema), (req, res) => {
  const validData = req.validatedBody; // Handler agnostic
  UserService.create(validData);
});
```

**Backend Framework**
- **Abstract:** Business logic. Extract to Services. Controllers only map HTTP to Service, then map Service result to HTTP. Service never see `req` or `res`.
- **Not abstract:** HTTP concepts (status codes, headers, cookies). Router setup. Keep in edge layer.

```typescript
// Controller know HTTP, Service know business
const orderHandler = async (req, res) => {
  // OrderService framework-agnostic
  const result = await OrderService.placeOrder(req.body.items); 
  res.status(201).json(result);
};
```

**Auth Library**
- **Abstract:** Token verify, session fetch, role check. Define `AuthProvider` interface. 
- **Not abstract:** OAuth handshakes (Google/GitHub login). Let library handle standard flows at edge routes.

```typescript
// Domain dictate auth needs
interface AuthProvider {
  verifySession(token: string): Promise<Session | null>;
  hashPassword(pass: string): Promise<string>;
}
```

**Summary Rule:** Core domain depend on nothing. Infra (DB, Web, Auth) depend on Core domain interfaces. Edges dirty, core clean.
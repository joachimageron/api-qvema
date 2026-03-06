# Copilot Instructions — api-qvema

## Project Overview

REST API for matching entrepreneurs with investors, built with **NestJS + TypeORM + PostgreSQL**.  
Users have roles (`entrepreneur`, `investor`, `admin`) and are matched through shared interests.

---

## Stack & Tooling

- **Runtime**: Node.js, TypeScript (strict mode, `noImplicitAny`, `strictNullChecks`)
- **Framework**: NestJS 11 with **Fastify** adapter (not Express)
- **ORM**: TypeORM with **PostgreSQL**
- **Auth**: `@nestjs/jwt` + `passport-jwt`, bcrypt for password hashing
- **Package manager**: `pnpm`
- **Testing**: Jest (unit `src/`) + Supertest (e2e `test/`)

---

## Environment Variables

All config is loaded via `@nestjs/config` from a `.env` file:

```
JWT_SECRET=
JWT_EXPIRES=
DB_HOST=
DB_PORT=
DB_USER=
DB_PASSWORD=
DB_NAME=
```

---

## Module Architecture

Each feature is a NestJS module. Never add logic directly to `app.module.ts`.

```
src/
  auth/          # JWT register/login, JwtStrategy, AuthGuard
  users/         # Profile CRUD, interest associations
  interests/     # Interest entity & listing
  projects/      # Project CRUD + recommendations (category.entity.ts lives here)
  investments/   # Investment CRUD
  admin/         # Admin-only views (users, investments)
  common/
    decorators/  # @Roles(), @CurrentUser()
    guards/      # RolesGuard
    enums/       # Role enum
```

---

## Entities (TypeORM)

| Entity | Key Fields |
|---|---|
| `User` | `id` (UUID), `email`, `password` (hashed), `role: Role` |
| `Interest` | `id`, `name` — ManyToMany ↔ User |
| `Category` | `id`, `name` — ManyToOne ← Project |  
| `Project` | `id`, `title`, `description`, `budget` — ManyToOne → Category, ManyToOne → User (owner) |
| `Investment` | `id`, `amount`, `date` — ManyToOne → User (investor), ManyToOne → Project |

- IDs are **UUIDs** (`@PrimaryGeneratedColumn('uuid')`).
- Passwords are **never** returned from the API — use `{ select: false }` on the `password` column or a response DTO.
- Use TypeORM `synchronize: true` only in development; never in production.

---

## Security Rules

- All routes are **protected by default** via a global `JwtAuthGuard`.
- Public routes (register, login, `GET /interests`) are decorated with `@Public()`.
- Role-based access is enforced with `@Roles(Role.entrepreneur)` + `RolesGuard`.
- Never expose password hashes in responses.
- Validate all incoming DTOs with `class-validator` + global `ValidationPipe`.
- Use `whitelist: true, forbidNonWhitelisted: true` on the `ValidationPipe`.

---

## Coding Conventions

- **One module per feature** — controller, service, entity, DTOs all live in the same folder.
- **DTOs** for every request body: `create-*.dto.ts`, `update-*.dto.ts`.
- Services throw `NotFoundException` / `ForbiddenException` / `UnauthorizedException` — never raw errors.
- Use `@InjectRepository(Entity)` for TypeORM repositories, never raw SQL.
- Ownership checks in services: verify `ownerId === req.user.id` before mutating.
- Return plain objects or entities — never TypeORM query builder internals.
- Async/await everywhere; no `.then()` chains.

---

## API Routes Summary

### Auth
| Method | Path | Access |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |

### Users
| Method | Path | Access |
|---|---|---|
| GET | `/users/profile` | Authenticated |
| PUT | `/users/profile` | Authenticated |
| POST | `/users/interests` | Authenticated |
| GET | `/users/interests` | Authenticated |
| GET | `/users` | Admin |
| DELETE | `/users/:id` | Admin |

### Interests
| Method | Path | Access |
|---|---|---|
| GET | `/interests` | Public |

### Projects
| Method | Path | Access |
|---|---|---|
| POST | `/projects` | Entrepreneur |
| GET | `/projects` | Authenticated |
| GET | `/projects/recommended` | Authenticated |
| GET | `/projects/:id` | Authenticated |
| PUT | `/projects/:id` | Owner (Entrepreneur) |
| DELETE | `/projects/:id` | Owner or Admin |

### Investments
| Method | Path | Access |
|---|---|---|
| POST | `/investments` | Investor |
| GET | `/investments` | Investor |
| GET | `/investments/project/:id` | Authenticated |
| DELETE | `/investments/:id` | Investor |

### Admin
| Method | Path | Access |
|---|---|---|
| GET | `/admin/users` | Admin |
| DELETE | `/admin/users/:id` | Admin |
| GET | `/admin/investments` | Admin |

---

## Common Pitfalls

- **Fastify** is required — do not use Express-specific APIs (`req.body` without pipes, etc.).
- `GET /projects/recommended` must be declared **before** `GET /projects/:id` in the controller to avoid route conflicts.
- `ManyToMany` relations (User ↔ Interest) require `eager: true` or explicit `relations` in queries.
- When seeding interests, use `INSERT IGNORE` or check existence to avoid duplicates.
- JWT payload should include `{ sub: user.id, role: user.role }` — extract with `@CurrentUser()` decorator.

---

## Build & Run
Use `pnpm` to install dependencies and run the application. Always test your changes to validate your implementation.

```bash
pnpm install
pnpm run start:dev      # watch mode
pnpm run build          # production build
pnpm run test           # unit tests
pnpm run test:e2e       # end-to-end tests
pnpm run lint           # ESLint + Prettier fix
```

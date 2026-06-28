# Jeevan Milan

A premium Indian matrimonial web application that helps families and individuals find life partners with grace, trust, and tradition.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/jeevan-milan run dev` — run the frontend (auto-assigned port)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string, `SESSION_SECRET` — JWT signing secret

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, wouter (routing), framer-motion, React Query
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Auth: JWT (jsonwebtoken) + bcryptjs password hashing
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — API contract (source of truth)
- `lib/db/src/schema/` — Drizzle schema (users, otps, sessions, successStories)
- `artifacts/api-server/src/routes/` — Express route handlers (auth, users, admin, successStories)
- `artifacts/api-server/src/lib/jwt.ts` — JWT sign/verify helpers
- `artifacts/api-server/src/middlewares/auth.ts` — requireAuth, requireAdmin middleware
- `artifacts/jeevan-milan/src/` — React frontend
- `artifacts/jeevan-milan/src/lib/auth.tsx` — AuthContext + useAuth hook
- `artifacts/jeevan-milan/src/pages/` — All pages (landing, auth, user, admin)

## Architecture decisions

- OpenAPI-first: all endpoints defined in `lib/api-spec/openapi.yaml`, hooks generated via Orval
- JWT stored in `localStorage` as `jm_token`; injected via `setAuthTokenGetter` in `main.tsx`
- `isAdmin` boolean on users table (no separate admin table) for simplicity
- Drizzle ORM chosen over Prisma for better TypeScript ergonomics in this monorepo setup
- Sessions table tracks active logins; cleared on logout and password reset

## Product

- Public landing page: hero, features, why choose us, success stories, FAQ, contact
- Authentication: register, login, forgot/reset password, email verification
- Profile search with filters: gender, age, religion, city
- Individual profile view
- User dashboard and editable profile
- Premium membership plans page
- Admin panel: separate login at `/admin/login`, dashboard with stats and user management

## Default credentials

- Admin: `admin@jeevanmilan.com` / `Admin@123`
- Sample user: `priya@example.com` / `Test@123` (and others in the DB)

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- `Phone` icon renamed to `PhoneCall` in lucide-react 0.545+
- Run `pnpm --filter @workspace/api-spec run codegen` after any OpenAPI spec change before touching the frontend
- The `isAdmin` flag must be set in the DB — there's no admin registration UI by design

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details

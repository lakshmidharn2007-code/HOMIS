# HOMIS

HOMIS stands for **HOspital Management and Information System**.

Production-oriented hospital management monorepo with one shared backend, one shared database, and five secure role-based web portals:

- Patient
- Nurse
- Doctor
- Pharmacy
- Receptionist

The platform is designed around JWT-based RBAC, auditable workflows, pharmacy fulfilment, secure payment orchestration, medical file management, and clean modular boundaries that can grow into a multi-hospital architecture later.

## Monorepo Layout

```text
apps/
  api/         Fastify REST API
  web/         React role-aware SPA
packages/
  auth/        JWT, RBAC, permission helpers
  config/      shared TS/Tailwind/eslint presets
  database/    Prisma schema, seeders, db client
  integrations/ payment, notifications, storage abstractions
  observability/ logger, metrics, tracing helpers
  sdk/         typed API client
  testing/     shared test helpers
  types/       domain contracts and enums
  ui/          shared frontend components
  validation/  shared Zod schemas
docs/
  architecture/
  api/
infra/
  docker/
  k8s/
```

## Quickstart

1. Copy env examples into `.env` files.
2. Start local dependencies with Docker Compose.
3. Install packages with `pnpm install`.
4. Run Prisma generate and migrations.
5. Seed demo data.
6. Start the API and web apps with `pnpm dev`.

## Core Principles

- Single source of truth in PostgreSQL
- Redis-backed refresh token and cache strategy
- RS256 JWT auth with role and scope claims
- Strict server-side field filtering
- Append-only audit logging for all write operations
- Payment amounts computed only on the server
- Private medical file access via short-lived signed URLs

## Documentation

- [Architecture Overview](./docs/architecture/overview.md)
- [ERD](./docs/architecture/erd.md)
- [RBAC Matrix](./docs/architecture/rbac-matrix.md)
- [Route Map](./docs/api/route-map.md)
- [Implementation Roadmap](./docs/architecture/implementation-roadmap.md)

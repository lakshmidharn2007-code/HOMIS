# Architecture Overview

## Decision Summary

- Monorepo: `pnpm` workspaces with Turborepo for consistent builds and isolated packages.
- Backend: Fastify + TypeScript for strong performance, schema-driven validation, and modular plugin registration.
- Database: PostgreSQL 15 via Prisma with UUID primary keys, soft-delete on business records, and append-only audit logs.
- Cache/session: Redis 7 for refresh tokens, login throttling state, idempotency keys, and selective catalog caching.
- Storage: S3-compatible object storage for private scans and reports, with 15-minute presigned URL delivery.
- Auth: RS256 JWT access tokens, refresh token rotation, optional TOTP for staff, and field-level policy filters.
- Frontend: one React 18 SPA with role-scoped route groups and shared design system.
- Integrations: provider abstractions for Razorpay/Stripe, SendGrid/Twilio, S3/MinIO, and DICOM-HL7 adapters.
- Observability: Pino logging, request correlation IDs, metrics hooks, Sentry integration seam, health/readiness endpoints.

## Bounded Contexts

- `auth`: login, logout, refresh, password reset, 2FA, session revocation
- `users`: staff account admin, role association, profile metadata
- `patients`: demographic profile, consents, linked identifiers
- `appointments`: scheduling, status history, doctor availability
- `consultations`: encounter record, doctor notes, outcome state
- `medical-history`: longitudinal patient history and diagnosis updates
- `vitals`: nurse-recorded vitals and supporting notes
- `test-orders`: lab and scan ordering and workflow progression
- `scans`: upload metadata, secure access, DICOM/HL7 adapter bridge
- `prescriptions`: doctor-created prescriptions and items
- `medications`: catalog, pricing, inventory, stock movements
- `medication-orders`: pharmacist fulfilment and billable line items
- `payments`: checkout creation, webhook handling, reconciliation
- `room-allotments`: admissions, room lifecycle, discharge closures
- `reports`: chart-ready aggregations and trend metrics
- `notifications`: transactional messaging orchestration
- `audit`: append-only audit trails and sensitive change events
- `dashboard`: role-specific overview projections

## Key Cross-Cutting Rules

- All write endpoints pass through audit capture.
- All responses pass through role-aware serializers where required.
- Clinical authoring rights belong only to doctors; nurses can add supportive notes and result updates.
- Pricing and payment totals are always server derived from persisted catalog/order state.
- Patient access is scoped to self-owned records only.
- Room, payment, and medication workflow transitions are validated on the backend.


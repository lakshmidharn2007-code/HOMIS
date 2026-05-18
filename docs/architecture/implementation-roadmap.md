# Implementation Roadmap

## Phase 1

- Establish monorepo structure, workspace config, package boundaries, and documentation baseline.
- Define Prisma schema, RBAC policy map, API route map, and portal route plan.
- Scaffold Fastify app and React SPA with shared domain packages.

## Phase 2

- Implement database package, migrations, seed strategy, auth module, JWT/refresh flow, and audit subsystem.
- Add request context, structured logging, error envelope, and health endpoints.

## Phase 3

- Deliver receptionist registration, appointment scheduling, patient dashboard, and patient billing/payment views.
- Add patient serializer rules and receptionist summary views.

## Phase 4

- Deliver nurse vitals workflows, doctor consultation workflows, prescriptions, and test ordering.
- Add doctor overview page, nurse task queue, and clinical trend APIs.

## Phase 5

- Deliver medication inventory, pharmacist queue, fulfilment flow, Razorpay checkout, webhook handling, and payment reconciliation seam.

## Phase 6

- Deliver reports, chart projections, secure file uploads, scan viewers, and result review flows.
- Finalize storage abstraction and DICOM/HL7 adapter seam.

## Phase 7

- Add tests across unit, integration, API, component, and end-to-end layers.
- Add CI/CD, Docker/Kubernetes manifests, OpenAPI docs, deployment guides, and production hardening polish.


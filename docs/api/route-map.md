# API Route Map

Base path: `/api/v1`

## Auth

- `POST /auth/login/patient`
- `POST /auth/login/staff`
- `POST /auth/refresh`
- `POST /auth/logout`
- `POST /auth/password-reset/request`
- `POST /auth/password-reset/confirm`
- `POST /auth/totp/setup`
- `POST /auth/totp/verify`
- `GET /auth/sessions`
- `DELETE /auth/sessions/:sessionId`

## Clinical and Operations

- `GET /patients`
- `POST /patients`
- `GET /patients/:patientId`
- `PATCH /patients/:patientId`
- `GET /patients/:patientId/timeline`
- `GET /appointments`
- `POST /appointments`
- `PATCH /appointments/:appointmentId/status`
- `POST /consultations`
- `PATCH /consultations/:consultationId`
- `GET /vitals`
- `POST /vitals`
- `POST /medical-history`
- `PATCH /medical-history/:entryId`
- `GET /test-orders`
- `POST /test-orders`
- `PATCH /test-orders/:testOrderId/status`
- `POST /test-orders/:testOrderId/results`
- `POST /scans/:testOrderId/upload`
- `GET /reports/patient/:patientId/trends`

## Pharmacy and Payments

- `GET /medications`
- `POST /medications`
- `PATCH /medications/:medicationId`
- `GET /prescriptions/queue`
- `POST /prescriptions`
- `POST /medication-orders/from-prescription/:prescriptionId`
- `GET /medication-orders`
- `POST /payments/checkout/:orderId`
- `POST /payments/webhooks/razorpay`
- `GET /payments`

## Facility and Governance

- `GET /room-allotments`
- `POST /room-allotments`
- `PATCH /room-allotments/:roomAllotmentId/close`
- `GET /dashboard/:role`
- `GET /audit`
- `GET /health/live`
- `GET /health/ready`


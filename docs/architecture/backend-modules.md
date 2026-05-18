# Backend Module Boundaries

- `auth`: authentication, session lifecycle, password reset, 2FA, lockouts
- `users`: user account administration and staff directory operations
- `patients`: registration, profile maintenance, patient summary projections
- `appointments`: scheduling, slot validation, appointment state history
- `consultations`: encounter lifecycle and doctor-authored notes
- `vitals`: nurse data entry and patient trend source capture
- `medical-history`: longitudinal clinical history and diagnosis updates
- `test-orders`: doctor-created orders and nurse-driven result progression
- `scans`: upload metadata, presigned access, future DICOM adapter
- `prescriptions`: doctor-authored medication plans
- `medications`: pharmacy catalogue, pricing, inventory, stock movements
- `medication-orders`: pharmacist fulfilment, line-item snapshots, billable totals
- `payments`: hosted checkout sessions, webhook ingestion, reconciliation
- `room-allotments`: admissions, room/bed lifecycle, discharge closure
- `reports`: trend aggregation and graph-ready projections
- `notifications`: email/SMS dispatch orchestration
- `audit`: append-only event log, sensitive change event querying
- `dashboard`: role-specific operational KPIs and queues


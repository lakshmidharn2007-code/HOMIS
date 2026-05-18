# RBAC Matrix

## Roles

- `PATIENT`
- `NURSE`
- `DOCTOR`
- `PHARMACIST`
- `RECEPTIONIST`
- `SUPER_ADMIN`

## Resource Summary

| Resource | Patient | Nurse | Doctor | Pharmacist | Receptionist | Super Admin |
| --- | --- | --- | --- | --- | --- | --- |
| Patients | self-read | read-limited | read-clinical | read-limited | create/update/read-limited | full |
| Appointments | self-read | read | create/read/update | read | create/read/update | full |
| Vitals | self-read | create/read/update-own-note | create/read | none | read-summary | full |
| Medical History | self-read-limited | read | create/read/update | none | read-summary | full |
| Consultations | self-read-summary | read | create/read/update | read-summary | read-summary | full |
| Prescriptions | self-read | none | create/read/update | read-fulfilment | read-summary | full |
| Medications | read | none | read | create/read/update | read | full |
| Medication Orders | self-read | none | read | create/read/update-status | read-summary | full |
| Payments | self-read/create-checkout | none | read-summary | read-status | read-summary | full |
| Tests/Scans | self-read | update-status/upload-results | create/read/update-review | none | read-summary | full |
| Room Allotments | self-read | read | read | none | create/read/update/close | full |
| Audit | none | none | none | none | none | full |

## Enforcement Notes

- Field-level masking applies to demographics, diagnosis details, pricing internals, and sensitive auth/session data.
- Patient access is always ownership-scoped.
- Staff roles use role + resource + action + field rules.
- Serializer filtering is mandatory for all clinical and finance responses.


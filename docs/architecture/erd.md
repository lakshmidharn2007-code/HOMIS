# ERD

```mermaid
erDiagram
  UserAccount ||--o| Patient : "auth for"
  UserAccount ||--o| Doctor : "auth for"
  UserAccount ||--o| Nurse : "auth for"
  UserAccount ||--o| Pharmacist : "auth for"
  UserAccount ||--o| Receptionist : "auth for"
  Patient ||--o{ Appointment : "has"
  Doctor ||--o{ Appointment : "scheduled with"
  Appointment ||--o| Consultation : "creates"
  Consultation ||--o{ Prescription : "issues"
  Prescription ||--o{ PrescriptionItem : "contains"
  Medication ||--o{ PrescriptionItem : "referenced by"
  Prescription ||--o{ MedicationOrder : "fulfilled as"
  Patient ||--o{ VitalSign : "has"
  Patient ||--o{ MedicalHistory : "has"
  Consultation ||--o{ TestOrder : "orders"
  TestOrder ||--o{ LabResult : "produces"
  TestOrder ||--o{ Scan : "produces"
  Medication ||--o{ MedicationStockMovement : "tracks"
  Patient ||--o{ RoomAllotment : "assigned"
  MedicationOrder ||--o{ PaymentTransaction : "paid by"
  UserAccount ||--o{ AuditLog : "acts in"
  Patient ||--o{ ConsentRecord : "grants"
```


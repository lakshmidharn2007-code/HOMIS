# Sequence Diagrams

## Authentication

```mermaid
sequenceDiagram
  participant Client
  participant API
  participant DB
  Client->>API: POST /auth/login/staff
  API->>DB: Find user account
  DB-->>API: User + password hash
  API-->>Client: Access token + session context
```

## Appointment Flow

```mermaid
sequenceDiagram
  participant Receptionist
  participant API
  participant DB
  Receptionist->>API: POST /patients
  API->>DB: Create user account + patient
  Receptionist->>API: POST /appointments
  API->>DB: Create appointment + status history
  API-->>Receptionist: Patient credentials + appointment confirmation
```

## Payment Flow

```mermaid
sequenceDiagram
  participant Pharmacist
  participant API
  participant Razorpay
  participant Patient
  Pharmacist->>API: Create medication order from prescription
  Patient->>API: Request checkout
  API->>Razorpay: Create hosted order
  Razorpay-->>Patient: Hosted checkout
  Razorpay->>API: Signed webhook
  API-->>Patient: Payment status updated
```


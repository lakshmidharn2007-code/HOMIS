import type { Action, Resource, Role } from "@hospital/types";

type ScopeRule = "self" | "assigned" | "department" | "all" | "summary";

export interface PermissionPolicy {
  role: Role;
  resource: Resource;
  actions: Action[];
  fields: string[];
  scope: ScopeRule;
}

export const permissionPolicies: PermissionPolicy[] = [
  {
    role: "PATIENT",
    resource: "patients",
    actions: ["read"],
    fields: ["id", "patientId", "firstName", "lastName", "dateOfBirth", "gender", "bloodGroup", "phone", "email"],
    scope: "self"
  },
  {
    role: "PATIENT",
    resource: "appointments",
    actions: ["read", "list"],
    fields: ["id", "patientId", "doctorName", "scheduledAt", "status", "department"],
    scope: "self"
  },
  {
    role: "PATIENT",
    resource: "vitals",
    actions: ["read", "list"],
    fields: ["id", "recordedAt", "temperature", "bloodPressureSystolic", "bloodPressureDiastolic", "heartRate", "weightKg", "heightCm", "spo2Percent"],
    scope: "self"
  },
  {
    role: "PATIENT",
    resource: "medicalHistory",
    actions: ["read", "list"],
    fields: ["id", "title", "summary", "diagnosisCode", "recordedAt", "doctorName"],
    scope: "self"
  },
  {
    role: "PATIENT",
    resource: "prescriptions",
    actions: ["read", "list"],
    fields: ["id", "status", "issuedAt", "doctorName", "items"],
    scope: "self"
  },
  {
    role: "PATIENT",
    resource: "medicationOrders",
    actions: ["read", "list"],
    fields: ["id", "status", "totalAmount", "paymentStatus", "createdAt", "items"],
    scope: "self"
  },
  {
    role: "PATIENT",
    resource: "payments",
    actions: ["read", "list", "checkout"],
    fields: ["id", "status", "provider", "providerPaymentId", "amount", "currency", "createdAt"],
    scope: "self"
  },
  {
    role: "PATIENT",
    resource: "testOrders",
    actions: ["read", "list"],
    fields: ["id", "type", "name", "status", "resultNotes", "orderedAt", "reviewedAt"],
    scope: "self"
  },
  {
    role: "PATIENT",
    resource: "scans",
    actions: ["read", "list"],
    fields: ["id", "scanType", "modality", "notes", "uploadedAt", "signedUrl"],
    scope: "self"
  },
  {
    role: "PATIENT",
    resource: "roomAllotments",
    actions: ["read", "list"],
    fields: ["id", "roomNumber", "bedNumber", "wardName", "status", "admittedAt", "dischargedAt"],
    scope: "self"
  },
  {
    role: "PATIENT",
    resource: "reports",
    actions: ["read", "list"],
    fields: ["metric", "value", "unit", "recordedAt", "sourceType"],
    scope: "self"
  },
  {
    role: "PATIENT",
    resource: "files",
    actions: ["read"],
    fields: ["id", "fileType", "fileName", "mimeType", "uploadedAt"],
    scope: "self"
  },
  {
    role: "NURSE",
    resource: "patients",
    actions: ["read", "list"],
    fields: ["id", "patientId", "firstName", "lastName", "age", "gender", "department", "admissionStatus"],
    scope: "all"
  },
  {
    role: "NURSE",
    resource: "vitals",
    actions: ["create", "read", "list", "update"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "NURSE",
    resource: "testOrders",
    actions: ["read", "list", "update", "upload"],
    fields: ["id", "patientId", "type", "status", "resultNotes", "orderedAt", "requestedByDoctorName"],
    scope: "all"
  },
  {
    role: "NURSE",
    resource: "scans",
    actions: ["read", "list", "upload"],
    fields: ["id", "patientId", "type", "status", "uploadedAt", "notes"],
    scope: "all"
  },
  {
    role: "DOCTOR",
    resource: "vitals",
    actions: ["read", "list"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "DOCTOR",
    resource: "patients",
    actions: ["read", "list"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "DOCTOR",
    resource: "consultations",
    actions: ["create", "read", "update", "list"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "DOCTOR",
    resource: "medicalHistory",
    actions: ["create", "read", "update", "list"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "DOCTOR",
    resource: "testOrders",
    actions: ["create", "read", "update", "list", "review"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "DOCTOR",
    resource: "prescriptions",
    actions: ["create", "read", "update", "list"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "DOCTOR",
    resource: "scans",
    actions: ["read", "list", "review"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "DOCTOR",
    resource: "reports",
    actions: ["read", "list"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "DOCTOR",
    resource: "medications",
    actions: ["read", "list"],
    fields: ["id", "name", "sku", "dosageForm", "strength", "unitPrice", "stockQuantity"],
    scope: "all"
  },
  {
    role: "PHARMACIST",
    resource: "medications",
    actions: ["create", "read", "update", "list"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "PHARMACIST",
    resource: "prescriptions",
    actions: ["read", "list", "fulfil"],
    fields: ["id", "patientId", "status", "items", "issuedAt", "doctorName"],
    scope: "all"
  },
  {
    role: "PHARMACIST",
    resource: "medicationOrders",
    actions: ["create", "read", "update", "list", "fulfil"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "PHARMACIST",
    resource: "payments",
    actions: ["read", "list"],
    fields: ["id", "status", "amount", "currency", "providerPaymentId", "createdAt"],
    scope: "all"
  },
  {
    role: "RECEPTIONIST",
    resource: "patients",
    actions: ["create", "read", "update", "list"],
    fields: ["id", "patientId", "firstName", "lastName", "dateOfBirth", "gender", "phone", "email", "address", "emergencyContactName", "emergencyContactPhone"],
    scope: "all"
  },
  {
    role: "RECEPTIONIST",
    resource: "appointments",
    actions: ["create", "read", "update", "list"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "RECEPTIONIST",
    resource: "roomAllotments",
    actions: ["create", "read", "update", "list", "close"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "RECEPTIONIST",
    resource: "medicationOrders",
    actions: ["read", "list"],
    fields: ["id", "patientId", "status", "totalAmount", "createdAt", "updatedAt"],
    scope: "summary"
  },
  {
    role: "RECEPTIONIST",
    resource: "payments",
    actions: ["read", "list"],
    fields: ["id", "status", "provider", "amount", "currency", "createdAt"],
    scope: "summary"
  },
  {
    role: "RECEPTIONIST",
    resource: "medicalHistory",
    actions: ["read", "list"],
    fields: ["id", "patientId", "title", "summary", "createdAt"],
    scope: "summary"
  },
  {
    role: "RECEPTIONIST",
    resource: "dashboard",
    actions: ["read"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "SUPER_ADMIN",
    resource: "patients",
    actions: ["create", "read", "update", "delete", "list"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "SUPER_ADMIN",
    resource: "appointments",
    actions: ["create", "read", "update", "delete", "list"],
    fields: ["*"],
    scope: "all"
  },
  {
    role: "SUPER_ADMIN",
    resource: "audit",
    actions: ["read", "list"],
    fields: ["*"],
    scope: "all"
  }
];

export function getPoliciesForRole(role: Role): PermissionPolicy[] {
  return permissionPolicies.filter((policy) => policy.role === role);
}

export function canAccess(role: Role, resource: Resource, action: Action): boolean {
  return permissionPolicies.some(
    (policy) => policy.role === role && policy.resource === resource && policy.actions.includes(action)
  );
}

export function allowedFields(role: Role, resource: Resource): string[] {
  return permissionPolicies.find((policy) => policy.role === role && policy.resource === resource)?.fields ?? [];
}

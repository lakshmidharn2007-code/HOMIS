export const roles = [
  "PATIENT",
  "NURSE",
  "DOCTOR",
  "PHARMACIST",
  "RECEPTIONIST",
  "SUPER_ADMIN"
] as const;

export type Role = (typeof roles)[number];

export const resources = [
  "patients",
  "appointments",
  "consultations",
  "vitals",
  "medicalHistory",
  "testOrders",
  "scans",
  "prescriptions",
  "medications",
  "medicationOrders",
  "payments",
  "roomAllotments",
  "reports",
  "dashboard",
  "audit",
  "files"
] as const;

export type Resource = (typeof resources)[number];

export const actions = [
  "create",
  "read",
  "update",
  "delete",
  "list",
  "fulfil",
  "checkout",
  "upload",
  "review",
  "close"
] as const;

export type Action = (typeof actions)[number];

export interface AuthClaims {
  sub: string;
  sessionId: string;
  role: Role;
  accountType: "PATIENT" | "STAFF";
  patientId?: string;
  staffProfileId?: string;
  email?: string;
  permissionsVersion: number;
}

export interface ApiEnvelope<T> {
  data: T;
  meta: {
    requestId: string;
    timestamp: string;
  };
}

export interface ApiErrorEnvelope {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  meta: {
    requestId: string;
    timestamp: string;
  };
}

export interface PaginationQuery {
  page?: number;
  pageSize?: number;
  cursor?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  search?: string;
}

export interface PageMeta {
  page: number;
  pageSize: number;
  total: number;
}


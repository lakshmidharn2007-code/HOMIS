import { z } from "zod";

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().optional(),
  sortBy: z.string().trim().optional(),
  sortOrder: z.enum(["asc", "desc"]).optional()
});

export const patientRegistrationSchema = z.object({
  firstName: z.string().trim().min(2).max(100),
  lastName: z.string().trim().min(2).max(100),
  dateOfBirth: z.string().date(),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]),
  phone: z.string().trim().min(10).max(20),
  email: z.string().email().optional(),
  address: z.string().trim().min(5).max(255),
  bloodGroup: z.string().trim().min(1).max(10).optional(),
  emergencyContactName: z.string().trim().min(2).max(120),
  emergencyContactPhone: z.string().trim().min(10).max(20)
});

export const staffLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  totpCode: z.string().length(6).optional()
});

export const patientLoginSchema = z.object({
  patientId: z.string().trim().min(4).max(32),
  password: z.string().min(8)
});

export const appointmentCreateSchema = z.object({
  patientId: z.string().uuid(),
  doctorId: z.string().uuid(),
  scheduledAt: z.string().datetime(),
  reason: z.string().trim().min(3).max(255),
  appointmentType: z.enum(["OUTPATIENT", "FOLLOW_UP", "INPATIENT", "EMERGENCY"]).default("OUTPATIENT")
});

export const vitalCreateSchema = z.object({
  patientId: z.string().uuid(),
  appointmentId: z.string().uuid().optional(),
  temperatureC: z.number().min(30).max(45),
  bloodPressureSystolic: z.number().int().min(50).max(250),
  bloodPressureDiastolic: z.number().int().min(30).max(180),
  heartRate: z.number().int().min(20).max(250),
  respiratoryRate: z.number().int().min(5).max(80).optional(),
  weightKg: z.number().min(1).max(500),
  heightCm: z.number().min(20).max(300),
  spo2Percent: z.number().min(10).max(100),
  notes: z.string().trim().max(500).optional()
});

export const consultationCreateSchema = z.object({
  appointmentId: z.string().uuid(),
  patientId: z.string().uuid(),
  chiefComplaint: z.string().trim().min(3).max(500),
  subjectiveNotes: z.string().trim().min(3),
  objectiveNotes: z.string().trim().min(3),
  assessment: z.string().trim().min(3),
  plan: z.string().trim().min(3),
  followUpDate: z.string().datetime().optional()
});

export const medicationUpsertSchema = z.object({
  name: z.string().trim().min(2).max(120),
  genericName: z.string().trim().min(2).max(120).optional(),
  sku: z.string().trim().min(3).max(64),
  dosageForm: z.enum(["TABLET", "CAPSULE", "SYRUP", "INJECTION", "OINTMENT", "DROPS", "INHALER", "OTHER"]),
  strength: z.string().trim().min(1).max(64),
  batchNumber: z.string().trim().min(1).max(64).optional(),
  unitPrice: z.number().min(0),
  stockQuantity: z.number().int().min(0),
  reorderThreshold: z.number().int().min(0).default(10)
});

export const prescriptionCreateSchema = z.object({
  consultationId: z.string().uuid(),
  patientId: z.string().uuid(),
  items: z.array(
    z.object({
      medicationId: z.string().uuid(),
      dosage: z.string().trim().min(1).max(64),
      frequency: z.string().trim().min(1).max(64),
      durationDays: z.number().int().min(1).max(365),
      quantity: z.number().int().min(1).max(1000),
      instructions: z.string().trim().max(255).optional()
    })
  ).min(1)
});

export const medicalHistoryCreateSchema = z.object({
  patientId: z.string().uuid(),
  consultationId: z.string().uuid().optional(),
  title: z.string().trim().min(3).max(160),
  diagnosisCode: z.string().trim().max(64).optional(),
  summary: z.string().trim().min(3).max(2000),
  notes: z.string().trim().max(4000).optional()
});

export const testOrderCreateSchema = z.object({
  patientId: z.string().uuid(),
  consultationId: z.string().uuid(),
  type: z.enum(["LAB", "SCAN"]),
  name: z.string().trim().min(2).max(160),
  instructions: z.string().trim().max(1000).optional()
});

export const testOrderStatusUpdateSchema = z.object({
  status: z.enum(["SAMPLE_COLLECTED", "IN_PROGRESS", "RESULT_READY", "REVIEWED", "CANCELLED"]),
  resultNotes: z.string().trim().max(2000).optional()
});

export const labResultCreateSchema = z.object({
  metricName: z.string().trim().min(2).max(120),
  metricValue: z.number().optional(),
  metricUnit: z.string().trim().max(32).optional(),
  notes: z.string().trim().max(2000).optional()
});

export const scanUploadMetadataSchema = z.object({
  fileObjectId: z.string().uuid().optional(),
  scanType: z.string().trim().min(2).max(120),
  modality: z.string().trim().max(32).optional(),
  notes: z.string().trim().max(2000).optional()
});

export const roomAllotmentCreateSchema = z.object({
  patientId: z.string().uuid(),
  roomNumber: z.string().trim().min(1).max(32),
  bedNumber: z.string().trim().max(32).optional(),
  wardName: z.string().trim().max(120).optional(),
  notes: z.string().trim().max(1000).optional()
});

export const roomAllotmentCloseSchema = z.object({
  notes: z.string().trim().max(1000).optional()
});

export const paymentCheckoutSchema = z.object({
  orderId: z.string().uuid(),
  returnUrl: z.string().url().optional()
});

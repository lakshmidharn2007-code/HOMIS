import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";
import { vitalCreateSchema } from "@hospital/validation";

import { writeAuditLog } from "../../core/audit.js";
import { ValidationError } from "../../core/errors.js";
import { authenticateRequest } from "../../core/protect.js";
import { requireAccess } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";

export async function vitalRoutes(app: FastifyInstance): Promise<void> {
  app.get("/vitals", { preHandler: [authenticateRequest, requireAccess("vitals", "list")] }, async (request, reply) => {
    const vitals = await prisma.vitalSign.findMany({
      take: 50,
      orderBy: {
        recordedAt: "desc"
      }
    });
    sendOk(request, reply, vitals);
  });

  app.post("/vitals", { preHandler: [authenticateRequest, requireAccess("vitals", "create")] }, async (request, reply) => {
    const parsed = vitalCreateSchema.safeParse(request.body);
    if (!parsed.success) {
      throw new ValidationError("Invalid vital payload", parsed.error.flatten());
    }

    const nurse = await prisma.nurse.findFirst({
      where: {
        userAccountId: request.auth?.sub
      }
    });

    if (!nurse) {
      throw new ValidationError("Nurse profile not found");
    }

    const vital = await prisma.vitalSign.create({
      data: {
        patientId: parsed.data.patientId,
        nurseId: nurse.id,
        appointmentId: parsed.data.appointmentId,
        temperatureC: parsed.data.temperatureC,
        bloodPressureSystolic: parsed.data.bloodPressureSystolic,
        bloodPressureDiastolic: parsed.data.bloodPressureDiastolic,
        heartRate: parsed.data.heartRate,
        respiratoryRate: parsed.data.respiratoryRate,
        weightKg: parsed.data.weightKg,
        heightCm: parsed.data.heightCm,
        spo2Percent: parsed.data.spo2Percent,
        notes: parsed.data.notes
      }
    });

    await writeAuditLog({
      actorUserId: request.auth?.sub,
      actorRole: request.auth?.role,
      action: "CREATE",
      entityName: "VitalSign",
      entityId: vital.id,
      requestId: request.requestId,
      ipAddress: request.ip,
      newValues: vital
    });

    sendOk(request, reply, vital, 201);
  });
}


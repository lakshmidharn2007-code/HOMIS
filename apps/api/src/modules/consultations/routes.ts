import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";
import { consultationCreateSchema } from "@hospital/validation";

import { writeAuditLog } from "../../core/audit.js";
import { ValidationError } from "../../core/errors.js";
import { authenticateRequest } from "../../core/protect.js";
import { requireAccess } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";

export async function consultationRoutes(app: FastifyInstance): Promise<void> {
  app.post("/consultations", { preHandler: [authenticateRequest, requireAccess("consultations", "create")] }, async (request, reply) => {
    const parsed = consultationCreateSchema.safeParse(request.body);
    if (!parsed.success) {
      throw new ValidationError("Invalid consultation payload", parsed.error.flatten());
    }

    const doctor = await prisma.doctor.findFirst({
      where: {
        userAccountId: request.auth?.sub
      }
    });

    if (!doctor) {
      throw new ValidationError("Doctor profile not found");
    }

    const appointment = await prisma.appointment.findUnique({
      where: {
        id: parsed.data.appointmentId
      }
    });

    if (!appointment) {
      throw new ValidationError("Consultation requires an existing appointment");
    }

    const consultation = await prisma.consultation.create({
      data: {
        appointmentId: parsed.data.appointmentId,
        patientId: parsed.data.patientId,
        doctorId: doctor.id,
        chiefComplaint: parsed.data.chiefComplaint,
        subjectiveNotes: parsed.data.subjectiveNotes,
        objectiveNotes: parsed.data.objectiveNotes,
        assessment: parsed.data.assessment,
        plan: parsed.data.plan,
        followUpDate: parsed.data.followUpDate ? new Date(parsed.data.followUpDate) : undefined
      }
    });

    await writeAuditLog({
      actorUserId: request.auth?.sub,
      actorRole: request.auth?.role,
      action: "CREATE",
      entityName: "Consultation",
      entityId: consultation.id,
      requestId: request.requestId,
      ipAddress: request.ip,
      newValues: consultation
    });

    sendOk(request, reply, consultation, 201);
  });
}


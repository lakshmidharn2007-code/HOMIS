import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";
import { medicalHistoryCreateSchema } from "@hospital/validation";

import { writeAuditLog } from "../../core/audit.js";
import { ValidationError } from "../../core/errors.js";
import { authenticateRequest } from "../../core/protect.js";
import { enforceSelfPatientScope, requireAccess } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";

export async function medicalHistoryRoutes(app: FastifyInstance): Promise<void> {
  app.get(
    "/medical-history/patient/:patientId",
    { preHandler: [authenticateRequest, requireAccess("medicalHistory", "list")] },
    async (request, reply) => {
      const { patientId } = request.params as { patientId: string };
      enforceSelfPatientScope(request, patientId);

      const history = await prisma.medicalHistory.findMany({
        where: { patientId },
        orderBy: { createdAt: "desc" },
        include: { doctor: true }
      });

      sendOk(request, reply, history);
    }
  );

  app.post(
    "/medical-history",
    { preHandler: [authenticateRequest, requireAccess("medicalHistory", "create")] },
    async (request, reply) => {
      const parsed = medicalHistoryCreateSchema.safeParse(request.body);
      if (!parsed.success) {
        throw new ValidationError("Invalid medical history payload", parsed.error.flatten());
      }

      const doctor = await prisma.doctor.findFirst({
        where: { userAccountId: request.auth?.sub }
      });

      if (!doctor) {
        throw new ValidationError("Doctor profile not found");
      }

      const entry = await prisma.medicalHistory.create({
        data: {
          patientId: parsed.data.patientId,
          doctorId: doctor.id,
          consultationId: parsed.data.consultationId,
          title: parsed.data.title,
          diagnosisCode: parsed.data.diagnosisCode,
          summary: parsed.data.summary,
          notes: parsed.data.notes
        }
      });

      await writeAuditLog({
        actorUserId: request.auth?.sub,
        actorRole: request.auth?.role,
        action: "CREATE",
        entityName: "MedicalHistory",
        entityId: entry.id,
        requestId: request.requestId,
        ipAddress: request.ip,
        newValues: entry
      });

      sendOk(request, reply, entry, 201);
    }
  );
}


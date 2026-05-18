import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";
import { patientRegistrationSchema } from "@hospital/validation";

import { writeAuditLog } from "../../core/audit.js";
import { authenticateRequest } from "../../core/protect.js";
import { requireAccess, serializeForRole, serializeManyForRole } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";
import { ValidationError } from "../../core/errors.js";

function generatePatientCode(): string {
  const suffix = Math.floor(100000 + Math.random() * 900000);
  return `PAT${suffix}`;
}

export async function patientRoutes(app: FastifyInstance): Promise<void> {
  app.get("/patients", { preHandler: [authenticateRequest, requireAccess("patients", "list")] }, async (request, reply) => {
    const patients = await prisma.patient.findMany({
      take: 25,
      orderBy: {
        createdAt: "desc"
      }
    });

    sendOk(request, reply, serializeManyForRole(request, "patients", patients as unknown as Record<string, unknown>[]));
  });

  app.post("/patients", { preHandler: [authenticateRequest, requireAccess("patients", "create")] }, async (request, reply) => {
    const bcrypt = await import("bcrypt");
    const parsed = patientRegistrationSchema.safeParse(request.body);
    if (!parsed.success) {
      throw new ValidationError("Invalid patient registration payload", parsed.error.flatten());
    }

    const patientId = generatePatientCode();
    const temporaryPassword = `${parsed.data.firstName}@1234`;
    const passwordHash = await bcrypt.hash(temporaryPassword, 12);

    const patient = await prisma.$transaction(async (tx) => {
      const account = await tx.userAccount.create({
        data: {
          role: "PATIENT",
          accountType: "PATIENT",
          patientLoginId: patientId,
          passwordHash
        }
      });

      return tx.patient.create({
        data: {
          userAccountId: account.id,
          patientId,
          firstName: parsed.data.firstName,
          lastName: parsed.data.lastName,
          dateOfBirth: new Date(parsed.data.dateOfBirth),
          gender: parsed.data.gender,
          phone: parsed.data.phone,
          email: parsed.data.email,
          address: parsed.data.address,
          bloodGroup: parsed.data.bloodGroup,
          emergencyContactName: parsed.data.emergencyContactName,
          emergencyContactPhone: parsed.data.emergencyContactPhone
        }
      });
    });

    await writeAuditLog({
      actorUserId: request.auth?.sub,
      actorRole: request.auth?.role,
      action: "CREATE",
      entityName: "Patient",
      entityId: patient.id,
      requestId: request.requestId,
      ipAddress: request.ip,
      newValues: patient
    });

    sendOk(
      request,
      reply,
      {
        patient: serializeForRole(request, "patients", patient as unknown as Record<string, unknown>),
        credentials: {
          patientId,
          temporaryPassword
        }
      },
      201
    );
  });
}

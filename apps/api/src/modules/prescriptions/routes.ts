import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";
import { prescriptionCreateSchema } from "@hospital/validation";

import { writeAuditLog } from "../../core/audit.js";
import { ValidationError } from "../../core/errors.js";
import { authenticateRequest } from "../../core/protect.js";
import { requireAccess } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";

export async function prescriptionRoutes(app: FastifyInstance): Promise<void> {
  app.get("/prescriptions/queue", { preHandler: [authenticateRequest, requireAccess("prescriptions", "list")] }, async (request, reply) => {
    const prescriptions = await prisma.prescription.findMany({
      where: {
        status: {
          in: ["ISSUED", "PARTIALLY_FULFILLED"]
        }
      },
      include: {
        items: {
          include: {
            medication: true
          }
        },
        patient: true
      }
    });

    sendOk(request, reply, prescriptions);
  });

  app.post("/prescriptions", { preHandler: [authenticateRequest, requireAccess("prescriptions", "create")] }, async (request, reply) => {
    const parsed = prescriptionCreateSchema.safeParse(request.body);
    if (!parsed.success) {
      throw new ValidationError("Invalid prescription payload", parsed.error.flatten());
    }

    const doctor = await prisma.doctor.findFirst({
      where: {
        userAccountId: request.auth?.sub
      }
    });

    if (!doctor) {
      throw new ValidationError("Doctor profile not found");
    }

    const consultation = await prisma.consultation.findUnique({
      where: {
        id: parsed.data.consultationId
      }
    });

    if (!consultation) {
      throw new ValidationError("Prescription requires an existing consultation");
    }

    const medicationIds = parsed.data.items.map((item) => item.medicationId);
    const medications = await prisma.medication.findMany({
      where: {
        id: {
          in: medicationIds
        }
      }
    });

    const medicationMap = new Map(medications.map((medication) => [medication.id, medication]));

    const prescription = await prisma.prescription.create({
      data: {
        consultationId: parsed.data.consultationId,
        patientId: parsed.data.patientId,
        doctorId: doctor.id,
        status: "ISSUED",
        items: {
          createMany: {
            data: parsed.data.items.map((item) => {
            const medication = medicationMap.get(item.medicationId);
            if (!medication) {
              throw new ValidationError(`Medication ${item.medicationId} not found`);
            }

            return {
              medicationId: item.medicationId,
              dosage: item.dosage,
              frequency: item.frequency,
              durationDays: item.durationDays,
              quantity: item.quantity,
              instructions: item.instructions,
              unitPriceSnapshot: medication.unitPrice
            };
            })
          }
        }
      },
      include: {
        items: true
      }
    });

    await writeAuditLog({
      actorUserId: request.auth?.sub,
      actorRole: request.auth?.role,
      action: "CREATE",
      entityName: "Prescription",
      entityId: prescription.id,
      requestId: request.requestId,
      ipAddress: request.ip,
      newValues: prescription
    });

    sendOk(request, reply, prescription, 201);
  });
}

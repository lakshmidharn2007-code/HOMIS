import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";
import { medicationUpsertSchema } from "@hospital/validation";

import { writeAuditLog } from "../../core/audit.js";
import { ValidationError } from "../../core/errors.js";
import { authenticateRequest } from "../../core/protect.js";
import { requireAccess } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";

export async function medicationRoutes(app: FastifyInstance): Promise<void> {
  app.get("/medications", { preHandler: [authenticateRequest, requireAccess("medications", "list")] }, async (request, reply) => {
    const medications = await prisma.medication.findMany({
      take: 100,
      orderBy: {
        name: "asc"
      }
    });
    sendOk(request, reply, medications);
  });

  app.post("/medications", { preHandler: [authenticateRequest, requireAccess("medications", "create")] }, async (request, reply) => {
    const parsed = medicationUpsertSchema.safeParse(request.body);
    if (!parsed.success) {
      throw new ValidationError("Invalid medication payload", parsed.error.flatten());
    }

    const medication = await prisma.medication.create({
      data: parsed.data
    });

    await writeAuditLog({
      actorUserId: request.auth?.sub,
      actorRole: request.auth?.role,
      action: "CREATE",
      entityName: "Medication",
      entityId: medication.id,
      requestId: request.requestId,
      ipAddress: request.ip,
      newValues: medication
    });

    sendOk(request, reply, medication, 201);
  });
}


import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";
import { roomAllotmentCloseSchema, roomAllotmentCreateSchema } from "@hospital/validation";

import { writeAuditLog } from "../../core/audit.js";
import { ValidationError } from "../../core/errors.js";
import { authenticateRequest } from "../../core/protect.js";
import { enforceSelfPatientScope, requireAccess } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";

export async function roomAllotmentRoutes(app: FastifyInstance): Promise<void> {
  app.get(
    "/room-allotments/patient/:patientId",
    { preHandler: [authenticateRequest, requireAccess("roomAllotments", "read")] },
    async (request, reply) => {
      const { patientId } = request.params as { patientId: string };
      enforceSelfPatientScope(request, patientId);

      const allotments = await prisma.roomAllotment.findMany({
        where: { patientId },
        orderBy: { admittedAt: "desc" }
      });

      sendOk(request, reply, allotments);
    }
  );

  app.post(
    "/room-allotments",
    { preHandler: [authenticateRequest, requireAccess("roomAllotments", "create")] },
    async (request, reply) => {
      const parsed = roomAllotmentCreateSchema.safeParse(request.body);
      if (!parsed.success) {
        throw new ValidationError("Invalid room allotment payload", parsed.error.flatten());
      }

      const receptionist = await prisma.receptionist.findFirst({
        where: { userAccountId: request.auth?.sub }
      });

      const allotment = await prisma.roomAllotment.create({
        data: {
          patientId: parsed.data.patientId,
          receptionistId: receptionist?.id,
          roomNumber: parsed.data.roomNumber,
          bedNumber: parsed.data.bedNumber,
          wardName: parsed.data.wardName,
          notes: parsed.data.notes,
          status: "OCCUPIED"
        }
      });

      await writeAuditLog({
        actorUserId: request.auth?.sub,
        actorRole: request.auth?.role,
        action: "CREATE",
        entityName: "RoomAllotment",
        entityId: allotment.id,
        requestId: request.requestId,
        ipAddress: request.ip,
        newValues: allotment
      });

      sendOk(request, reply, allotment, 201);
    }
  );

  app.patch(
    "/room-allotments/:roomAllotmentId/close",
    { preHandler: [authenticateRequest, requireAccess("roomAllotments", "close")] },
    async (request, reply) => {
      const { roomAllotmentId } = request.params as { roomAllotmentId: string };
      const parsed = roomAllotmentCloseSchema.safeParse(request.body);
      if (!parsed.success) {
        throw new ValidationError("Invalid room closure payload", parsed.error.flatten());
      }

      const current = await prisma.roomAllotment.findUnique({ where: { id: roomAllotmentId } });
      if (!current) {
        throw new ValidationError("Room allotment not found");
      }

      const allotment = await prisma.roomAllotment.update({
        where: { id: roomAllotmentId },
        data: {
          status: "CLOSED",
          dischargedAt: new Date(),
          notes: parsed.data.notes ?? current.notes
        }
      });

      await writeAuditLog({
        actorUserId: request.auth?.sub,
        actorRole: request.auth?.role,
        action: "STATUS_CHANGE",
        entityName: "RoomAllotment",
        entityId: allotment.id,
        requestId: request.requestId,
        ipAddress: request.ip,
        oldValues: current,
        newValues: allotment
      });

      sendOk(request, reply, allotment);
    }
  );
}


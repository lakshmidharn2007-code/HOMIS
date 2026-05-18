import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";
import { appointmentCreateSchema } from "@hospital/validation";

import { writeAuditLog } from "../../core/audit.js";
import { ValidationError } from "../../core/errors.js";
import { authenticateRequest } from "../../core/protect.js";
import { requireAccess } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";

export async function appointmentRoutes(app: FastifyInstance): Promise<void> {
  app.get("/appointments", { preHandler: [authenticateRequest, requireAccess("appointments", "list")] }, async (request, reply) => {
    const appointments = await prisma.appointment.findMany({
      take: 25,
      orderBy: {
        scheduledAt: "asc"
      },
      include: {
        patient: true,
        doctor: true
      }
    });

    sendOk(request, reply, appointments);
  });

  app.post("/appointments", { preHandler: [authenticateRequest, requireAccess("appointments", "create")] }, async (request, reply) => {
    const parsed = appointmentCreateSchema.safeParse(request.body);
    if (!parsed.success) {
      throw new ValidationError("Invalid appointment payload", parsed.error.flatten());
    }

    const appointment = await prisma.appointment.create({
      data: {
        patientId: parsed.data.patientId,
        doctorId: parsed.data.doctorId,
        scheduledAt: new Date(parsed.data.scheduledAt),
        reason: parsed.data.reason,
        appointmentType: parsed.data.appointmentType
      }
    });

    await prisma.appointmentStatusHistory.create({
      data: {
        appointmentId: appointment.id,
        newStatus: appointment.status,
        changedById: request.auth?.sub
      }
    });

    await writeAuditLog({
      actorUserId: request.auth?.sub,
      actorRole: request.auth?.role,
      action: "CREATE",
      entityName: "Appointment",
      entityId: appointment.id,
      requestId: request.requestId,
      ipAddress: request.ip,
      newValues: appointment
    });

    sendOk(request, reply, appointment, 201);
  });
}


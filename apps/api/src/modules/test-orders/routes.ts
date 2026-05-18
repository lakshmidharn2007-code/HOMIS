import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";
import { labResultCreateSchema, testOrderCreateSchema, testOrderStatusUpdateSchema } from "@hospital/validation";

import { writeAuditLog } from "../../core/audit.js";
import { ValidationError } from "../../core/errors.js";
import { authenticateRequest } from "../../core/protect.js";
import { enforceSelfPatientScope, requireAccess } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";

export async function testOrderRoutes(app: FastifyInstance): Promise<void> {
  app.get(
    "/test-orders/patient/:patientId",
    { preHandler: [authenticateRequest, requireAccess("testOrders", "list")] },
    async (request, reply) => {
      const { patientId } = request.params as { patientId: string };
      enforceSelfPatientScope(request, patientId);

      const orders = await prisma.testOrder.findMany({
        where: { patientId },
        orderBy: { orderedAt: "desc" },
        include: { labResults: true, scans: true }
      });

      sendOk(request, reply, orders);
    }
  );

  app.post(
    "/test-orders",
    { preHandler: [authenticateRequest, requireAccess("testOrders", "create")] },
    async (request, reply) => {
      const parsed = testOrderCreateSchema.safeParse(request.body);
      if (!parsed.success) {
        throw new ValidationError("Invalid test order payload", parsed.error.flatten());
      }

      const doctor = await prisma.doctor.findFirst({
        where: { userAccountId: request.auth?.sub }
      });

      if (!doctor) {
        throw new ValidationError("Doctor profile not found");
      }

      const consultation = await prisma.consultation.findUnique({
        where: { id: parsed.data.consultationId }
      });

      if (!consultation) {
        throw new ValidationError("Test orders require an existing consultation");
      }

      const order = await prisma.testOrder.create({
        data: {
          patientId: parsed.data.patientId,
          consultationId: parsed.data.consultationId,
          orderedByDoctorId: doctor.id,
          type: parsed.data.type,
          name: parsed.data.name,
          instructions: parsed.data.instructions
        }
      });

      await writeAuditLog({
        actorUserId: request.auth?.sub,
        actorRole: request.auth?.role,
        action: "CREATE",
        entityName: "TestOrder",
        entityId: order.id,
        requestId: request.requestId,
        ipAddress: request.ip,
        newValues: order
      });

      sendOk(request, reply, order, 201);
    }
  );

  app.patch(
    "/test-orders/:testOrderId/status",
    { preHandler: [authenticateRequest, requireAccess("testOrders", "update")] },
    async (request, reply) => {
      const { testOrderId } = request.params as { testOrderId: string };
      const parsed = testOrderStatusUpdateSchema.safeParse(request.body);
      if (!parsed.success) {
        throw new ValidationError("Invalid test order status payload", parsed.error.flatten());
      }

      const current = await prisma.testOrder.findUnique({ where: { id: testOrderId } });
      if (!current) {
        throw new ValidationError("Test order not found");
      }

      const updated = await prisma.testOrder.update({
        where: { id: testOrderId },
        data: {
          status: parsed.data.status,
          resultNotes: parsed.data.resultNotes,
          reviewedAt: parsed.data.status === "REVIEWED" ? new Date() : undefined
        }
      });

      await writeAuditLog({
        actorUserId: request.auth?.sub,
        actorRole: request.auth?.role,
        action: "STATUS_CHANGE",
        entityName: "TestOrder",
        entityId: updated.id,
        requestId: request.requestId,
        ipAddress: request.ip,
        oldValues: current,
        newValues: updated
      });

      sendOk(request, reply, updated);
    }
  );

  app.post(
    "/test-orders/:testOrderId/results",
    { preHandler: [authenticateRequest, requireAccess("testOrders", "upload")] },
    async (request, reply) => {
      const { testOrderId } = request.params as { testOrderId: string };
      const parsed = labResultCreateSchema.safeParse(request.body);
      if (!parsed.success) {
        throw new ValidationError("Invalid lab result payload", parsed.error.flatten());
      }

      const nurse = await prisma.nurse.findFirst({
        where: { userAccountId: request.auth?.sub }
      });

      if (!nurse) {
        throw new ValidationError("Nurse profile not found");
      }

      const order = await prisma.testOrder.findUnique({ where: { id: testOrderId } });
      if (!order || order.type !== "LAB") {
        throw new ValidationError("Lab results can only be attached to lab test orders");
      }

      const result = await prisma.labResult.create({
        data: {
          testOrderId,
          uploadedByNurseId: nurse.id,
          metricName: parsed.data.metricName,
          metricValue: parsed.data.metricValue,
          metricUnit: parsed.data.metricUnit,
          notes: parsed.data.notes
        }
      });

      await writeAuditLog({
        actorUserId: request.auth?.sub,
        actorRole: request.auth?.role,
        action: "CREATE",
        entityName: "LabResult",
        entityId: result.id,
        requestId: request.requestId,
        ipAddress: request.ip,
        newValues: result
      });

      sendOk(request, reply, result, 201);
    }
  );
}


import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";

import { writeAuditLog } from "../../core/audit.js";
import { ValidationError } from "../../core/errors.js";
import { authenticateRequest } from "../../core/protect.js";
import { requireAccess } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";
import { calculateMedicationOrderTotals } from "./pricing.js";

export async function medicationOrderRoutes(app: FastifyInstance): Promise<void> {
  app.get("/medication-orders", { preHandler: [authenticateRequest, requireAccess("medicationOrders", "list")] }, async (request, reply) => {
    const orders = await prisma.medicationOrder.findMany({
      take: 50,
      orderBy: {
        createdAt: "desc"
      },
      include: {
        items: true,
        payments: true
      }
    });
    sendOk(request, reply, orders);
  });

  app.post(
    "/medication-orders/from-prescription/:prescriptionId",
    { preHandler: [authenticateRequest, requireAccess("medicationOrders", "create")] },
    async (request, reply) => {
      const prescriptionId = (request.params as { prescriptionId: string }).prescriptionId;

      const pharmacist = await prisma.pharmacist.findFirst({
        where: {
          userAccountId: request.auth?.sub
        }
      });

      if (!pharmacist) {
        throw new ValidationError("Pharmacist profile not found");
      }

      const prescription = await prisma.prescription.findUnique({
        where: {
          id: prescriptionId
        },
        include: {
          items: true
        }
      });

      if (!prescription) {
        throw new ValidationError("Prescription not found");
      }

      const { subtotalAmount, taxAmount, totalAmount } = calculateMedicationOrderTotals(
        prescription.items.map((item) => ({
          quantity: item.quantity,
          unitPrice: Number(item.unitPriceSnapshot)
        }))
      );

      const order = await prisma.medicationOrder.create({
        data: {
          patientId: prescription.patientId,
          prescriptionId: prescription.id,
          pharmacistId: pharmacist.id,
          status: "READY_FOR_PAYMENT",
          subtotalAmount,
          taxAmount,
          totalAmount,
          items: {
            create: prescription.items.map((item) => ({
              medicationId: item.medicationId,
              quantity: item.quantity,
              unitPrice: item.unitPriceSnapshot,
              lineTotal: Number(item.unitPriceSnapshot) * item.quantity
            }))
          }
        },
        include: {
          items: true
        }
      });

      await prisma.prescription.update({
        where: {
          id: prescription.id
        },
        data: {
          status: "FULFILLED"
        }
      });

      await writeAuditLog({
        actorUserId: request.auth?.sub,
        actorRole: request.auth?.role,
        action: "CREATE",
        entityName: "MedicationOrder",
        entityId: order.id,
        requestId: request.requestId,
        ipAddress: request.ip,
        newValues: order
      });

      sendOk(request, reply, order, 201);
    }
  );
}

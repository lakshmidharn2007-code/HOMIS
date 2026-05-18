import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";

import { authenticateRequest } from "../../core/protect.js";
import { sendOk } from "../../core/response.js";

export async function dashboardRoutes(app: FastifyInstance): Promise<void> {
  app.get("/dashboard/:role", { preHandler: [authenticateRequest] }, async (request, reply) => {
    const role = (request.params as { role: string }).role;

    const [appointmentsToday, pendingOrders, lowStock, roomOccupancy] = await Promise.all([
      prisma.appointment.count(),
      prisma.medicationOrder.count({
        where: {
          status: "READY_FOR_PAYMENT"
        }
      }),
      prisma.medication.count({
        where: {
          stockQuantity: {
            lte: 10
          }
        }
      }),
      prisma.roomAllotment.count({
        where: {
          status: {
            in: ["ALLOTTED", "OCCUPIED"]
          }
        }
      })
    ]);

    sendOk(request, reply, {
      role,
      widgets: {
        appointmentsToday,
        pendingOrders,
        lowStock,
        roomOccupancy
      }
    });
  });
}


import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";

import { authenticateRequest } from "../../core/protect.js";
import { enforceSelfPatientScope, requireAccess } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";

export async function reportRoutes(app: FastifyInstance): Promise<void> {
  app.get("/reports/patient/:patientId/trends", { preHandler: [authenticateRequest, requireAccess("reports", "read")] }, async (request, reply) => {
    const { patientId } = request.params as { patientId: string };
    enforceSelfPatientScope(request, patientId);

    const metrics = await prisma.reportMetric.findMany({
      where: {
        patientId
      },
      orderBy: {
        recordedAt: "asc"
      }
    });

    sendOk(request, reply, metrics);
  });
}


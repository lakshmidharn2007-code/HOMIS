import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";

import { authenticateRequest } from "../../core/protect.js";
import { requireAccess } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";

export async function auditRoutes(app: FastifyInstance): Promise<void> {
  app.get("/audit", { preHandler: [authenticateRequest, requireAccess("audit", "list")] }, async (request, reply) => {
    const logs = await prisma.auditLog.findMany({
      take: 100,
      orderBy: {
        createdAt: "desc"
      }
    });

    sendOk(request, reply, logs);
  });
}


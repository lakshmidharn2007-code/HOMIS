import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";
import { S3StorageProvider } from "@hospital/integrations";
import { scanUploadMetadataSchema } from "@hospital/validation";

import { writeAuditLog } from "../../core/audit.js";
import { ValidationError } from "../../core/errors.js";
import { authenticateRequest } from "../../core/protect.js";
import { enforceSelfPatientScope, requireAccess } from "../../core/rbac.js";
import { sendOk } from "../../core/response.js";

const storage = new S3StorageProvider();

export async function scanRoutes(app: FastifyInstance): Promise<void> {
  app.get(
    "/scans/patient/:patientId",
    { preHandler: [authenticateRequest, requireAccess("scans", "list")] },
    async (request, reply) => {
      const { patientId } = request.params as { patientId: string };
      enforceSelfPatientScope(request, patientId);

      const scans = await prisma.scan.findMany({
        where: { patientId },
        orderBy: { uploadedAt: "desc" },
        include: { fileObject: true }
      });

      const enriched = await Promise.all(
        scans.map(async (scan) => ({
          ...scan,
          signedUrl: scan.fileObject?.storageKey
            ? await storage.createPresignedReadUrl(scan.fileObject.storageKey, 15 * 60)
            : undefined
        }))
      );

      sendOk(request, reply, enriched);
    }
  );

  app.post(
    "/scans/:testOrderId/upload",
    { preHandler: [authenticateRequest, requireAccess("scans", "upload")] },
    async (request, reply) => {
      const { testOrderId } = request.params as { testOrderId: string };
      const parsed = scanUploadMetadataSchema.safeParse(request.body);
      if (!parsed.success) {
        throw new ValidationError("Invalid scan upload metadata", parsed.error.flatten());
      }

      const nurse = await prisma.nurse.findFirst({
        where: { userAccountId: request.auth?.sub }
      });

      if (!nurse) {
        throw new ValidationError("Nurse profile not found");
      }

      const order = await prisma.testOrder.findUnique({ where: { id: testOrderId } });
      if (!order || order.type !== "SCAN") {
        throw new ValidationError("Scans can only be uploaded for existing scan orders");
      }

      const scan = await prisma.scan.create({
        data: {
          testOrderId,
          patientId: order.patientId,
          uploadedByNurseId: nurse.id,
          fileObjectId: parsed.data.fileObjectId,
          scanType: parsed.data.scanType,
          modality: parsed.data.modality,
          notes: parsed.data.notes
        }
      });

      await writeAuditLog({
        actorUserId: request.auth?.sub,
        actorRole: request.auth?.role,
        action: "CREATE",
        entityName: "Scan",
        entityId: scan.id,
        requestId: request.requestId,
        ipAddress: request.ip,
        newValues: scan
      });

      sendOk(request, reply, scan, 201);
    }
  );
}


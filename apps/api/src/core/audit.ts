import { prisma } from "@hospital/database";
import type { Role } from "@hospital/types";

export async function writeAuditLog(input: {
  actorUserId?: string | undefined;
  actorRole?: Role | undefined;
  action: "CREATE" | "UPDATE" | "DELETE" | "STATUS_CHANGE" | "LOGIN" | "LOGOUT" | "PASSWORD_RESET" | "PAYMENT_EVENT";
  entityName: string;
  entityId: string;
  requestId?: string | undefined;
  ipAddress?: string | undefined;
  oldValues?: unknown;
  newValues?: unknown;
}): Promise<void> {
  await prisma.auditLog.create({
    data: {
      actorUserId: input.actorUserId,
      actorRole: input.actorRole,
      action: input.action,
      entityName: input.entityName,
      entityId: input.entityId,
      requestId: input.requestId,
      ipAddress: input.ipAddress,
      oldValues: (input.oldValues as object | undefined) ?? undefined,
      newValues: (input.newValues as object | undefined) ?? undefined
    }
  });
}

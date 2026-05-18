import { randomUUID } from "node:crypto";

import type { FastifyInstance } from "fastify";

import { prisma } from "@hospital/database";
import { patientLoginSchema, staffLoginSchema } from "@hospital/validation";

import { signAccessToken } from "../../core/auth.js";
import { writeAuditLog } from "../../core/audit.js";
import { ValidationError } from "../../core/errors.js";
import { sendOk } from "../../core/response.js";

export async function authRoutes(app: FastifyInstance): Promise<void> {
  app.post("/auth/login/patient", async (request, reply) => {
    const bcrypt = await import("bcrypt");
    const parsed = patientLoginSchema.safeParse(request.body);
    if (!parsed.success) {
      throw new ValidationError("Invalid login payload", parsed.error.flatten());
    }

    const account = await prisma.userAccount.findUnique({
      where: {
        patientLoginId: parsed.data.patientId
      },
      include: {
        patient: true
      }
    });

    if (!account || !account.patient || !(await bcrypt.compare(parsed.data.password, account.passwordHash))) {
      throw new ValidationError("Invalid credentials");
    }

    const accessToken = await signAccessToken(
      {
        sub: account.id,
        sessionId: randomUUID(),
        role: account.role,
        accountType: account.accountType,
        patientId: account.patient.id,
        permissionsVersion: account.permissionsVersion
      },
      "2h"
    );

    await writeAuditLog({
      actorUserId: account.id,
      actorRole: account.role,
      action: "LOGIN",
      entityName: "UserAccount",
      entityId: account.id,
      requestId: request.requestId,
      ipAddress: request.ip,
      newValues: { accountType: "PATIENT" }
    });

    sendOk(request, reply, {
      accessToken,
      user: {
        id: account.id,
        role: account.role,
        patientId: account.patient.patientId,
        firstName: account.patient.firstName,
        lastName: account.patient.lastName
      }
    });
  });

  app.post("/auth/login/staff", async (request, reply) => {
    const bcrypt = await import("bcrypt");
    const parsed = staffLoginSchema.safeParse(request.body);
    if (!parsed.success) {
      throw new ValidationError("Invalid login payload", parsed.error.flatten());
    }

    const account = await prisma.userAccount.findUnique({
      where: {
        email: parsed.data.email
      }
    });

    if (!account || !(await bcrypt.compare(parsed.data.password, account.passwordHash))) {
      throw new ValidationError("Invalid credentials");
    }

    const accessToken = await signAccessToken(
      {
        sub: account.id,
        sessionId: randomUUID(),
        role: account.role,
        accountType: account.accountType,
        email: account.email ?? undefined,
        permissionsVersion: account.permissionsVersion
      },
      "8h"
    );

    await writeAuditLog({
      actorUserId: account.id,
      actorRole: account.role,
      action: "LOGIN",
      entityName: "UserAccount",
      entityId: account.id,
      requestId: request.requestId,
      ipAddress: request.ip,
      newValues: { accountType: "STAFF" }
    });

    sendOk(request, reply, {
      accessToken,
      user: {
        id: account.id,
        role: account.role,
        email: account.email
      }
    });
  });
}

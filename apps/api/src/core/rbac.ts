import type { FastifyReply, FastifyRequest } from "fastify";

import { allowedFields, canAccess, sanitizeRecord, sanitizeRecords } from "@hospital/auth";
import type { Action, Resource } from "@hospital/types";

import { ForbiddenError, UnauthorizedError } from "./errors.js";

export function requireAccess(resource: Resource, action: Action) {
  return async function accessGuard(request: FastifyRequest): Promise<void> {
    if (!request.auth) {
      throw new UnauthorizedError();
    }

    if (!canAccess(request.auth.role, resource, action)) {
      throw new ForbiddenError();
    }
  };
}

export function serializeForRole<T extends Record<string, unknown>>(
  request: FastifyRequest,
  resource: Resource,
  record: T
): Partial<T> {
  const role = request.auth?.role;
  return role ? sanitizeRecord(record, allowedFields(role, resource)) : {};
}

export function serializeManyForRole<T extends Record<string, unknown>>(
  request: FastifyRequest,
  resource: Resource,
  records: T[]
): Partial<T>[] {
  const role = request.auth?.role;
  return role ? sanitizeRecords(records, allowedFields(role, resource)) : [];
}

export function enforceSelfPatientScope(request: FastifyRequest, patientId: string): void {
  if (request.auth?.role === "PATIENT" && request.auth.patientId !== patientId) {
    throw new ForbiddenError("Patients can only access their own records");
  }
}

export function setNoStore(reply: FastifyReply): void {
  reply.header("Cache-Control", "no-store");
}


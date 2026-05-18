import type { FastifyReply, FastifyRequest } from "fastify";
import { randomUUID } from "node:crypto";

import { createRequestLogger } from "@hospital/observability";
import type { AuthClaims } from "@hospital/types";

declare module "fastify" {
  interface FastifyRequest {
    requestId: string;
    auth?: AuthClaims;
    requestLogger: ReturnType<typeof createRequestLogger>;
  }
}

export async function requestContextHook(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  request.requestId = request.headers["x-request-id"]?.toString() ?? randomUUID();
  request.requestLogger = createRequestLogger(request.requestId);
  reply.header("x-request-id", request.requestId);
}


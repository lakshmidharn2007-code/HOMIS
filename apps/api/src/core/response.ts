import type { FastifyReply, FastifyRequest } from "fastify";

export function sendOk<T>(request: FastifyRequest, reply: FastifyReply, data: T, statusCode = 200): void {
  reply.status(statusCode).send({
    data,
    meta: {
      requestId: request.requestId,
      timestamp: new Date().toISOString()
    }
  });
}


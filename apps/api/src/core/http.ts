import type { FastifyError, FastifyInstance, FastifyReply, FastifyRequest } from "fastify";

import { AppError } from "./errors.js";

export function registerErrorHandler(app: FastifyInstance): void {
  app.setErrorHandler((error: FastifyError | AppError, request: FastifyRequest, reply: FastifyReply) => {
    const statusCode = error instanceof AppError ? error.statusCode : 500;
    const code = error instanceof AppError ? error.code : "INTERNAL_SERVER_ERROR";
    const details = error instanceof AppError ? error.details : undefined;

    request.requestLogger.error({ err: error, requestId: request.requestId }, "request failed");

    reply.status(statusCode).send({
      error: {
        code,
        message: error.message,
        details
      },
      meta: {
        requestId: request.requestId,
        timestamp: new Date().toISOString()
      }
    });
  });
}


import type { FastifyRequest } from "fastify";

import { verifyAccessToken } from "./auth.js";
import { UnauthorizedError } from "./errors.js";

export async function authenticateRequest(request: FastifyRequest): Promise<void> {
  const header = request.headers.authorization;
  if (!header) {
    throw new UnauthorizedError();
  }

  const [, token] = header.split(" ");
  if (!token) {
    throw new UnauthorizedError("Malformed authorization header");
  }

  request.auth = await verifyAccessToken(token);
}


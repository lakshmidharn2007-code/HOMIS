import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import type { FastifyInstance } from "fastify";

import { env } from "./env.js";
import { requestContextHook } from "./request-context.js";

export async function registerCorePlugins(app: FastifyInstance): Promise<void> {
  await app.register(cors, {
    origin: [env.WEB_ORIGIN],
    credentials: true
  });

  await app.register(helmet, {
    global: true,
    contentSecurityPolicy: false
  });

  await app.register(rateLimit, {
    max: 100,
    timeWindow: "1 minute"
  });

  app.addHook("onRequest", requestContextHook);
}


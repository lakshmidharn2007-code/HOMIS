import { buildApp } from "./app.js";
import { env } from "./core/env.js";

const app = await buildApp();

await app.listen({
  port: env.PORT,
  host: "0.0.0.0"
});


import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().min(1).default("postgresql://postgres:postgres@localhost:5432/hospital"),
  REDIS_URL: z.string().min(1).default("redis://localhost:6379"),
  JWT_PRIVATE_KEY: z.string().min(1).default("DEV_GENERATE_KEYPAIR"),
  JWT_PUBLIC_KEY: z.string().min(1).default("DEV_GENERATE_KEYPAIR"),
  WEB_ORIGIN: z.string().url().default("http://localhost:5173"),
  RAZORPAY_WEBHOOK_SECRET: z.string().min(1).default("dev-webhook-secret")
});

export const env = envSchema.parse(process.env);

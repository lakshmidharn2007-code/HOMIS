import pino from "pino";

export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  redact: {
    paths: [
      "req.headers.authorization",
      "req.body.password",
      "req.body.token",
      "passwordHash",
      "totpSecretEncrypted"
    ],
    censor: "[REDACTED]"
  }
});

export function createRequestLogger(requestId: string) {
  return logger.child({ requestId });
}


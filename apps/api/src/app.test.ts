import { describe, expect, it } from "vitest";

import { buildApp } from "./app.js";

describe("health endpoints", () => {
  it("returns liveness status", async () => {
    const app = await buildApp();
    const response = await app.inject({
      method: "GET",
      url: "/api/v1/health/live"
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: "ok" });

    await app.close();
  });
});


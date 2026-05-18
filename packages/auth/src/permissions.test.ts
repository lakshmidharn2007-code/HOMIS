import { describe, expect, it } from "vitest";

import { allowedFields, canAccess } from "./permissions.js";

describe("RBAC permission policy", () => {
  it("prevents nurses from creating prescriptions", () => {
    expect(canAccess("NURSE", "prescriptions", "create")).toBe(false);
  });

  it("allows pharmacists to fulfil prescriptions without diagnosis access", () => {
    expect(canAccess("PHARMACIST", "prescriptions", "fulfil")).toBe(true);
    expect(canAccess("PHARMACIST", "medicalHistory", "update")).toBe(false);
  });

  it("limits patient fields for self profile responses", () => {
    expect(allowedFields("PATIENT", "patients")).toContain("patientId");
    expect(allowedFields("PATIENT", "patients")).not.toContain("passwordHash");
  });
});


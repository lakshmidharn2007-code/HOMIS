import { describe, expect, it } from "vitest";

import { calculateMedicationOrderTotals } from "./pricing.js";

describe("medication order pricing", () => {
  it("computes totals from server-side persisted line inputs", () => {
    const totals = calculateMedicationOrderTotals([
      { quantity: 2, unitPrice: 100 },
      { quantity: 1, unitPrice: 50 }
    ]);

    expect(totals).toEqual({
      subtotalAmount: 250,
      taxAmount: 12.5,
      totalAmount: 262.5
    });
  });
});


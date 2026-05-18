import { expect, test } from "@playwright/test";

test("portal shell supports the documented hospital journey entry points", async ({ page }) => {
  await page.goto("/receptionist");
  await expect(page.getByRole("heading", { name: "Receptionist Portal" })).toBeVisible();
  await expect(page.getByText("Appointments today")).toBeVisible();

  await page.goto("/nurse");
  await expect(page.getByRole("heading", { name: "Nurse Portal" })).toBeVisible();
  await expect(page.getByText("Vitals due")).toBeVisible();

  await page.goto("/doctor");
  await expect(page.getByRole("heading", { name: "Doctor Portal" })).toBeVisible();
  await expect(page.getByText("Pending reviews")).toBeVisible();

  await page.goto("/pharmacy");
  await expect(page.getByRole("heading", { name: "Pharmacy Portal" })).toBeVisible();
  await expect(page.getByText("Pending prescriptions")).toBeVisible();

  await page.goto("/patient");
  await expect(page.getByRole("heading", { name: "Patient Portal" })).toBeVisible();
  await expect(page.getByText("Pending Bills")).toBeVisible();
});


import Fastify from "fastify";

import { registerErrorHandler } from "./core/http.js";
import { registerCorePlugins } from "./core/plugins.js";
import { auditRoutes } from "./modules/audit/routes.js";
import { appointmentRoutes } from "./modules/appointments/routes.js";
import { authRoutes } from "./modules/auth/routes.js";
import { consultationRoutes } from "./modules/consultations/routes.js";
import { dashboardRoutes } from "./modules/dashboard/routes.js";
import { medicalHistoryRoutes } from "./modules/medical-history/routes.js";
import { medicationRoutes } from "./modules/medications/routes.js";
import { medicationOrderRoutes } from "./modules/medication-orders/routes.js";
import { patientRoutes } from "./modules/patients/routes.js";
import { paymentRoutes } from "./modules/payments/routes.js";
import { prescriptionRoutes } from "./modules/prescriptions/routes.js";
import { reportRoutes } from "./modules/reports/routes.js";
import { roomAllotmentRoutes } from "./modules/room-allotments/routes.js";
import { scanRoutes } from "./modules/scans/routes.js";
import { testOrderRoutes } from "./modules/test-orders/routes.js";
import { vitalRoutes } from "./modules/vitals/routes.js";

export async function buildApp() {
  const app = Fastify();

  await registerCorePlugins(app);
  registerErrorHandler(app);

  app.get("/api/v1/health/live", async () => ({ status: "ok" }));
  app.get("/api/v1/health/ready", async () => ({ status: "ready" }));

  await app.register(async (api) => {
    await authRoutes(api);
    await patientRoutes(api);
    await appointmentRoutes(api);
    await vitalRoutes(api);
    await consultationRoutes(api);
    await medicalHistoryRoutes(api);
    await testOrderRoutes(api);
    await scanRoutes(api);
    await prescriptionRoutes(api);
    await medicationRoutes(api);
    await medicationOrderRoutes(api);
    await paymentRoutes(api);
    await roomAllotmentRoutes(api);
    await reportRoutes(api);
    await dashboardRoutes(api);
    await auditRoutes(api);
  }, { prefix: "/api/v1" });

  return app;
}

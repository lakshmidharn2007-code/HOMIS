import { Navigate, Route, Routes } from "react-router-dom";

import { AuthShell, PortalShell } from "../components/Shell.js";
import { AdminAccessPage, AdminAuditPage, AdminDashboardPage, AdminStaffPage } from "./admin/pages.js";
import { DoctorConsultationsPage, DoctorDashboardPage, DoctorPatientsPage } from "./doctor/pages.js";
import { ForgotPasswordPage, LoginPage, UnauthorizedPage } from "./auth/pages.js";
import { NurseDashboardPage, NurseResultsPage, NurseVitalsPage } from "./nurse/pages.js";
import { PatientDashboardPage, PatientMedicationsPage, PatientPaymentsPage, PatientReportsPage } from "./patient/pages.js";
import { PharmacyDashboardPage, PharmacyInventoryPage, PharmacyPaymentsPage } from "./pharmacy/pages.js";
import {
  ReceptionistAppointmentsPage,
  ReceptionistDashboardPage,
  ReceptionistRegisterPage,
  ReceptionistRoomsPage
} from "./receptionist/pages.js";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthShell />}>
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
      </Route>
      <Route path="/unauthorized" element={<UnauthorizedPage />} />
      <Route path="/admin" element={<PortalShell role="admin" />}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="staff" element={<AdminStaffPage />} />
        <Route path="audit" element={<AdminAuditPage />} />
        <Route path="access" element={<AdminAccessPage />} />
      </Route>
      <Route path="/patient" element={<PortalShell role="patient" />}>
        <Route index element={<PatientDashboardPage />} />
        <Route path="medications" element={<PatientMedicationsPage />} />
        <Route path="payments" element={<PatientPaymentsPage />} />
        <Route path="reports" element={<PatientReportsPage />} />
      </Route>
      <Route path="/nurse" element={<PortalShell role="nurse" />}>
        <Route index element={<NurseDashboardPage />} />
        <Route path="vitals" element={<NurseVitalsPage />} />
        <Route path="results" element={<NurseResultsPage />} />
      </Route>
      <Route path="/doctor" element={<PortalShell role="doctor" />}>
        <Route index element={<DoctorDashboardPage />} />
        <Route path="patients" element={<DoctorPatientsPage />} />
        <Route path="consultations" element={<DoctorConsultationsPage />} />
      </Route>
      <Route path="/pharmacy" element={<PortalShell role="pharmacy" />}>
        <Route index element={<PharmacyDashboardPage />} />
        <Route path="inventory" element={<PharmacyInventoryPage />} />
        <Route path="payments" element={<PharmacyPaymentsPage />} />
      </Route>
      <Route path="/receptionist" element={<PortalShell role="receptionist" />}>
        <Route index element={<ReceptionistDashboardPage />} />
        <Route path="register" element={<ReceptionistRegisterPage />} />
        <Route path="appointments" element={<ReceptionistAppointmentsPage />} />
        <Route path="rooms" element={<ReceptionistRoomsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  );
}

import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

import { cn } from "@hospital/ui";
import { clearAuthState, readAuthState } from "../app/auth-store.js";
import { HOMISLogo } from "./HOMISLogo.js";

const roleLabels = {
  admin: "Admin Dashboard",
  patient: "Patient Portal",
  nurse: "Nurse Portal",
  doctor: "Doctor Portal",
  pharmacy: "Pharmacy Portal",
  receptionist: "Receptionist Portal"
} as const;

export function PortalShell({ role }: { role: keyof typeof roleLabels }) {
  const location = useLocation();
  const navigate = useNavigate();
  const authState = readAuthState();
  const portalNav: Record<keyof typeof roleLabels, Array<{ label: string; to: string }>> = {
    admin: [
      { label: "Overview", to: "/admin" },
      { label: "Staff", to: "/admin/staff" },
      { label: "Audit", to: "/admin/audit" },
      { label: "Access", to: "/admin/access" },
      { label: "Patient Portal", to: "/patient" },
      { label: "Doctor Portal", to: "/doctor" },
      { label: "Nurse Portal", to: "/nurse" },
      { label: "Pharmacy Portal", to: "/pharmacy" },
      { label: "Receptionist Portal", to: "/receptionist" }
    ],
    patient: [
      { label: "Overview", to: "/patient" },
      { label: "Medications", to: "/patient/medications" },
      { label: "Payments", to: "/patient/payments" },
      { label: "Reports", to: "/patient/reports" }
    ],
    nurse: [
      { label: "Dashboard", to: "/nurse" },
      { label: "Vitals Entry", to: "/nurse/vitals" },
      { label: "Results", to: "/nurse/results" }
    ],
    doctor: [
      { label: "Dashboard", to: "/doctor" },
      { label: "Patient Overview", to: "/doctor/patients" },
      { label: "Consultations", to: "/doctor/consultations" }
    ],
    pharmacy: [
      { label: "Queue", to: "/pharmacy" },
      { label: "Inventory", to: "/pharmacy/inventory" },
      { label: "Payments", to: "/pharmacy/payments" }
    ],
    receptionist: [
      { label: "Dashboard", to: "/receptionist" },
      { label: "Register", to: "/receptionist/register" },
      { label: "Appointments", to: "/receptionist/appointments" },
      { label: "Rooms", to: "/receptionist/rooms" }
    ]
  };
  const nav = portalNav[role];

  function logout(): void {
    clearAuthState();
    navigate("/auth/login", { replace: true });
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <HOMISLogo />
            <h1 className="mt-3 text-2xl font-semibold text-ink">{roleLabels[role]}</h1>
          </div>
            <div className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Signed in</p>
                <p className="text-sm font-semibold text-ink">{authState?.displayName ?? roleLabels[role]}</p>
              </div>
              <button
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
                type="button"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          </div>
          <nav className="flex flex-wrap gap-2">
            {nav.map((item) => (
              <Link
                key={item.to}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition",
                  location.pathname === item.to ? "bg-primary text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                )}
                to={item.to}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}

export function AuthShell() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-soft">
        <Outlet />
      </div>
    </div>
  );
}

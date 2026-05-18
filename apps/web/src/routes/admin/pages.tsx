import { SectionCard, StatCard } from "../../components/Cards.js";
import { managedStaff, passwordRequests, portalAccessLinks } from "../../app/homis-data.js";

export function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Active users" value="6" />
        <StatCard label="Portal roles" value="5" />
        <StatCard label="Audit events" value="128" />
        <StatCard label="System health" value="Ready" />
      </div>
      <SectionCard title="HOMIS administration" subtitle="Full access to all five operating portals">
        <div className="grid gap-3 md:grid-cols-5">
          {portalAccessLinks.map((portal) => (
            <a key={portal.to} className="rounded-lg border border-slate-200 p-4 text-sm font-semibold text-primary hover:border-primary" href={portal.to}>
              {portal.label}
            </a>
          ))}
        </div>
      </SectionCard>
      <StaffLifecyclePanel />
      <PasswordRequestPanel />
    </div>
  );
}

export function AdminAuditPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Clinical edits" value="42" />
        <StatCard label="Payment events" value="31" />
        <StatCard label="Inventory changes" value="55" />
      </div>
      <SectionCard title="Audit trail" subtitle="Append-only events for sensitive HOMIS workflows">
        <div className="overflow-hidden rounded-lg border border-slate-200">
          {[
            ["10:15", "DOCTOR", "Updated consultation notes", "Consultation"],
            ["10:24", "PHARMACIST", "Changed medication stock", "Medication"],
            ["10:31", "PATIENT", "Created payment checkout", "PaymentTransaction"],
            ["10:45", "RECEPTIONIST", "Closed room allotment", "RoomAllotment"]
          ].map(([time, actor, action, entity]) => (
            <div key={`${time}-${entity}`} className="grid gap-2 border-b border-slate-100 px-4 py-3 text-sm md:grid-cols-4">
              <span className="font-semibold text-slate-500">{time}</span>
              <span className="font-semibold text-ink">{actor}</span>
              <span className="text-slate-700">{action}</span>
              <span className="text-slate-500">{entity}</span>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function AdminAccessPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Staff accounts" value="5" />
        <StatCard label="Patient accounts" value="1" />
        <StatCard label="Active sessions" value="6" />
        <StatCard label="Locked users" value="0" />
      </div>
      <SectionCard title="Access management" subtitle="Demo role claims and portal permissions">
        <div className="grid gap-3 md:grid-cols-2">
          {[
            ["SUPER_ADMIN", "Full HOMIS configuration and audit access"],
            ["DOCTOR", "Clinical records, prescriptions, tests, scans"],
            ["NURSE", "Vitals entry, test progress, scan uploads"],
            ["PHARMACIST", "Inventory, fulfilment, payment status"],
            ["RECEPTIONIST", "Registration, appointments, rooms"],
            ["PATIENT", "Own records, reports, bills, receipts"]
          ].map(([role, description]) => (
            <div key={role} className="rounded-lg border border-slate-200 p-4">
              <p className="text-sm font-bold text-ink">{role}</p>
              <p className="mt-2 text-sm text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function AdminStaffPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Pending approvals" value="2" tone="alert" />
        <StatCard label="Enrolled staff" value="4" />
        <StatCard label="Suspended staff" value="0" />
        <StatCard label="Withdrawn staff" value="0" />
      </div>
      <StaffLifecyclePanel />
      <PasswordRequestPanel />
      <SectionCard title="Enroll staff" subtitle="Admin-created accounts for operational portals">
        <div className="grid gap-4 md:grid-cols-2">
          {["Full name", "Username", "Department", "Temporary password"].map((field) => (
            <label key={field} className="block text-sm font-medium text-slate-700">
              {field}
              <input className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3" />
            </label>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Doctor", "Nurse", "Receptionist", "Pharmacist"].map((role) => (
            <button key={role} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700" type="button">
              Enroll {role}
            </button>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

function StaffLifecyclePanel() {
  return (
    <SectionCard title="Staff lifecycle control" subtitle="Approve, enroll, withdraw, suspend, reactivate, and reset staff access">
      <div className="overflow-hidden rounded-lg border border-slate-200">
        {managedStaff.map((staff) => (
          <div key={staff.username} className="grid gap-3 border-b border-slate-100 px-4 py-4 text-sm lg:grid-cols-[1.2fr_0.8fr_0.8fr_2fr]">
            <div>
              <p className="font-bold text-ink">{staff.name}</p>
              <p className="text-slate-500">{staff.username}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-700">{staff.role}</p>
              <p className="text-slate-500">{staff.department}</p>
            </div>
            <span className="h-fit w-fit rounded-lg bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">{staff.status}</span>
            <div className="flex flex-wrap gap-2">
              {["Approve", "Suspend", "Withdraw", "Reactivate", "Reset password"].map((action) => (
                <button key={action} className="rounded-lg border border-slate-300 bg-white px-3 py-2 font-semibold text-slate-700 hover:border-primary hover:text-primary" type="button">
                  {action}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function PasswordRequestPanel() {
  return (
    <SectionCard title="Forgot password requests" subtitle="Staff receive a new password only after admin approval">
      <div className="space-y-3">
        {passwordRequests.map((request) => (
          <div key={`${request.username}-${request.requestedAt}`} className="flex flex-col gap-3 rounded-lg border border-slate-200 p-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-semibold text-ink">{request.username}</p>
              <p className="text-sm text-slate-500">{request.role} request at {request.requestedAt}: {request.status}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white" type="button">
                Approve and send password
              </button>
              <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700" type="button">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

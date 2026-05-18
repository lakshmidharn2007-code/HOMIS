import { SectionCard, StatCard } from "../../components/Cards.js";
import { assignedCareTeam } from "../../app/homis-data.js";

export function PharmacyDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Pending prescriptions" value="11" />
        <StatCard label="Low stock alerts" value="8" tone="alert" />
        <StatCard label="Unpaid orders" value="5" />
      </div>
      <SectionCard title="Fulfilment queue" subtitle="Prescriptions become payment-ready medication orders">
        <div className="rounded-lg border border-slate-200 p-4">
          <p className="font-semibold text-ink">{assignedCareTeam.patientName}</p>
          <p className="mt-1 text-sm text-slate-600">
            Prescription from {assignedCareTeam.primaryDoctor}. Pricing snapshots and totals are computed on the server at fulfilment time.
          </p>
          <button className="mt-3 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white" type="button">
            Fulfil prescription
          </button>
        </div>
      </SectionCard>
    </div>
  );
}

export function PharmacyInventoryPage() {
  return (
    <SectionCard title="Medication inventory" subtitle="Catalogue, stock, and pricing">
      <div className="space-y-3">
        {["Paracetamol", "Insulin", "Atorvastatin"].map((item) => (
          <div key={item} className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3">
            <span>{item}</span>
            <span className="text-sm text-slate-500">Editable by pharmacist only</span>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export function PharmacyPaymentsPage() {
  return (
    <SectionCard title="Payment status" subtitle="Read-only finance visibility for dispensed orders">
      <div className="rounded-2xl bg-slate-50 p-4 text-slate-600">Captured, failed, and pending payment references appear here.</div>
    </SectionCard>
  );
}

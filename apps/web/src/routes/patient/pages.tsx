import { SectionCard, StatCard } from "../../components/Cards.js";
import { TrendsChart } from "../../components/TrendsChart.js";
import { assignedCareTeam } from "../../app/homis-data.js";
import { getLatestVitals, getTestResults } from "../../app/clinical-store.js";

export function PatientDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Active Medications" value="4" />
        <StatCard label="Pending Bills" value="INR 3,250" tone="alert" />
        <StatCard label="Latest Consultation" value="2 days ago" />
        <StatCard label="Reports Ready" value="3" />
      </div>
      <SectionCard title="Recent care summary" subtitle="Everything you need in one place">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="font-medium text-ink">Primary doctor</p>
            <p className="mt-2 text-sm text-slate-600">
              {assignedCareTeam.primaryDoctor} is assigned to {assignedCareTeam.patientName} in {assignedCareTeam.department}.
            </p>
            <p className="mt-2 text-sm font-semibold text-primary">Next appointment: {assignedCareTeam.nextAppointment}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="font-medium text-ink">Outstanding payment</p>
            <p className="mt-2 text-sm text-slate-600">Prescription fulfilment is ready for payment. Receipt will appear immediately after capture.</p>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

export function PatientMedicationsPage() {
  return (
    <SectionCard title="Medication history" subtitle="Chronological prescription fulfilment">
      <div className="space-y-3">
        {["Metformin 500mg", "Aspirin 75mg", "Atorvastatin 10mg"].map((item) => (
          <div key={item} className="rounded-2xl border border-slate-200 px-4 py-3">
            {item}
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export function PatientPaymentsPage() {
  return (
    <SectionCard title="Bills and receipts" subtitle="Server-calculated order totals only">
      <div className="rounded-2xl bg-slate-50 p-4">
        <p className="text-sm text-slate-500">Medication Order</p>
        <p className="mt-1 text-xl font-semibold text-ink">INR 3,250</p>
        <button className="mt-4 rounded-2xl bg-primary px-4 py-2 text-white">Pay Securely</button>
      </div>
    </SectionCard>
  );
}

export function PatientReportsPage() {
  const latestVitals = getLatestVitals(assignedCareTeam.patientId);
  const testResults = getTestResults().filter((result) => result.patientId === assignedCareTeam.patientId);

  return (
    <div className="space-y-6">
      <SectionCard title="Assigned doctor review" subtitle="Reports are routed to the primary doctor">
        <div className="rounded-lg border border-slate-200 p-4">
          <p className="font-semibold text-ink">{assignedCareTeam.primaryDoctor}</p>
          <p className="mt-1 text-sm text-slate-600">Reviewing blood sugar trend, scan summary, and latest vitals for {assignedCareTeam.patientName}.</p>
        </div>
      </SectionCard>
      <SectionCard title="Health trends" subtitle="Vital and lab metrics over time">
        <TrendsChart label="Blood Sugar" />
      </SectionCard>
      <SectionCard title="Nurse updates" subtitle="Latest vitals and test results in the patient record">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="font-semibold text-ink">Vitals</p>
            {latestVitals ? (
              <div className="mt-2 text-sm text-slate-600">
                <p>Temperature: {latestVitals.temperature}</p>
                <p>BP: {latestVitals.bloodPressure}</p>
                <p>Heart rate: {latestVitals.heartRate}</p>
                <p>Recorded at: {latestVitals.recordedAt}</p>
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-600">No vitals entered yet.</p>
            )}
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="font-semibold text-ink">Test results</p>
            <div className="mt-2 space-y-2 text-sm text-slate-600">
              {testResults.map((result) => (
                <div key={result.testName}>
                  <p className="font-semibold text-slate-700">{result.testName}: {result.resultValue || "Pending"}</p>
                  <p>{result.resultNotes}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

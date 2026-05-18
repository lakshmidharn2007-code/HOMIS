import { SectionCard, StatCard } from "../../components/Cards.js";
import { TrendsChart } from "../../components/TrendsChart.js";
import { assignedCareTeam } from "../../app/homis-data.js";
import { getLatestVitals, getTestResults } from "../../app/clinical-store.js";

export function DoctorDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Upcoming consultations" value="12" />
        <StatCard label="Pending reviews" value="6" tone="alert" />
        <StatCard label="New test results" value="4" />
        <StatCard label="Follow-ups today" value="3" />
      </div>
      <SectionCard title="Clinical trend preview" subtitle="Fast access to chart-ready patient metrics">
        <div className="mb-4 rounded-lg border border-slate-200 p-4">
          <p className="font-semibold text-ink">Assigned patient: {assignedCareTeam.patientName}</p>
          <p className="mt-1 text-sm text-slate-600">
            {assignedCareTeam.patientId} is assigned to {assignedCareTeam.primaryDoctor}. Next appointment: {assignedCareTeam.nextAppointment}.
          </p>
        </div>
        <TrendsChart label="Haemoglobin" />
      </SectionCard>
    </div>
  );
}

export function DoctorPatientsPage() {
  const latestVitals = getLatestVitals(assignedCareTeam.patientId);
  const testResults = getTestResults().filter((result) => result.patientId === assignedCareTeam.patientId);

  return (
    <SectionCard title="Patient overview" subtitle="History, vitals, scans, results, and prescriptions">
      <div className="mb-5 rounded-lg bg-slate-50 p-4">
        <p className="text-lg font-semibold text-ink">{assignedCareTeam.patientName}</p>
        <p className="mt-1 text-sm text-slate-600">
          {assignedCareTeam.patientId} | {assignedCareTeam.department} | {assignedCareTeam.room}
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-lg bg-slate-50 p-4">History: hypertension follow-up, medication adherence improving.</div>
        <div className="rounded-lg bg-slate-50 p-4">
          <p className="font-semibold text-ink">Vitals from nurse</p>
          {latestVitals ? (
            <div className="mt-2 space-y-1 text-sm text-slate-600">
              <p>Temperature: {latestVitals.temperature}</p>
              <p>BP: {latestVitals.bloodPressure}</p>
              <p>Heart rate: {latestVitals.heartRate}</p>
              <p>SpO2: {latestVitals.spo2}</p>
              <p>Symptoms: {latestVitals.symptoms || "None recorded"}</p>
              <p>Medical details: {latestVitals.medicalDetails || "None recorded"}</p>
            </div>
          ) : (
            <p className="mt-2 text-sm text-slate-600">No nurse vitals entered yet.</p>
          )}
        </div>
        <div className="rounded-lg bg-slate-50 p-4">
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
  );
}

export function DoctorConsultationsPage() {
  return (
    <SectionCard title="Consultation authoring" subtitle="Encounter notes, orders, and prescriptions">
      <div className="space-y-3">
        <textarea className="min-h-32 w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Assessment and plan" />
        <button className="rounded-2xl bg-primary px-4 py-2 text-white">Save consultation</button>
      </div>
    </SectionCard>
  );
}

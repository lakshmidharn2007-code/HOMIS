import { Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useState } from "react";

import {
  getActivePatients,
  getPatientById,
  getTestResults,
  saveVitalsRecord,
  updateTestResult,
  type VitalsRecord
} from "../../app/clinical-store.js";
import { SectionCard, StatCard } from "../../components/Cards.js";

type VitalsForm = Omit<VitalsRecord, "patientId" | "recordedAt">;

type ResultForm = {
  resultValue: string;
  resultNotes: string;
};

export function NurseDashboardPage() {
  const activePatients = getActivePatients();

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Active patients" value={String(activePatients.length)} />
        <StatCard label="Pending tests" value="2" />
        <StatCard label="Vitals due" value={String(activePatients.length)} tone="alert" />
      </div>
      <SectionCard title="Active patients" subtitle="Select entry to record vitals and patient details">
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <div className="grid grid-cols-[1fr_1.2fr_0.6fr_0.8fr] gap-3 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
            <span>PatientID</span>
            <span>Name</span>
            <span>Age</span>
            <span>Action</span>
          </div>
          {activePatients.map((patient) => (
            <div key={patient.patientId} className="grid grid-cols-[1fr_1.2fr_0.6fr_0.8fr] gap-3 border-t border-slate-100 px-4 py-3 text-sm">
              <span className="font-mono font-semibold text-primary">{patient.patientId}</span>
              <span className="font-semibold text-ink">{patient.name}</span>
              <span>{patient.age}</span>
              <Link className="w-fit rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white" to={`/nurse/vitals?patientId=${patient.patientId}`}>
                Entry
              </Link>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function NurseVitalsPage() {
  const [searchParams] = useSearchParams();
  const patient = getPatientById(searchParams.get("patientId"));
  const [saved, setSaved] = useState(false);
  const { register, handleSubmit } = useForm<VitalsForm>({
    defaultValues: {
      temperature: "",
      bloodPressure: "",
      heartRate: "",
      spo2: "",
      weight: "",
      height: "",
      personalDetails: "",
      medicalDetails: "",
      allergies: "",
      symptoms: ""
    }
  });

  function onSubmit(values: VitalsForm): void {
    saveVitalsRecord({
      ...values,
      patientId: patient.patientId,
      recordedAt: new Date().toLocaleString()
    });
    setSaved(true);
  }

  return (
    <SectionCard title="Vitals entry" subtitle="Record vitals, personal notes, and medical details for doctor review">
      <div className="mb-4 rounded-lg border border-slate-200 p-4 text-sm text-slate-600">
        Patient: <span className="font-semibold text-ink">{patient.name}</span> | PatientID:{" "}
        <span className="font-mono font-semibold text-primary">{patient.patientId}</span> | Doctor:{" "}
        <span className="font-semibold text-ink">{patient.doctor}</span>
      </div>
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Temperature", "temperature", "Example: 98.6 F"],
            ["BP", "bloodPressure", "Example: 118/78"],
            ["Heart rate", "heartRate", "Example: 76 bpm"],
            ["SpO2", "spo2", "Example: 98%"],
            ["Weight", "weight", "Example: 70 kg"],
            ["Height", "height", "Example: 172 cm"]
          ].map(([label, name, placeholder]) => (
            <label key={name} className="block text-sm font-medium text-slate-700">
              {label}
              <input className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3" placeholder={placeholder} required {...register(name as keyof VitalsForm)} />
            </label>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            Personal details
            <textarea className="mt-2 min-h-28 w-full rounded-lg border border-slate-200 px-4 py-3" placeholder="Diet, mobility, support needs, current discomfort" {...register("personalDetails")} />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Medical details
            <textarea className="mt-2 min-h-28 w-full rounded-lg border border-slate-200 px-4 py-3" placeholder="Known conditions, nursing observations, clinical notes" {...register("medicalDetails")} />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Allergies
            <textarea className="mt-2 min-h-24 w-full rounded-lg border border-slate-200 px-4 py-3" placeholder="Medication or food allergies" {...register("allergies")} />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Symptoms
            <textarea className="mt-2 min-h-24 w-full rounded-lg border border-slate-200 px-4 py-3" placeholder="Current symptoms reported by patient" {...register("symptoms")} />
          </label>
        </div>
        <button className="rounded-lg bg-primary px-4 py-2 font-semibold text-white" type="submit">
          Save vitals and details
        </button>
      </form>
      {saved ? (
        <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
          Patient details saved and sent to the doctor view.
        </div>
      ) : null}
    </SectionCard>
  );
}

export function NurseResultsPage() {
  const [results, setResults] = useState(getTestResults());
  const { register, handleSubmit, reset } = useForm<ResultForm>({
    defaultValues: {
      resultValue: "",
      resultNotes: ""
    }
  });

  function onSubmit(values: ResultForm): void {
    const pending = results.find((result) => result.status === "Pending") ?? results[0];
    if (!pending) {
      return;
    }

    updateTestResult(pending.patientId, pending.testName, values.resultValue, values.resultNotes);
    setResults(getTestResults());
    reset();
  }

  return (
    <SectionCard title="Test result updates" subtitle="Nurse updates are saved to the patient database and shown to doctors">
      <form className="mb-5 grid gap-4 md:grid-cols-[1fr_2fr_auto]" onSubmit={handleSubmit(onSubmit)}>
        <input className="rounded-lg border border-slate-200 px-4 py-3" placeholder="Result value, e.g. 112 mg/dL" required {...register("resultValue")} />
        <input className="rounded-lg border border-slate-200 px-4 py-3" placeholder="Result notes" required {...register("resultNotes")} />
        <button className="rounded-lg bg-primary px-4 py-2 font-semibold text-white" type="submit">
          Update
        </button>
      </form>
      <div className="space-y-3">
        {results.map((result) => (
          <div key={`${result.patientId}-${result.testName}`} className="rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-semibold text-ink">{result.testName}</p>
                <p>PatientID: {result.patientId}</p>
              </div>
              <span className="w-fit rounded-lg bg-slate-100 px-3 py-1 font-semibold text-slate-700">{result.status}</span>
            </div>
            <p className="mt-2">Value: {result.resultValue || "Not updated"}</p>
            <p className="mt-1">Notes: {result.resultNotes}</p>
            {result.updatedAt ? <p className="mt-1 text-xs text-slate-500">Updated at {result.updatedAt}</p> : null}
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

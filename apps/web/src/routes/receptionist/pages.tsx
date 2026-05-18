import { useForm } from "react-hook-form";
import { useState } from "react";

import { SectionCard, StatCard } from "../../components/Cards.js";
import { assignedCareTeam } from "../../app/homis-data.js";

type PatientRegistrationForm = {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  phone: string;
  email: string;
  emergencyContact: string;
};

type GeneratedPatientAccount = PatientRegistrationForm & {
  patientId: string;
  password: string;
};

function generatePatientId(): string {
  const letters = Array.from({ length: 5 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("");
  const numbers = Math.floor(10000 + Math.random() * 90000).toString();
  return `${letters}${numbers}`;
}

export function ReceptionistDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Appointments today" value="24" />
        <StatCard label="Admissions" value="5" />
        <StatCard label="Room occupancy" value="72%" />
        <StatCard label="New registrations" value="9" />
      </div>
      <SectionCard title="Front desk workflow" subtitle="Registration, scheduling, and discharge operations">
        <p className="text-slate-600">
          {assignedCareTeam.patientName} is linked to {assignedCareTeam.primaryDoctor}. Appointment and room workflows stay visible to the front desk.
        </p>
      </SectionCard>
    </div>
  );
}

export function ReceptionistRegisterPage() {
  const [generatedAccount, setGeneratedAccount] = useState<GeneratedPatientAccount | null>(null);
  const { register, handleSubmit, reset } = useForm<PatientRegistrationForm>({
    defaultValues: {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      phone: "",
      email: "",
      emergencyContact: ""
    }
  });

  function onSubmit(values: PatientRegistrationForm): void {
    const account = {
      ...values,
      patientId: generatePatientId(),
      password: values.dateOfBirth
    };

    const existingPatients = JSON.parse(window.localStorage.getItem("homis-registered-patients") ?? "[]") as GeneratedPatientAccount[];
    window.localStorage.setItem("homis-registered-patients", JSON.stringify([...existingPatients, account]));
    setGeneratedAccount(account);
    reset();
  }

  return (
    <div className="space-y-6">
      <SectionCard title="Register patient" subtitle="PatientID is generated automatically as 5 letters and 5 numbers">
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              First name
              <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" required {...register("firstName")} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Last name
              <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" required {...register("lastName")} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Date of birth
              <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" required type="date" {...register("dateOfBirth")} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Phone
              <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" required {...register("phone")} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Email
              <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" type="email" {...register("email")} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Emergency contact
              <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" required {...register("emergencyContact")} />
            </label>
          </div>
          <button className="rounded-2xl bg-primary px-4 py-2 font-semibold text-white" type="submit">
            Register patient
          </button>
        </form>
      </SectionCard>

      {generatedAccount ? (
        <SectionCard title="Generated patient login" subtitle="Give these credentials to the patient. The date-of-birth password is entered exactly as YYYY-MM-DD.">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-sm text-slate-500">Patient</p>
              <p className="mt-1 font-semibold text-ink">
                {generatedAccount.firstName} {generatedAccount.lastName}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-sm text-slate-500">Username / PatientID</p>
              <p className="mt-1 font-mono text-lg font-bold text-primary">{generatedAccount.patientId}</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-sm text-slate-500">Password</p>
              <p className="mt-1 font-mono text-lg font-bold text-ink">{generatedAccount.password}</p>
            </div>
          </div>
        </SectionCard>
      ) : null}
    </div>
  );
}

export function ReceptionistAppointmentsPage() {
  return (
    <SectionCard title="Appointments" subtitle="Doctor schedules and slot management">
      <div className="rounded-lg bg-slate-50 p-4 text-slate-600">
        {assignedCareTeam.patientName} is scheduled with {assignedCareTeam.primaryDoctor} at {assignedCareTeam.nextAppointment}.
      </div>
      <button className="mt-4 rounded-lg bg-primary px-4 py-2 font-semibold text-white" type="button">
        Reschedule appointment
      </button>
    </SectionCard>
  );
}

export function ReceptionistRoomsPage() {
  return (
    <SectionCard title="Room allotments" subtitle="Assign, review, and close admissions">
      <div className="rounded-lg bg-slate-50 p-4 text-slate-600">
        {assignedCareTeam.patientName} is currently assigned to {assignedCareTeam.room}.
      </div>
      <button className="mt-4 rounded-lg bg-primary px-4 py-2 font-semibold text-white" type="button">
        Close room allotment
      </button>
    </SectionCard>
  );
}

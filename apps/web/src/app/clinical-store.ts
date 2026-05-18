import { assignedCareTeam } from "./homis-data.js";

export interface ActivePatient {
  patientId: string;
  name: string;
  age: number;
  doctor: string;
  department: string;
}

export interface VitalsRecord {
  patientId: string;
  temperature: string;
  bloodPressure: string;
  heartRate: string;
  spo2: string;
  weight: string;
  height: string;
  personalDetails: string;
  medicalDetails: string;
  allergies: string;
  symptoms: string;
  recordedAt: string;
}

export interface TestResultRecord {
  patientId: string;
  testName: string;
  resultValue: string;
  resultNotes: string;
  status: "Pending" | "Updated";
  updatedAt?: string;
}

const PATIENTS_KEY = "homis-active-patients";
const VITALS_KEY = "homis-vitals-records";
const RESULTS_KEY = "homis-test-results";

const fallbackPatients: ActivePatient[] = [
  {
    patientId: assignedCareTeam.patientId,
    name: assignedCareTeam.patientName,
    age: 36,
    doctor: assignedCareTeam.primaryDoctor,
    department: assignedCareTeam.department
  },
  {
    patientId: "KIRAN48291",
    name: "Kiran Patel",
    age: 44,
    doctor: "Dr. Maya Rao",
    department: "Cardiology"
  },
  {
    patientId: "MEERA75920",
    name: "Meera Iyer",
    age: 29,
    doctor: "Dr. Maya Rao",
    department: "General Medicine"
  }
];

const defaultPatient = fallbackPatients[0] as ActivePatient;

const fallbackResults: TestResultRecord[] = [
  {
    patientId: assignedCareTeam.patientId,
    testName: "Blood Sugar",
    resultValue: "",
    resultNotes: "Awaiting lab update",
    status: "Pending"
  },
  {
    patientId: assignedCareTeam.patientId,
    testName: "Haemoglobin",
    resultValue: "",
    resultNotes: "Sample collected",
    status: "Pending"
  }
];

function readJson<T>(key: string, fallback: T): T {
  const raw = window.localStorage.getItem(key);
  return raw ? (JSON.parse(raw) as T) : fallback;
}

function writeJson<T>(key: string, value: T): void {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getActivePatients(): ActivePatient[] {
  const registeredPatients = readJson<Array<{ firstName: string; lastName: string; dateOfBirth: string; patientId: string }>>(
    "homis-registered-patients",
    []
  ).map((patient) => ({
    patientId: patient.patientId,
    name: `${patient.firstName} ${patient.lastName}`,
    age: calculateAge(patient.dateOfBirth),
    doctor: assignedCareTeam.primaryDoctor,
    department: "New Registration"
  }));

  const storedPatients = readJson<ActivePatient[]>(PATIENTS_KEY, []);
  const merged = [...fallbackPatients, ...registeredPatients, ...storedPatients];
  return Array.from(new Map(merged.map((patient) => [patient.patientId, patient])).values());
}

export function getPatientById(patientId: string | null): ActivePatient {
  return getActivePatients().find((patient) => patient.patientId === patientId) ?? defaultPatient;
}

export function saveVitalsRecord(record: VitalsRecord): void {
  writeJson(VITALS_KEY, [record, ...getVitalsRecords().filter((item) => item.patientId !== record.patientId)]);
}

export function getVitalsRecords(): VitalsRecord[] {
  return readJson<VitalsRecord[]>(VITALS_KEY, []);
}

export function getLatestVitals(patientId: string): VitalsRecord | undefined {
  return getVitalsRecords().find((record) => record.patientId === patientId);
}

export function getTestResults(): TestResultRecord[] {
  return readJson<TestResultRecord[]>(RESULTS_KEY, fallbackResults);
}

export function updateTestResult(patientId: string, testName: string, resultValue: string, resultNotes: string): void {
  const existing = getTestResults();
  const next = existing.map((result) =>
    result.patientId === patientId && result.testName === testName
      ? {
          ...result,
          resultValue,
          resultNotes,
          status: "Updated" as const,
          updatedAt: new Date().toLocaleString()
        }
      : result
  );
  writeJson(RESULTS_KEY, next);
}

function calculateAge(dateOfBirth: string): number {
  const birthDate = new Date(dateOfBirth);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDelta = today.getMonth() - birthDate.getMonth();

  if (monthDelta < 0 || (monthDelta === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1;
  }

  return Number.isFinite(age) ? age : 0;
}

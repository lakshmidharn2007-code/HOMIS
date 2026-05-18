import { collection, getDocs, query, where } from "firebase/firestore";

import type { Role } from "@hospital/types";

import { firestore } from "./firebase.js";

export interface DemoCredential {
  username: string;
  password: string;
  role: Role;
  displayName: string;
  redirectTo: string;
}

interface RegisteredPatientAccount {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  patientId: string;
  password: string;
}

export const demoCredentials: DemoCredential[] = [
  {
    username: "PAT100001",
    password: "Demo@12345",
    role: "PATIENT",
    displayName: "Aarav Mehta",
    redirectTo: "/patient"
  },
  {
    username: "nurse.demo@hospital.local",
    password: "Demo@12345",
    role: "NURSE",
    displayName: "Nisha Kapoor",
    redirectTo: "/nurse"
  },
  {
    username: "doctor.demo@hospital.local",
    password: "Demo@12345",
    role: "DOCTOR",
    displayName: "Dr. Maya Rao",
    redirectTo: "/doctor"
  },
  {
    username: "pharmacy.demo@hospital.local",
    password: "Demo@12345",
    role: "PHARMACIST",
    displayName: "Kabir Shah",
    redirectTo: "/pharmacy"
  },
  {
    username: "reception.demo@hospital.local",
    password: "Demo@12345",
    role: "RECEPTIONIST",
    displayName: "Ananya Menon",
    redirectTo: "/receptionist"
  },
  {
    username: "lakshmidhar2007@gmail.com",
    password: "12345",
    role: "SUPER_ADMIN",
    displayName: "Lakshmidhar Admin",
    redirectTo: "/admin"
  }
];

export async function authenticateDemoUser(username: string, password: string): Promise<DemoCredential | null> {
  const normalized = username.trim().toLowerCase();

  const registeredPatients = JSON.parse(
    window.localStorage.getItem("homis-registered-patients") ?? "[]"
  ) as RegisteredPatientAccount[];
  const registeredPatient = registeredPatients.find(
    (patient) => patient.patientId.toLowerCase() === normalized && patient.password === password
  );

  if (registeredPatient) {
    return {
      username: registeredPatient.patientId,
      password: registeredPatient.password,
      role: "PATIENT",
      displayName: `${registeredPatient.firstName} ${registeredPatient.lastName}`,
      redirectTo: "/patient"
    };
  }

  try {
    const credentialsRef = collection(firestore, "demoCredentials");
    const credentialsQuery = query(credentialsRef, where("usernameLower", "==", normalized));
    const snapshot = await getDocs(credentialsQuery);
    const firebaseCredential = snapshot.docs
      .map((doc) => doc.data() as DemoCredential & { usernameLower?: string })
      .find((credential) => credential.password === password);

    if (firebaseCredential) {
      return firebaseCredential;
    }
  } catch {
    // The local fallback keeps the demo usable before Firestore security rules/data are configured.
  }

  return (
    demoCredentials.find(
      (credential) => credential.username.toLowerCase() === normalized && credential.password === password
    ) ?? null
  );
}

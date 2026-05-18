export const assignedCareTeam = {
  patientId: "PAT100001",
  patientName: "Aarav Mehta",
  primaryDoctor: "Dr. Maya Rao",
  department: "Cardiology",
  nextAppointment: "Today, 11:30 AM",
  room: "Ward C / Bed 12"
};

export const managedStaff = [
  {
    name: "Dr. Maya Rao",
    role: "Doctor",
    username: "doctor.demo@hospital.local",
    status: "Approved",
    department: "Cardiology"
  },
  {
    name: "Nisha Kapoor",
    role: "Nurse",
    username: "nurse.demo@hospital.local",
    status: "Approved",
    department: "Clinical Operations"
  },
  {
    name: "Kabir Shah",
    role: "Pharmacist",
    username: "pharmacy.demo@hospital.local",
    status: "Approved",
    department: "Pharmacy"
  },
  {
    name: "Ananya Menon",
    role: "Receptionist",
    username: "reception.demo@hospital.local",
    status: "Approved",
    department: "Front Desk"
  }
];

export const passwordRequests = [
  {
    username: "nurse.demo@hospital.local",
    role: "Nurse",
    status: "Pending admin reset",
    requestedAt: "10:45 AM"
  },
  {
    username: "doctor.demo@hospital.local",
    role: "Doctor",
    status: "New password ready to send",
    requestedAt: "11:05 AM"
  }
];

export const portalAccessLinks = [
  { label: "Patient Portal", to: "/patient" },
  { label: "Nurse Portal", to: "/nurse" },
  { label: "Doctor Portal", to: "/doctor" },
  { label: "Pharmacy Portal", to: "/pharmacy" },
  { label: "Receptionist Portal", to: "/receptionist" }
];


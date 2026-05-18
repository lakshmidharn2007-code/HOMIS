import { prisma } from "../src/index.js";
import bcrypt from "bcrypt";

const demoPassword = "Demo@12345";

async function upsertDemoAccounts(): Promise<void> {
  const passwordHash = await bcrypt.hash(demoPassword, 12);

  const cardiology = await prisma.department.upsert({
    where: { code: "CARD" },
    update: {},
    create: {
      code: "CARD",
      name: "Cardiology",
      description: "Demo cardiology department"
    }
  });

  const physician = await prisma.specialty.upsert({
    where: { code: "GENMED" },
    update: {},
    create: {
      code: "GENMED",
      name: "General Medicine",
      description: "Demo general medicine specialty"
    }
  });

  const patientAccount = await prisma.userAccount.upsert({
    where: { patientLoginId: "PAT100001" },
    update: { passwordHash, isActive: true },
    create: {
      role: "PATIENT",
      accountType: "PATIENT",
      patientLoginId: "PAT100001",
      passwordHash
    }
  });

  await prisma.patient.upsert({
    where: { patientId: "PAT100001" },
    update: {},
    create: {
      userAccountId: patientAccount.id,
      patientId: "PAT100001",
      firstName: "Aarav",
      lastName: "Mehta",
      dateOfBirth: new Date("1988-04-12"),
      gender: "MALE",
      bloodGroup: "B+",
      phone: "+919800000001",
      email: "aarav.patient@example.com",
      address: "12 Lake View Road, Bengaluru",
      emergencyContactName: "Isha Mehta",
      emergencyContactPhone: "+919800000002"
    }
  });

  const doctorAccount = await prisma.userAccount.upsert({
    where: { email: "doctor.demo@hospital.local" },
    update: { passwordHash, isActive: true },
    create: {
      role: "DOCTOR",
      accountType: "STAFF",
      email: "doctor.demo@hospital.local",
      passwordHash
    }
  });

  await prisma.doctor.upsert({
    where: { employeeCode: "DOC1001" },
    update: {},
    create: {
      userAccountId: doctorAccount.id,
      employeeCode: "DOC1001",
      firstName: "Maya",
      lastName: "Rao",
      phone: "+919800000101",
      email: "doctor.demo@hospital.local",
      departmentId: cardiology.id,
      specialtyId: physician.id,
      licenseNumber: "MCI-DEMO-1001"
    }
  });

  const nurseAccount = await prisma.userAccount.upsert({
    where: { email: "nurse.demo@hospital.local" },
    update: { passwordHash, isActive: true },
    create: {
      role: "NURSE",
      accountType: "STAFF",
      email: "nurse.demo@hospital.local",
      passwordHash
    }
  });

  await prisma.nurse.upsert({
    where: { employeeCode: "NUR1001" },
    update: {},
    create: {
      userAccountId: nurseAccount.id,
      employeeCode: "NUR1001",
      firstName: "Nisha",
      lastName: "Kapoor",
      phone: "+919800000201",
      email: "nurse.demo@hospital.local",
      licenseNumber: "NUR-DEMO-1001"
    }
  });

  const pharmacistAccount = await prisma.userAccount.upsert({
    where: { email: "pharmacy.demo@hospital.local" },
    update: { passwordHash, isActive: true },
    create: {
      role: "PHARMACIST",
      accountType: "STAFF",
      email: "pharmacy.demo@hospital.local",
      passwordHash
    }
  });

  await prisma.pharmacist.upsert({
    where: { employeeCode: "PHR1001" },
    update: {},
    create: {
      userAccountId: pharmacistAccount.id,
      employeeCode: "PHR1001",
      firstName: "Kabir",
      lastName: "Shah",
      phone: "+919800000301",
      email: "pharmacy.demo@hospital.local",
      licenseNumber: "PHR-DEMO-1001"
    }
  });

  const receptionistAccount = await prisma.userAccount.upsert({
    where: { email: "reception.demo@hospital.local" },
    update: { passwordHash, isActive: true },
    create: {
      role: "RECEPTIONIST",
      accountType: "STAFF",
      email: "reception.demo@hospital.local",
      passwordHash
    }
  });

  await prisma.receptionist.upsert({
    where: { employeeCode: "REC1001" },
    update: {},
    create: {
      userAccountId: receptionistAccount.id,
      employeeCode: "REC1001",
      firstName: "Ananya",
      lastName: "Menon",
      phone: "+919800000401",
      email: "reception.demo@hospital.local"
    }
  });
}

async function main(): Promise<void> {
  await upsertDemoAccounts();
  console.log("Seeded demo hospital portal accounts.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

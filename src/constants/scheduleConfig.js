export const STORAGE_KEY = "gla_appointment_records";

export const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "01:00 PM",
  "03:00 PM",
  "04:00 PM"
];

export const SERVICES = [
  { value: "General Consultation", label: "General Consultation (Dr. A. Sharma)" },
  { value: "Dental Care", label: "Dental Care (Dr. K. Sharma)" },
  { value: "Cardiology Checkup", label: "Cardiology Checkup (Dr. P. Verma)" },
  { value: "Orthopedic Consultation", label: "Orthopedic Consultation (Dr. R. Gupta)" },
  { value: "Pediatrics & Child Care", label: "Pediatrics & Child Care (Dr. S. Singh)" },
  { value: "Health Screening", label: "Routine Health Screening" }
];

/** Format local calendar date as YYYY-MM-DD with optional day offset. */
export function getTodayString(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Generate next unique APT-2026-XXX ID without repeating cancelled IDs. */
export function generateAppointmentId(appointments) {
  const maxNum = appointments.reduce((max, app) => {
    const match = /^APT-2026-(\d+)$/.exec(app.id || "");
    const num = match ? parseInt(match[1], 10) : 0;
    return num > max ? num : max;
  }, 100);
  return `APT-2026-${maxNum + 1}`;
}

/** Return stored appointments from localStorage or pre-seeded demo data. */
export function loadInitialAppointments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.error("Failed to read appointments from localStorage:", err);
  }

  const today = getTodayString(0);
  const tomorrow = getTodayString(1);

  return [
    {
      id: "APT-2026-101",
      name: "Aman Gupta",
      email: "aman.gupta@example.com",
      phone: "9876543210",
      service: "General Consultation",
      date: today,
      timeSlot: "09:00 AM",
      status: "Confirmed",
      createdAt: new Date().toISOString()
    },
    {
      id: "APT-2026-102",
      name: "Pooja Sharma",
      email: "pooja.s@example.com",
      phone: "9812345678",
      service: "Dental Care",
      date: today,
      timeSlot: "11:00 AM",
      status: "Confirmed",
      createdAt: new Date().toISOString()
    },
    {
      id: "APT-2026-103",
      name: "Vikram Malhotra",
      email: "vikram.m@example.com",
      phone: "9988776655",
      service: "General Checkup",
      date: tomorrow,
      timeSlot: "01:00 PM",
      status: "Confirmed",
      createdAt: new Date().toISOString()
    }
  ];
}

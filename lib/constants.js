export const ROLES = {
  ADMIN: "admin",
  RECEPTIONIST: "receptionist",
  DOCTOR: "doctor",
};

export const APPOINTMENT_STATUS = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
];

export const APPOINTMENT_PRIORITY = ["low", "medium", "high", "urgent"];

export const SLOTS = [
  "Morning (9:00 - 12:00)",
  "Afternoon (12:00 - 17:00)",
  "Evening (17:00 - 20:00)",
];

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
export const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000";
export const UPLOADS_URL = process.env.NEXT_PUBLIC_UPLOADS_URL || "http://localhost:5000";

"use client";

import Image from "next/image";
import { UPLOADS_URL } from "@/lib/constants";
import { StatusBadge, PriorityBadge } from "@/components/ui/StatusBadge";

export default function AppointmentDetail({ appointment, onClose }) {
  if (!appointment) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
        <h2 className="mb-4 text-xl font-semibold text-slate-900 dark:text-white">
          Appointment Details
        </h2>

        {appointment.patientImage && (
          <Image
            src={`${UPLOADS_URL}${appointment.patientImage}`}
            alt={appointment.patientName}
            width={80}
            height={80}
            className="mb-4 h-20 w-20 rounded-full object-cover"
          />
        )}

        <dl className="space-y-3 text-sm">
          <Detail label="Patient" value={appointment.patientName} />
          <Detail label="Email" value={appointment.patientEmail} />
          <Detail label="Doctor" value={appointment.doctorName} />
          <Detail
            label="Date"
            value={new Date(appointment.appointmentDate).toLocaleDateString()}
          />
          <Detail label="Time" value={appointment.appointmentTime} />
          <Detail label="Slot" value={appointment.slot} />
          <Detail label="Symptoms" value={appointment.symptoms} />
          <Detail label="AI Department" value={appointment.aiSuggestedDepartment} />
          <Detail label="AI Summary" value={appointment.aiSummary} />
          <div className="flex gap-4">
            <div>
              <dt className="text-slate-500">Status</dt>
              <dd className="mt-1">
                <StatusBadge status={appointment.status} />
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Priority</dt>
              <dd className="mt-1">
                <PriorityBadge priority={appointment.priority} />
              </dd>
            </div>
          </div>
        </dl>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-slate-100 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
        >
          Close
        </button>
      </div>
    </div>
  );
}

function Detail({ label, value }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-slate-500 dark:text-slate-400">{label}</dt>
      <dd className="mt-0.5 text-slate-900 dark:text-white">{value}</dd>
    </div>
  );
}

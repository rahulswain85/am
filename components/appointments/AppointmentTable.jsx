"use client";

import Image from "next/image";
import { Pencil, Trash2, Eye, Calendar, Clock, Stethoscope } from "lucide-react";
import { useSelector } from "react-redux";
import { StatusBadge, PriorityBadge } from "@/components/ui/StatusBadge";
import { ROLES } from "@/lib/constants";
import { UPLOADS_URL } from "@/lib/constants";

function PatientAvatar({ appointment }) {
  if (appointment.patientImage) {
    return (
      <Image
        src={`${UPLOADS_URL}${appointment.patientImage}`}
        alt={appointment.patientName}
        width={44}
        height={44}
        className="h-11 w-11 shrink-0 rounded-full object-cover"
      />
    );
  }

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
      {appointment.patientName?.charAt(0)}
    </div>
  );
}

function ActionButtons({ appointment, canModify, onView, onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => onView(appointment)}
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        title="View details"
        aria-label="View details"
      >
        <Eye className="h-4 w-4" />
      </button>
      {canModify && (
        <>
          <button
            onClick={() => onEdit(appointment)}
            className="rounded-lg p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            title="Edit"
            aria-label="Edit"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(appointment)}
            className="rounded-lg p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            title="Delete"
            aria-label="Delete"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </>
      )}
    </div>
  );
}

function AppointmentCard({ appointment, isDoctor, canModify, onView, onEdit, onDelete }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <PatientAvatar appointment={appointment} />
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-900 dark:text-white">
              {appointment.patientName}
            </p>
            <p className="truncate text-xs text-slate-500">{appointment.patientEmail}</p>
          </div>
        </div>
        <ActionButtons
          appointment={appointment}
          canModify={canModify}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>

      <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          <Stethoscope className="h-4 w-4 shrink-0 text-slate-400" />
          <span className="truncate">Dr. {appointment.doctorName}</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
          <span className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
            {new Date(appointment.appointmentDate).toLocaleDateString()}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-slate-400" />
            {appointment.appointmentTime}
          </span>
        </div>
        {appointment.slot && (
          <p className="text-xs text-slate-500">{appointment.slot}</p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <StatusBadge status={appointment.status} />
        <PriorityBadge priority={appointment.priority} />
      </div>

      {!isDoctor && appointment.aiSuggestedDepartment && (
        <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400">
          <span className="font-medium text-slate-700 dark:text-slate-300">AI Dept: </span>
          {appointment.aiSuggestedDepartment}
        </p>
      )}
    </article>
  );
}

export default function AppointmentTable({
  appointments,
  onEdit,
  onDelete,
  onView,
}) {
  const { user } = useSelector((state) => state.auth);
  const canModify = [ROLES.ADMIN, ROLES.RECEPTIONIST].includes(user?.role);
  const isDoctor = user?.role === ROLES.DOCTOR;

  const sharedProps = {
    isDoctor,
    canModify,
    onView,
    onEdit,
    onDelete,
  };

  return (
    <>
      {/* Mobile: card list */}
      <div className="space-y-3 md:hidden">
        {appointments.map((apt) => (
          <AppointmentCard key={apt._id} appointment={apt} {...sharedProps} />
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white md:block dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <tr>
              <th className="px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Patient</th>
              <th className="px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Doctor</th>
              <th className="px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Date</th>
              <th className="px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Time</th>
              <th className="px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Status</th>
              <th className="px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Priority</th>
              {!isDoctor && (
                <th className="px-4 py-3 font-medium text-slate-600 dark:text-slate-400">AI Dept</th>
              )}
              <th className="px-4 py-3 font-medium text-slate-600 dark:text-slate-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {appointments.map((apt) => (
              <tr key={apt._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <PatientAvatar appointment={apt} />
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900 dark:text-white">
                        {apt.patientName}
                      </p>
                      <p className="truncate text-xs text-slate-500">{apt.patientEmail}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                  {apt.doctorName}
                </td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                  {new Date(apt.appointmentDate).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                  {apt.appointmentTime}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={apt.status} />
                </td>
                <td className="px-4 py-3">
                  <PriorityBadge priority={apt.priority} />
                </td>
                {!isDoctor && (
                  <td className="max-w-[120px] truncate px-4 py-3 text-slate-600 dark:text-slate-400">
                    {apt.aiSuggestedDepartment || "-"}
                  </td>
                )}
                <td className="px-4 py-3">
                  <ActionButtons
                    appointment={apt}
                    canModify={canModify}
                    onView={onView}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

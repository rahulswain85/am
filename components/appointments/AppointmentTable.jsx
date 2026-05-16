"use client";

import Image from "next/image";
import { Pencil, Trash2, Eye } from "lucide-react";
import { useSelector } from "react-redux";
import { StatusBadge, PriorityBadge } from "@/components/ui/StatusBadge";
import { ROLES } from "@/lib/constants";
import { UPLOADS_URL } from "@/lib/constants";

export default function AppointmentTable({
  appointments,
  onEdit,
  onDelete,
  onView,
}) {
  const { user } = useSelector((state) => state.auth);
  const canModify = [ROLES.ADMIN, ROLES.RECEPTIONIST].includes(user?.role);
  const isDoctor = user?.role === ROLES.DOCTOR;

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <table className="w-full min-w-[800px] text-left text-sm">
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
                  {apt.patientImage ? (
                    <Image
                      src={`${UPLOADS_URL}${apt.patientImage}`}
                      alt={apt.patientName}
                      width={36}
                      height={36}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                      {apt.patientName?.charAt(0)}
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {apt.patientName}
                    </p>
                    <p className="text-xs text-slate-500">{apt.patientEmail}</p>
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
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onView(apt)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                    title="View details"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  {canModify && (
                    <>
                      <button
                        onClick={() => onEdit(apt)}
                        className="rounded-lg p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDelete(apt)}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

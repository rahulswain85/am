"use client";

import { useSelector } from "react-redux";
import { useGetAppointmentsQuery } from "@/store/api/appointmentApi";
import { ROLES } from "@/lib/constants";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { Calendar, Clock, CheckCircle, AlertCircle } from "lucide-react";

export default function DashboardPage() {
  const { user } = useSelector((state) => state.auth);
  const { data, isLoading, isError } = useGetAppointmentsQuery({ limit: 100 });

  const appointments = data?.data?.appointments || [];

  const stats = {
    total: appointments.length,
    pending: appointments.filter((a) => a.status === "pending").length,
    confirmed: appointments.filter((a) => a.status === "confirmed").length,
    completed: appointments.filter((a) => a.status === "completed").length,
  };

  const roleMessages = {
    [ROLES.ADMIN]: "You have full access to manage users and appointments.",
    [ROLES.RECEPTIONIST]: "Create and manage patient appointments.",
    [ROLES.DOCTOR]: `Viewing appointments assigned to Dr. ${user?.doctorName || "you"}.`,
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700 dark:border-red-900 dark:bg-red-900/20 dark:text-red-400">
        Failed to load dashboard data. Please try again.
      </div>
    );
  }

  const statCards = [
    { label: "Total", value: stats.total, icon: Calendar, color: "blue" },
    { label: "Pending", value: stats.pending, icon: Clock, color: "amber" },
    { label: "Confirmed", value: stats.confirmed, icon: AlertCircle, color: "indigo" },
    { label: "Completed", value: stats.completed, icon: CheckCircle, color: "emerald" },
  ];

  const colorMap = {
    blue: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    amber: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
    indigo: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400",
    emerald: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Welcome, {user?.name}
        </h2>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          {roleMessages[user?.role]}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
                    {stat.value}
                  </p>
                </div>
                <div className={`rounded-xl p-3 ${colorMap[stat.color]}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-semibold text-slate-900 dark:text-white">
          Recent Appointments
        </h3>
        {appointments.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">No appointments yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
            {appointments.slice(0, 5).map((apt) => (
              <li key={apt._id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {apt.patientName}
                  </p>
                  <p className="text-sm text-slate-500">
                    Dr. {apt.doctorName} &middot;{" "}
                    {new Date(apt.appointmentDate).toLocaleDateString()}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs capitalize dark:bg-slate-800">
                  {apt.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

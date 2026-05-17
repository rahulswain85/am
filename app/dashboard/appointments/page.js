"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { Plus, Search } from "lucide-react";
import {
  useGetAppointmentsQuery,
  useCreateAppointmentMutation,
  useUpdateAppointmentMutation,
  useDeleteAppointmentMutation,
} from "@/store/api/appointmentApi";
import { ROLES, APPOINTMENT_STATUS } from "@/lib/constants";
import AppointmentTable from "@/components/appointments/AppointmentTable";
import AppointmentModal from "@/components/appointments/AppointmentModal";
import AppointmentDetail from "@/components/appointments/AppointmentDetail";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import EmptyState from "@/components/ui/EmptyState";
import toast from "react-hot-toast";

export default function AppointmentsPage() {
  const { user } = useSelector((state) => state.auth);
  const canCreate = [ROLES.ADMIN, ROLES.RECEPTIONIST].includes(user?.role);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [viewAppointment, setViewAppointment] = useState(null);

  const { data, isLoading, isError, refetch } = useGetAppointmentsQuery({
    page,
    limit: 10,
    search: debouncedSearch || undefined,
    status: statusFilter || undefined,
  });

  const [createAppointment, { isLoading: isCreating }] =
    useCreateAppointmentMutation();
  const [updateAppointment, { isLoading: isUpdating }] =
    useUpdateAppointmentMutation();
  const [deleteAppointment] = useDeleteAppointmentMutation();

  const handleSearch = (e) => {
    e.preventDefault();
    setDebouncedSearch(search);
    setPage(1);
  };

  const handleCreate = () => {
    setSelectedAppointment(null);
    setModalOpen(true);
  };

  const handleEdit = (appointment) => {
    setSelectedAppointment(appointment);
    setModalOpen(true);
  };

  const handleDelete = async (appointment) => {
    if (!confirm(`Delete appointment for ${appointment.patientName}?`)) return;

    try {
      await deleteAppointment(appointment._id).unwrap();
      toast.success("Appointment deleted");
    } catch (err) {
      toast.error(err?.data?.message || "Delete failed");
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (selectedAppointment) {
        await updateAppointment({
          id: selectedAppointment._id,
          formData,
        }).unwrap();
        toast.success("Appointment updated");
      } else {
        await createAppointment(formData).unwrap();
        toast.success("Appointment created");
      }
      setModalOpen(false);
      refetch();
    } catch (err) {
      const messages = err?.data?.errors;
      if (Array.isArray(messages)) {
        messages.forEach((m) => toast.error(m));
      } else {
        toast.error(err?.data?.message || "Operation failed");
      }
    }
  };

  const appointments = data?.data?.appointments || [];
  const pagination = data?.data?.pagination || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Appointments
        </h2>
        {canCreate && (
          <button
            onClick={handleCreate}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            New Appointment
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row">
        <form onSubmit={handleSearch} className="flex w-full flex-col gap-2 sm:flex-1 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search patients, doctors, symptoms..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-3 text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
          >
            Search
          </button>
        </form>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white"
        >
          <option value="">All Statuses</option>
          {APPOINTMENT_STATUS.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      ) : isError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700 dark:border-red-900 dark:bg-red-900/20">
          Failed to load appointments.
        </div>
      ) : appointments.length === 0 ? (
        <EmptyState
          title="No appointments found"
          description={
            canCreate
              ? "Create your first appointment to get started."
              : "No appointments match your filters."
          }
          action={
            canCreate ? (
              <button
                onClick={handleCreate}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white"
              >
                Create Appointment
              </button>
            ) : null
          }
        />
      ) : (
        <>
          <AppointmentTable
            appointments={appointments}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={setViewAppointment}
          />

          {pagination.pages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm disabled:opacity-50 dark:border-slate-600"
              >
                Previous
              </button>
              <span className="text-sm text-slate-600 dark:text-slate-400">
                Page {page} of {pagination.pages}
              </span>
              <button
                disabled={page >= pagination.pages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm disabled:opacity-50 dark:border-slate-600"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      <AppointmentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedAppointment ? "Edit Appointment" : "New Appointment"}
        appointment={selectedAppointment}
        onSubmit={handleSubmit}
        isLoading={isCreating || isUpdating}
      />

      <AppointmentDetail
        appointment={viewAppointment}
        onClose={() => setViewAppointment(null)}
      />
    </div>
  );
}

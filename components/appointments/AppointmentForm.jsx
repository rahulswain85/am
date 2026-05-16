"use client";

import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  APPOINTMENT_STATUS,
  APPOINTMENT_PRIORITY,
  SLOTS,
  ROLES,
} from "@/lib/constants";

const initialForm = {
  patientName: "",
  patientEmail: "",
  symptoms: "",
  doctorName: "",
  slot: SLOTS[0],
  appointmentTime: "",
  appointmentDate: "",
  priority: "medium",
  status: "pending",
};

export default function AppointmentForm({
  appointment,
  onSubmit,
  onCancel,
  isLoading,
}) {
  const { user } = useSelector((state) => state.auth);
  const isReceptionist = user?.role === ROLES.RECEPTIONIST;
  const isEdit = !!appointment;

  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (appointment) {
      setForm({
        patientName: appointment.patientName || "",
        patientEmail: appointment.patientEmail || "",
        symptoms: appointment.symptoms || "",
        doctorName: appointment.doctorName || "",
        slot: appointment.slot || SLOTS[0],
        appointmentTime: appointment.appointmentTime || "",
        appointmentDate: appointment.appointmentDate
          ? new Date(appointment.appointmentDate).toISOString().split("T")[0]
          : "",
        priority: appointment.priority || "medium",
        status: appointment.status || "pending",
      });
    }
  }, [appointment]);

  const validate = () => {
    const newErrors = {};
    if (!form.patientName.trim()) newErrors.patientName = "Patient name is required";
    if (!isEdit || !isReceptionist) {
      if (!form.patientEmail.trim()) newErrors.patientEmail = "Email is required";
      else if (!/^\S+@\S+\.\S+$/.test(form.patientEmail))
        newErrors.patientEmail = "Invalid email";
      if (!form.symptoms.trim()) newErrors.symptoms = "Symptoms are required";
      if (!form.doctorName.trim()) newErrors.doctorName = "Doctor name is required";
    }
    if (!form.slot) newErrors.slot = "Slot is required";
    if (!form.appointmentTime.trim())
      newErrors.appointmentTime = "Appointment time is required";
    if (!form.appointmentDate) newErrors.appointmentDate = "Date is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const formData = new FormData();

    if (isReceptionist && isEdit) {
      formData.append("patientName", form.patientName);
      formData.append("slot", form.slot);
      formData.append("appointmentTime", form.appointmentTime);
      formData.append("appointmentDate", form.appointmentDate);
    } else {
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });
    }

    if (image) formData.append("patientImage", image);

    onSubmit(formData);
  };

  const showFullForm = !isEdit || !isReceptionist;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Patient Name"
          name="patientName"
          value={form.patientName}
          onChange={handleChange}
          error={errors.patientName}
          required
        />

        {showFullForm && (
          <>
            <Field
              label="Patient Email"
              name="patientEmail"
              type="email"
              value={form.patientEmail}
              onChange={handleChange}
              error={errors.patientEmail}
              required
            />
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Symptoms
              </label>
              <textarea
                name="symptoms"
                value={form.symptoms}
                onChange={handleChange}
                rows={3}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white"
              />
              {errors.symptoms && (
                <p className="mt-1 text-xs text-red-500">{errors.symptoms}</p>
              )}
            </div>
            <Field
              label="Doctor Name"
              name="doctorName"
              value={form.doctorName}
              onChange={handleChange}
              error={errors.doctorName}
              required
            />
          </>
        )}

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Slot
          </label>
          <select
            name="slot"
            value={form.slot}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          >
            {SLOTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <Field
          label="Appointment Time"
          name="appointmentTime"
          placeholder="e.g. 10:30 AM"
          value={form.appointmentTime}
          onChange={handleChange}
          error={errors.appointmentTime}
          required
        />

        <Field
          label="Appointment Date"
          name="appointmentDate"
          type="date"
          value={form.appointmentDate}
          onChange={handleChange}
          error={errors.appointmentDate}
          required
        />

        {showFullForm && (
          <>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Priority
              </label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white"
              >
                {APPOINTMENT_PRIORITY.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white"
              >
                {APPOINTMENT_STATUS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Patient Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files?.[0] || null)}
                className="w-full text-sm text-slate-500 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-900/30 dark:file:text-blue-400"
              />
            </div>
          </>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? "Saving..." : isEdit ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}

function Field({ label, name, type = "text", value, onChange, error, required, placeholder }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900 dark:text-white"
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

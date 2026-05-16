import { baseApi } from "./baseApi";

export const appointmentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAppointments: builder.query({
      query: (params) => ({
        url: "/appointments",
        params,
      }),
      providesTags: (result) =>
        result?.data?.appointments
          ? [
              ...result.data.appointments.map(({ _id }) => ({
                type: "Appointment",
                id: _id,
              })),
              { type: "Appointment", id: "LIST" },
            ]
          : [{ type: "Appointment", id: "LIST" }],
    }),
    getAppointmentById: builder.query({
      query: (id) => `/appointments/${id}`,
      providesTags: (result, error, id) => [{ type: "Appointment", id }],
    }),
    createAppointment: builder.mutation({
      query: (formData) => ({
        url: "/appointments",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: [{ type: "Appointment", id: "LIST" }],
    }),
    updateAppointment: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/appointments/${id}`,
        method: "PATCH",
        body: formData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Appointment", id },
        { type: "Appointment", id: "LIST" },
      ],
    }),
    deleteAppointment: builder.mutation({
      query: (id) => ({
        url: `/appointments/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Appointment", id: "LIST" }],
    }),
  }),
});

export const {
  useGetAppointmentsQuery,
  useGetAppointmentByIdQuery,
  useCreateAppointmentMutation,
  useUpdateAppointmentMutation,
  useDeleteAppointmentMutation,
} = appointmentApi;

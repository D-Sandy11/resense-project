import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { APPOINTMENT_TYPES_URL } from "@/utils/constants/urlConstant";
import {
  ApiAppointmentResponse,
  IAppointment,
  IAppointmentResponse,
  IFetchEmployeeRequest,
  IShowAppointmentResponse,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const appointmentApi = createApi({
  reducerPath: "appointmentApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["appointment"],
  endpoints: (builder) => ({
    addAppointmentType: builder.mutation<ApiAppointmentResponse, IAppointment>({
      query: (data) => ({
        url: APPOINTMENT_TYPES_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["appointment"],
    }),
    updateAppointmentType: builder.mutation<ApiAppointmentResponse, { id: string; data: IAppointment }>({
      query: ({ id, data }) => ({
        url: `${APPOINTMENT_TYPES_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["appointment"],
    }),
    listAppointmentType: builder.query<IAppointmentResponse, void>({
      query: (data) => ({
        url: APPOINTMENT_TYPES_URL,
        method: GET,
        data,
      }),
      providesTags: ["appointment"],
    }),
    showAppointmentType: builder.query<IShowAppointmentResponse, IFetchEmployeeRequest>({
      query: (data) => ({
        url: `${APPOINTMENT_TYPES_URL}/${data.uid}`,
        method: GET,
        data,
      }),
    }),
    deleteAppointmentType: builder.mutation<ApiAppointmentResponse, string>({
      query: (id) => ({
        url: `${APPOINTMENT_TYPES_URL}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["appointment"],
    }),
  }),
  refetchOnFocus: true,
});

export const {
  useAddAppointmentTypeMutation,
  useDeleteAppointmentTypeMutation,
  useListAppointmentTypeQuery,
  useShowAppointmentTypeQuery,
  useUpdateAppointmentTypeMutation,
} = appointmentApi;

export default appointmentApi;

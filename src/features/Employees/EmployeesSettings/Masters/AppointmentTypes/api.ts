import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { APPOINTMENT_TYPES_URL, EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";
import {
  ApiAppointmentResponse,
  IAppointmentResponse,
  IAppointmentTypePayload,
  IBulkUploadResponse,
  IFetchEmployeeRequest,
  IShowAppointmentResponse,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { APPOINTMENT_TYPES } = API_TAG_TYPES;
const { DOWNLOAD_BULK_APPOINTMENT_TYPES, UPLOAD_BULK_APPOINTMENT_TYPES, DOWNLOAD_APPOINTMENT_TYPES_REPORT } =
  EMPLOYEE_MASTERS;

const appointmentApi = createApi({
  reducerPath: "appointmentApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [APPOINTMENT_TYPES],
  endpoints: (builder) => ({
    addAppointmentType: builder.mutation<ApiAppointmentResponse, IAppointmentTypePayload>({
      query: (data) => ({
        url: APPOINTMENT_TYPES_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [APPOINTMENT_TYPES],
    }),
    updateAppointmentType: builder.mutation<ApiAppointmentResponse, { id: string; data: IAppointmentTypePayload }>({
      query: ({ id, data }) => ({
        url: `${APPOINTMENT_TYPES_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [APPOINTMENT_TYPES],
    }),
    listAppointmentType: builder.query<IAppointmentResponse, void>({
      query: (data) => ({
        url: APPOINTMENT_TYPES_URL,
        method: GET,
        data,
      }),
      providesTags: [APPOINTMENT_TYPES],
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
      invalidatesTags: [APPOINTMENT_TYPES],
    }),

    downloadBulkAppointmentTypeCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_APPOINTMENT_TYPES}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    uploadBulkAppointmentTypeData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formDataObj) => ({
        url: `${UPLOAD_BULK_APPOINTMENT_TYPES}/upload`,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
    }),

    importBulkAppointmentTypeData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formData) => ({
        url: `${UPLOAD_BULK_APPOINTMENT_TYPES}/import`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [APPOINTMENT_TYPES],
    }),

    downloadAppointmentTypesReport: builder.mutation<Blob, void>({
      query: () => ({
        url: DOWNLOAD_APPOINTMENT_TYPES_REPORT,
        method: GET,
        responseType: "blob",
      }),
    }),
  }),
});

export const {
  useAddAppointmentTypeMutation,
  useDeleteAppointmentTypeMutation,
  useListAppointmentTypeQuery,
  useShowAppointmentTypeQuery,
  useUpdateAppointmentTypeMutation,
  useLazyDownloadBulkAppointmentTypeCreateTemplateQuery,
  useUploadBulkAppointmentTypeDataMutation,
  useImportBulkAppointmentTypeDataMutation,
  useDownloadAppointmentTypesReportMutation,
} = appointmentApi;

export default appointmentApi;

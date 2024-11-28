import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";
import {
  IMaritalStatusDropdownData,
  IMaritalStatusFetchData,
  IMaritalStatusPayload,
  IMaritalStatusResponseData,
  IMaritalStatusSingleFetchData,
} from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/MaritalStatus";
import { IBulkUploadResponse } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";

const { MARITAL_STATUS } = API_TAG_TYPES;
const { EMP_MARITAL_STATUS, DOWNLOAD_BULK_MARITAL_STATUS, UPLOAD_BULK_MARITAL_STATUS, DOWNLOAD_MARITAL_STATUS_REPORT } =
  EMPLOYEE_MASTERS;

const maritalStatusApi = createApi({
  reducerPath: "maritalStatusApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [MARITAL_STATUS],

  endpoints: (builder) => ({
    createMaritalStatuses: builder.mutation<IMaritalStatusResponseData, IMaritalStatusPayload>({
      query: (data) => ({
        url: EMP_MARITAL_STATUS,
        method: POST,
        data: { marital_status: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [MARITAL_STATUS],
    }),

    fetchMaritalStatuses: builder.query<IMaritalStatusFetchData, void>({
      query: () => ({
        url: EMP_MARITAL_STATUS,
        method: GET,
      }),
      providesTags: [MARITAL_STATUS],
    }),

    fetchSingleMaritalStatus: builder.query<IMaritalStatusSingleFetchData, { uid: string }>({
      query: ({ uid }) => ({
        url: `${EMP_MARITAL_STATUS}/${uid}`,
        method: GET,
      }),
    }),

    deleteMaritalStatus: builder.mutation<IMaritalStatusSingleFetchData, string>({
      query: (uid) => ({
        url: `${EMP_MARITAL_STATUS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [MARITAL_STATUS],
    }),

    updateMaritalStatus: builder.mutation<
      IMaritalStatusSingleFetchData,
      { uid: string; marital_status: IMaritalStatusPayload }
    >({
      query: (data) => ({
        url: `${EMP_MARITAL_STATUS}/${data?.uid}`,
        method: PUT,
        data: { marital_status: data.marital_status },
        showSuccesNotification: true,
      }),
      invalidatesTags: [MARITAL_STATUS],
    }),

    downloadBulkMaritalStatusCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_MARITAL_STATUS}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    uploadBulkMaritalStatusData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formDataObj) => ({
        url: `${UPLOAD_BULK_MARITAL_STATUS}/upload`,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
    }),

    importBulkMaritalStatusData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formData) => ({
        url: `${UPLOAD_BULK_MARITAL_STATUS}/import`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [MARITAL_STATUS],
    }),

    downloadMaritalStatusesReport: builder.mutation<Blob, void>({
      query: () => ({
        url: DOWNLOAD_MARITAL_STATUS_REPORT,
        method: GET,
        responseType: "blob",
      }),
    }),

    fetchMaritalStatusDropdownData: builder.query<IMaritalStatusDropdownData, void>({
      query: () => ({
        url: `${EMP_MARITAL_STATUS}/?type=f`,
        method: GET,
      }),
      providesTags: [MARITAL_STATUS],
    }),
  }),
});

export const {
  useCreateMaritalStatusesMutation,
  useFetchMaritalStatusesQuery,
  useFetchSingleMaritalStatusQuery,
  useDeleteMaritalStatusMutation,
  useUpdateMaritalStatusMutation,

  useLazyDownloadBulkMaritalStatusCreateTemplateQuery,
  useImportBulkMaritalStatusDataMutation,
  useUploadBulkMaritalStatusDataMutation,
  useDownloadMaritalStatusesReportMutation,
  useFetchMaritalStatusDropdownDataQuery,
} = maritalStatusApi;

export default maritalStatusApi;

import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { DESIGNATION_REORDER_URL, DESIGNATION_URL, EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";

import {
  IDesignationResponse,
  IFetchEmployeeRequest,
  ApiDesignationtResponse,
  IDesignationReOrder,
  IDesignationPayload,
  IBulkUploadResponse,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { DESIGNATIONS } = API_TAG_TYPES;
const { DOWNLOAD_BULK_DESIGNATIONS, UPLOAD_BULK_DESIGNATIONS, DOWNLOAD_DESIGNATIONS_REPORT } = EMPLOYEE_MASTERS;

const designationApi = createApi({
  reducerPath: "designationApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [DESIGNATIONS],
  endpoints: (builder) => ({
    addDesignation: builder.mutation<ApiDesignationtResponse, IDesignationPayload>({
      query: (data) => ({
        url: DESIGNATION_URL,
        method: POST,
        data: { designation: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [DESIGNATIONS],
    }),
    updateDesignationOrder: builder.mutation<ApiDesignationtResponse, IDesignationReOrder>({
      query: (data) => ({
        url: DESIGNATION_REORDER_URL,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [DESIGNATIONS],
    }),
    updateDesignation: builder.mutation<ApiDesignationtResponse, { id: string; data: IDesignationPayload }>({
      query: ({ id, data }) => ({
        url: `${DESIGNATION_URL}/${id}`,
        method: PUT,
        data: { designation: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [DESIGNATIONS],
    }),
    listDesignation: builder.query<IDesignationResponse, void>({
      query: (data) => ({
        url: DESIGNATION_URL,
        method: GET,
        data,
      }),
      providesTags: [DESIGNATIONS],
    }),
    showDesignation: builder.query<IDesignationResponse, IFetchEmployeeRequest>({
      query: (data) => ({
        url: `${DESIGNATION_URL}/${data.uid}`,
        method: GET,
        data,
      }),
    }),
    deleteDesignation: builder.mutation<ApiDesignationtResponse, string>({
      query: (id) => ({
        url: `${DESIGNATION_URL}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [DESIGNATIONS],
    }),

    downloadBulkDesignationCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_DESIGNATIONS}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    uploadBulkDesignationData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formDataObj) => ({
        url: `${UPLOAD_BULK_DESIGNATIONS}/upload`,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
    }),

    importBulkDesignationData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formData) => ({
        url: `${UPLOAD_BULK_DESIGNATIONS}/import`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [DESIGNATIONS],
    }),

    downloadDesignationsReport: builder.mutation<Blob, void>({
      query: () => ({
        url: DOWNLOAD_DESIGNATIONS_REPORT,
        method: GET,
        responseType: "blob",
      }),
    }),
  }),
});

export const {
  useAddDesignationMutation,
  useDeleteDesignationMutation,
  useListDesignationQuery,
  useShowDesignationQuery,
  useUpdateDesignationMutation,
  useUpdateDesignationOrderMutation,
  useLazyDownloadBulkDesignationCreateTemplateQuery,
  useUploadBulkDesignationDataMutation,
  useImportBulkDesignationDataMutation,
  useDownloadDesignationsReportMutation,
} = designationApi;

export default designationApi;

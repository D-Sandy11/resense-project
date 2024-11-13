import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import {
  ICasteListResponse,
  ICasteResponseData,
  ICasteSingleFetchData,
  ICastesPayload,
} from "@/features/Employees/EmployeesSettings/Masters/Castes/Castes";
import { IBulkUploadResponse } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";

const { CASTES, RELIGIONS } = API_TAG_TYPES;
const { EMP_CASTES, DOWNLOAD_BULK_CASTES, UPLOAD_BULK_CASTES, DOWNLOAD_CASTES_REPORT } = EMPLOYEE_MASTERS;

const castesApi = createApi({
  reducerPath: "castesApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [CASTES, RELIGIONS],

  endpoints: (builder) => ({
    createCastes: builder.mutation<ICasteResponseData, ICastesPayload>({
      query: (data) => ({
        url: EMP_CASTES,
        method: POST,
        data: { caste: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [CASTES],
    }),

    fetchCastes: builder.query<ICasteListResponse, void>({
      query: () => ({
        url: EMP_CASTES,
        method: GET,
      }),
      providesTags: [CASTES],
    }),

    fetchSingleCaste: builder.query<ICasteSingleFetchData, { uid: string }>({
      query: ({ uid }) => ({
        url: `${EMP_CASTES}/${uid}`,
        method: GET,
      }),
    }),

    deleteCaste: builder.mutation<ICasteSingleFetchData, string>({
      query: (uid) => ({
        url: `${EMP_CASTES}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [CASTES],
    }),

    updateCaste: builder.mutation<ICasteSingleFetchData, { uid: string; caste: ICastesPayload }>({
      query: (data) => ({
        url: `${EMP_CASTES}/${data?.uid}`,
        method: PUT,
        data: { caste: data.caste },
        showSuccesNotification: true,
      }),
      invalidatesTags: [CASTES],
    }),

    downloadBulkCasteCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_CASTES}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    uploadBulkCastesData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formDataObj) => ({
        url: `${UPLOAD_BULK_CASTES}/upload`,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
    }),

    importBulkCastesData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formData) => ({
        url: `${UPLOAD_BULK_CASTES}/import`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [CASTES],
    }),

    downloadCastesReport: builder.mutation<Blob, void>({
      query: () => ({
        url: DOWNLOAD_CASTES_REPORT,
        method: GET,
        responseType: "blob",
      }),
    }),
  }),
});

export const {
  useCreateCastesMutation,
  useFetchCastesQuery,
  useFetchSingleCasteQuery,
  useDeleteCasteMutation,
  useUpdateCasteMutation,

  useLazyDownloadBulkCasteCreateTemplateQuery,
  useImportBulkCastesDataMutation,
  useUploadBulkCastesDataMutation,
  useDownloadCastesReportMutation,
} = castesApi;

export default castesApi;

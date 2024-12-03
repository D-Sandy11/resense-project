import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";
import {
  IMotherTongueFetchData,
  IMotherTongueResponseData,
  IMotherTonguesDropdownData,
  IMotherTongueSingleFetchData,
  IMotherTonguesPayload,
} from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/MotherTongues";
import { IBulkUploadResponse } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";

const { MOTHER_TONGUES } = API_TAG_TYPES;
const { EMP_MOTHER_TONGUES, DOWNLOAD_BULK_MOTHER_TONGUES, UPLOAD_BULK_MOTHER_TONGUE, DOWNLOAD_MOTHER_TONGUES_REPORT } =
  EMPLOYEE_MASTERS;

const motherTonguesApi = createApi({
  reducerPath: "motherTonguesApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [MOTHER_TONGUES],

  endpoints: (builder) => ({
    createMotherTongues: builder.mutation<IMotherTongueResponseData, IMotherTonguesPayload>({
      query: (data) => ({
        url: EMP_MOTHER_TONGUES,
        method: POST,
        data: { mother_tongue: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [MOTHER_TONGUES],
    }),

    fetchMotherTongues: builder.query<IMotherTongueFetchData, void>({
      query: () => ({
        url: EMP_MOTHER_TONGUES,
        method: GET,
      }),
      providesTags: [MOTHER_TONGUES],
    }),

    fetchSingleMotherTongue: builder.query<IMotherTongueSingleFetchData, { uid: string }>({
      query: ({ uid }) => ({
        url: `${EMP_MOTHER_TONGUES}/${uid}`,
        method: GET,
      }),
    }),

    deleteMotherTongue: builder.mutation<IMotherTongueSingleFetchData, string>({
      query: (uid) => ({
        url: `${EMP_MOTHER_TONGUES}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [MOTHER_TONGUES],
    }),

    updateMotherTongue: builder.mutation<
      IMotherTongueSingleFetchData,
      { uid: string; mother_tongue: IMotherTonguesPayload }
    >({
      query: (data) => ({
        url: `${EMP_MOTHER_TONGUES}/${data?.uid}`,
        method: PUT,
        // TODO: try just taking the data here.
        data: { mother_tongue: data.mother_tongue },
        showSuccesNotification: true,
      }),
      invalidatesTags: [MOTHER_TONGUES],
    }),

    downloadBulkCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_MOTHER_TONGUES}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    uploadBulkMotherTonguesData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formDataObj) => ({
        url: `${UPLOAD_BULK_MOTHER_TONGUE}/upload`,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
    }),

    importBulkMotherTongueData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formData) => ({
        url: `${UPLOAD_BULK_MOTHER_TONGUE}/import`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [MOTHER_TONGUES],
    }),

    downloadMotherTonguesReport: builder.mutation<Blob, void>({
      query: () => ({
        url: DOWNLOAD_MOTHER_TONGUES_REPORT,
        method: GET,
        responseType: "blob",
      }),
    }),

    fetchMotherTonguesDropdownData: builder.query<IMotherTonguesDropdownData, void>({
      query: () => ({
        url: `${EMP_MOTHER_TONGUES}/?type=f`,
        method: GET,
      }),
      providesTags: [MOTHER_TONGUES],
    }),
  }),
});

export const {
  useCreateMotherTonguesMutation,
  useFetchMotherTonguesQuery,
  useFetchSingleMotherTongueQuery,
  useDeleteMotherTongueMutation,
  useUpdateMotherTongueMutation,

  useLazyDownloadBulkCreateTemplateQuery,
  useUploadBulkMotherTonguesDataMutation,
  useImportBulkMotherTongueDataMutation,
  useDownloadMotherTonguesReportMutation,
  useFetchMotherTonguesDropdownDataQuery,
} = motherTonguesApi;

export default motherTonguesApi;

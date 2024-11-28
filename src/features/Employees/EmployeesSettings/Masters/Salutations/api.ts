import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";
import {
  IBulkUploadResponse,
  ISalutationFetchData,
  ISalutationResponseData,
  ISalutationsPayload,
  ISalutationsSingleFetchData,
  ISalutationDropdownData,
} from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";

const { SALUTATIONS } = API_TAG_TYPES;
const { EMP_SALUTATIONS, DOWNLOAD_BULK_SALUTATIONS, UPLOAD_BULK_SALUTATION, DOWNLOAD_SALUTATIONS_REPORT } =
  EMPLOYEE_MASTERS;

const salutationsApi = createApi({
  reducerPath: "salutationsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [SALUTATIONS],

  endpoints: (builder) => ({
    createSalutations: builder.mutation<ISalutationResponseData, ISalutationsPayload>({
      query: (data) => ({
        url: EMP_SALUTATIONS,
        method: POST,
        data: { salutation: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [SALUTATIONS],
    }),

    fetchSalutations: builder.query<ISalutationFetchData, void>({
      query: () => ({
        url: EMP_SALUTATIONS,
        method: GET,
      }),
      providesTags: [SALUTATIONS],
    }),

    fetchSingleSalutation: builder.query<ISalutationsSingleFetchData, { uid: string }>({
      query: ({ uid }) => {
        return {
          url: `${EMP_SALUTATIONS}/${uid}`,
          method: GET,
        };
      },
    }),

    deleteSalutation: builder.mutation<ISalutationsSingleFetchData, string>({
      query: (uid) => ({
        url: `${EMP_SALUTATIONS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [SALUTATIONS],
    }),

    updateSalutation: builder.mutation<ISalutationsSingleFetchData, { uid: string; salutation: ISalutationsPayload }>({
      query: (data) => ({
        url: `${EMP_SALUTATIONS}/${data?.uid}`,
        method: PUT,
        data: { salutation: data.salutation },
        showSuccesNotification: true,
      }),
      invalidatesTags: [SALUTATIONS],
    }),

    downloadBulkSalutationCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_SALUTATIONS}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    uploadBulkSalutationsData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formDataObj) => ({
        url: `${UPLOAD_BULK_SALUTATION}/upload`,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
    }),

    importBulkSalutationData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formData) => ({
        url: `${UPLOAD_BULK_SALUTATION}/import`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [SALUTATIONS],
    }),

    downloadSalutationsReport: builder.mutation<Blob, void>({
      query: () => ({
        url: DOWNLOAD_SALUTATIONS_REPORT,
        method: GET,
        responseType: "blob",
      }),
    }),

    fetchSalutationsDropdownData: builder.query<ISalutationDropdownData, void>({
      query: () => ({
        url: `${EMP_SALUTATIONS}/?type=f`,
        method: GET,
      }),
      providesTags: [SALUTATIONS],
    }),
  }),
});

export const {
  useCreateSalutationsMutation,
  useFetchSalutationsQuery,
  useFetchSingleSalutationQuery,
  useDeleteSalutationMutation,
  useUpdateSalutationMutation,
  useLazyDownloadBulkSalutationCreateTemplateQuery,
  useUploadBulkSalutationsDataMutation,
  useImportBulkSalutationDataMutation,
  useDownloadSalutationsReportMutation,
  useFetchSalutationsDropdownDataQuery,
} = salutationsApi;

export default salutationsApi;

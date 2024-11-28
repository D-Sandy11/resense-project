import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";
import {
  ICasteCategoriesDropdownData,
  ICasteCategoriesPayload,
  ICasteCategoryFetchResponseData,
  ICasteCategoryResponseData,
  ICasteCategorySingleFetchData,
} from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/CasteCategories";
import { IBulkUploadResponse } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";

const { CASTE_CATEGORIES } = API_TAG_TYPES;
const {
  EMP_CASTE_CATEGORIES,
  UPLOAD_BULK_CASTE_CATEGORIES,
  DOWNLOAD_BULK_CASTE_CATEGORIES,
  DOWNLOAD_CASTE_CATEGORIES_REPORT,
} = EMPLOYEE_MASTERS;

const casteCategoriesApi = createApi({
  reducerPath: "casteCategoriesApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [CASTE_CATEGORIES],

  endpoints: (builder) => ({
    createCasteCategories: builder.mutation<ICasteCategoryResponseData, ICasteCategoriesPayload>({
      query: (data) => ({
        url: EMP_CASTE_CATEGORIES,
        method: POST,
        data: { caste_category: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [CASTE_CATEGORIES],
    }),

    fetchCasteCategories: builder.query<ICasteCategoryFetchResponseData, void>({
      query: () => ({
        url: EMP_CASTE_CATEGORIES,
        method: GET,
      }),
      providesTags: [CASTE_CATEGORIES],
    }),

    fetchSingleCasteCategory: builder.query<ICasteCategorySingleFetchData, { uid: string }>({
      query: ({ uid }) => ({
        url: `${EMP_CASTE_CATEGORIES}/${uid}`,
        method: GET,
      }),
    }),

    deleteCasteCategory: builder.mutation<ICasteCategorySingleFetchData, string>({
      query: (uid) => ({
        url: `${EMP_CASTE_CATEGORIES}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [CASTE_CATEGORIES],
    }),

    updateCasteCategory: builder.mutation<
      ICasteCategorySingleFetchData,
      { uid: string; caste_category: ICasteCategoriesPayload }
    >({
      query: (data) => ({
        url: `${EMP_CASTE_CATEGORIES}/${data?.uid}`,
        method: PUT,
        data: { caste_category: data.caste_category },
        showSuccesNotification: true,
      }),
      invalidatesTags: [CASTE_CATEGORIES],
    }),

    downloadBulkCasteCategoriesCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_CASTE_CATEGORIES}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    uploadBulkCasteCategoriesData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formDataObj) => ({
        url: `${UPLOAD_BULK_CASTE_CATEGORIES}/upload`,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
    }),

    importBulkCasteCategoriesData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formData) => ({
        url: `${UPLOAD_BULK_CASTE_CATEGORIES}/import`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [CASTE_CATEGORIES],
    }),

    downloadCasteCategoriesReport: builder.mutation<Blob, void>({
      query: () => ({
        url: DOWNLOAD_CASTE_CATEGORIES_REPORT,
        method: GET,
        responseType: "blob",
      }),
    }),

    fetchCasteCategoriesDropdownData: builder.query<ICasteCategoriesDropdownData, void>({
      query: () => ({
        url: `${EMP_CASTE_CATEGORIES}/?type=f`,
        method: GET,
      }),
      providesTags: [CASTE_CATEGORIES],
    }),
  }),
});

export const {
  useCreateCasteCategoriesMutation,
  useFetchCasteCategoriesQuery,
  useFetchSingleCasteCategoryQuery,
  useDeleteCasteCategoryMutation,
  useUpdateCasteCategoryMutation,

  useLazyDownloadBulkCasteCategoriesCreateTemplateQuery,
  useUploadBulkCasteCategoriesDataMutation,
  useImportBulkCasteCategoriesDataMutation,
  useDownloadCasteCategoriesReportMutation,
  useFetchCasteCategoriesDropdownDataQuery,
} = casteCategoriesApi;

export default casteCategoriesApi;

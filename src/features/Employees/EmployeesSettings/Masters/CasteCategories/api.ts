import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";
import {
  ICasteCategoriesPayload,
  ICasteCategoryFetchResponseData,
  ICasteCategoryResponseData,
  ICasteCategorySingleFetchData,
} from "./CasteCategories";

const { CASTE_CATEGORIES } = API_TAG_TYPES;
const { EMP_CASTE_CATEGORIES } = EMPLOYEE_MASTERS;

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
  }),
});

export const {
  useCreateCasteCategoriesMutation,
  useFetchCasteCategoriesQuery,
  useFetchSingleCasteCategoryQuery,
  useDeleteCasteCategoryMutation,
  useUpdateCasteCategoryMutation,
} = casteCategoriesApi;

export default casteCategoriesApi;

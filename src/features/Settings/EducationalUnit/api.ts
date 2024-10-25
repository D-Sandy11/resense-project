import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { DELETE, GET, POST, PUT } from "@/utils/constants/apiConstants";
import { EDUCATIONAL_UNIT_URL } from "@/utils/constants/urlConstant";
import {
  IEducationalRequestData,
  IEducationalUnitApiResponse,
  IEducationalUnitShowResponse,
} from "@/features/Settings/EducationalUnit/educational";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { EDUCATIONAL_UNIT_LIST, EDUCATIONAL_UNIT } = API_TAG_TYPES;

const educationalUnitApi = createApi({
  reducerPath: "educationalUnitApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [EDUCATIONAL_UNIT_LIST, EDUCATIONAL_UNIT],
  endpoints: (builder) => ({
    fetchEducationalUnitList: builder.query<IEducationalUnitApiResponse, void>({
      query: (data) => ({
        url: EDUCATIONAL_UNIT_URL,
        method: GET,
        data,
      }),
      providesTags: [EDUCATIONAL_UNIT_LIST],
    }),
    createEducationalUnit: builder.mutation<void, IEducationalRequestData>({
      query: (data) => ({
        url: EDUCATIONAL_UNIT_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [EDUCATIONAL_UNIT_LIST],
    }),
    updateEducationalUnit: builder.mutation<void, { educationalId: string; data: IEducationalRequestData }>({
      query: ({ educationalId, data }) => ({
        url: `${EDUCATIONAL_UNIT_URL}/${educationalId}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [EDUCATIONAL_UNIT_LIST],
    }),
    showEducationalUnit: builder.query<IEducationalUnitShowResponse, { uid: string | undefined }>({
      query: ({ uid }) => ({
        url: `${EDUCATIONAL_UNIT_URL}/${uid}`,
        method: GET,
        showSuccesNotification: false,
      }),
      providesTags: [EDUCATIONAL_UNIT],
    }),
    deleteEducationalUnit: builder.mutation<void, string>({
      query: (educationalId) => ({
        url: `${EDUCATIONAL_UNIT_URL}/${educationalId}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [EDUCATIONAL_UNIT_LIST],
    }),
  }),
});

export const {
  useFetchEducationalUnitListQuery,
  useCreateEducationalUnitMutation,
  useUpdateEducationalUnitMutation,
  useDeleteEducationalUnitMutation,
  useShowEducationalUnitQuery,
} = educationalUnitApi;

export default educationalUnitApi;

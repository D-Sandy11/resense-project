import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { DELETE, GET, POST, PUT } from "@/utils/constants/apiConstants";
import { EDUCATIONAL_UNIT_URL } from "@/utils/constants/urlConstant";
import {
  IEducationalRequestData,
  IEducationalUnitApiResponse,
  IEducationalUnitShowResponse,
} from "@/features/Settings/EducationalUnit/educational";

const educationalUnitApi = createApi({
  reducerPath: "educationalUnitApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["educationalUnitList", "educationalUnit"],
  endpoints: (builder) => ({
    fetchEducationalUnitList: builder.query<IEducationalUnitApiResponse, void>({
      query: (data) => ({
        url: EDUCATIONAL_UNIT_URL,
        method: GET,
        data,
      }),
      providesTags: ["educationalUnitList"],
    }),
    createEducationalUnit: builder.mutation<void, IEducationalRequestData>({
      query: (data) => ({
        url: EDUCATIONAL_UNIT_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["educationalUnitList"],
    }),
    updateEducationalUnit: builder.mutation<void, { educationalId: string; data: IEducationalRequestData }>({
      query: ({ educationalId, data }) => ({
        url: `${EDUCATIONAL_UNIT_URL}/${educationalId}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["educationalUnitList"],
    }),
    showEducationalUnit: builder.query<IEducationalUnitShowResponse, { uid: string | undefined }>({
      query: ({ uid }) => ({
        url: `${EDUCATIONAL_UNIT_URL}/${uid}`,
        method: GET,
        showSuccesNotification: false,
      }),
      providesTags: ["educationalUnit"],
    }),
    deleteEducationalUnit: builder.mutation<void, string>({
      query: (educationalId) => ({
        url: `${EDUCATIONAL_UNIT_URL}/${educationalId}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["educationalUnitList"],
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

import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { DESIGNATION_REORDER_URL, DESIGNATION_URL } from "@/utils/constants/urlConstant";

import {
  IDesignation,
  IDesignationResponse,
  IFetchEmployeeRequest,
  ApiDesignationtResponse,
  IDesignationReOrder,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const designationApi = createApi({
  reducerPath: "designationApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["designation"],
  endpoints: (builder) => ({
    addDesignation: builder.mutation<ApiDesignationtResponse, IDesignation>({
      query: (data) => ({
        url: DESIGNATION_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["designation"],
    }),
    updateDesignationOrder: builder.mutation<ApiDesignationtResponse, IDesignationReOrder>({
      query: (data) => ({
        url: DESIGNATION_REORDER_URL,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["designation"],
    }),
    updateDesignation: builder.mutation<ApiDesignationtResponse, { id: string; data: IDesignation }>({
      query: ({ id, data }) => ({
        url: `${DESIGNATION_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["designation"],
    }),
    listDesignation: builder.query<IDesignationResponse, void>({
      query: (data) => ({
        url: DESIGNATION_URL,
        method: GET,
        data,
      }),
      providesTags: ["designation"],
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
      invalidatesTags: ["designation"],
    }),
  }),
  refetchOnFocus: true,
});

export const {
  useAddDesignationMutation,
  useDeleteDesignationMutation,
  useListDesignationQuery,
  useShowDesignationQuery,
  useUpdateDesignationMutation,
  useUpdateDesignationOrderMutation,
} = designationApi;

export default designationApi;

/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT } from "@/utils/constants/apiConstants";
import { ACCESS_RIGHTS_API_ENDPOINTS } from "@/utils/constants/urlConstant";

const { ACCESS_RIGHTS, EMPLOYEES_DEPARTMENTS, CREATE_MULTIPLE_BY_EDU_LEVEL } = ACCESS_RIGHTS_API_ENDPOINTS;

const userAccessRightsUserTypesApi = createApi({
  reducerPath: "userAccessRightsUserTypesApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["getUserTypesAccessRights"],
  endpoints: (builder) => ({
    getUserTypesAccessRights: builder.query<any, any>({
      query: (data) => ({
        url: ACCESS_RIGHTS,
        method: GET,
        data,
      }),
      // transformResponse: // use this to api response transformation
      providesTags: ["getUserTypesAccessRights"],
      //   only refetch in the case of student and parents
    }),
    updateUserTypesAccessRights: builder.mutation<any, any>({
      query: (data) => ({
        url: ACCESS_RIGHTS,
        method: PUT,
        data: data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["getUserTypesAccessRights"],
    }),
    getEmployeesData: builder.query<any, void>({
      query: () => ({
        url: `${ACCESS_RIGHTS}/${EMPLOYEES_DEPARTMENTS}`,
        method: GET,
      }),
    }),
    createAccessRightsByEduLevel: builder.mutation<any, any>({
      query: (data) => ({
        url: `${ACCESS_RIGHTS}/${CREATE_MULTIPLE_BY_EDU_LEVEL}`,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["getUserTypesAccessRights"],
    }),
  }),
});

export const {
  useGetUserTypesAccessRightsQuery,
  useUpdateUserTypesAccessRightsMutation,
  useGetEmployeesDataQuery,
  useCreateAccessRightsByEduLevelMutation,
} = userAccessRightsUserTypesApi;

export default userAccessRightsUserTypesApi;

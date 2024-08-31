import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, PUT } from "@/utils/constants/apiConstants";
import { ACCESS_RIGHTS_API_ENDPOINTS } from "@/utils/constants/urlConstant";

const { ACCESS_RIGHTS, EMPLOYEES_DEPARTMENTS, USER_TYPES } = ACCESS_RIGHTS_API_ENDPOINTS;

const accessRightsUserTypesApi = createApi({
  reducerPath: "accessRightsUserTypesApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["getUserTypesAccessRights"],
  endpoints: (builder) => ({
    getUserTypesAccessRights: builder.query<IGetUserTypesAccessRightsResponse, IGetUserTypesAccessRightsRequest>({
      query: (data) => ({
        url: ACCESS_RIGHTS,
        method: GET,
        data,
      }),
      providesTags: ["getUserTypesAccessRights"],
      //   only refetch in the case of student and parents
    }),
    updateUserTypesAccessRights: builder.mutation<
      IUpdateUserTypesAccessRightsResponse,
      IUpdateUserTypesAccessRightsRequest
    >({
      query: (data) => ({
        // url: `${ACCESS_RIGHTS}/${data.uid}`,
        url: ACCESS_RIGHTS,
        method: PUT,
        data: data.accessRightsData,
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
  }),
});

export const { useGetUserTypesAccessRightsQuery, useUpdateUserTypesAccessRightsMutation, useGetEmployeesDataQuery } =
  accessRightsUserTypesApi;

export default accessRightsUserTypesApi;

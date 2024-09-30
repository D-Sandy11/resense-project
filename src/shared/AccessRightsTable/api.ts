/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT } from "@/utils/constants/apiConstants";
import { ACCESS_RIGHTS_API_ENDPOINTS } from "@/utils/constants/urlConstant";

const { ACCESS_RIGHTS, DEFAULT_ACCESS_RIGHTS } = ACCESS_RIGHTS_API_ENDPOINTS;

const accessRightsApi = createApi({
  reducerPath: "accessRightsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["accessRightList"],
  endpoints: (builder) => ({
    getAccessRights: builder.query<any, any>({
      query: (data) => ({
        url: ACCESS_RIGHTS,
        method: GET,
        data,
      }),
      providesTags: ["accessRightList"],
    }),
    updateAccessRights: builder.mutation<any, any>({
      query: (data) => ({
        url: ACCESS_RIGHTS,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["accessRightList"],
    }),
    createAccessRights: builder.mutation<any, any>({
      query: (data) => ({
        url: ACCESS_RIGHTS,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["accessRightList"],
    }),
    defaultAccessRights: builder.query<any, any>({
      query: () => ({
        url: `${ACCESS_RIGHTS}/${DEFAULT_ACCESS_RIGHTS}`,
        method: GET,
      }),
    }),
  }),
});

export const {
  useGetAccessRightsQuery,
  useUpdateAccessRightsMutation,
  useCreateAccessRightsMutation,
  useDefaultAccessRightsQuery,
} = accessRightsApi;

export default accessRightsApi;

// http://localhost:3000/api/v1/access_rights?resourceable_id=7bf306d3-71f7-4f36-9adb-e4795483ec02&resourceable_type=Employee

// http://localhost:3000/api/v1/access_rights

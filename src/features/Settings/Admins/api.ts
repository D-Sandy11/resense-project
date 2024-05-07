/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST } from "@/utils/constants/apiConstants";

import { CREATE_ADMIN_URL, FETCH_ADMIN_LIST_URL, UPDATE_ADMIN_URL } from "@/features/Settings/Admins/constants";

const adminApi = createApi({
  reducerPath: "adminApi",
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    fetchAdminList: builder.query<void, Partial<any>>({
      query: (data) => ({
        url: FETCH_ADMIN_LIST_URL,
        method: GET,
        data,
      }),
    }),
    createNewAdmin: builder.mutation<void, Partial<any>>({
      query: (data) => ({
        url: CREATE_ADMIN_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
    }),
    updateAdmin: builder.mutation<void, Partial<any>>({
      query: (data) => ({
        url: UPDATE_ADMIN_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
    }),
  }),
});

export const { useFetchAdminListQuery, useCreateNewAdminMutation, useUpdateAdminMutation } = adminApi;

export default adminApi;

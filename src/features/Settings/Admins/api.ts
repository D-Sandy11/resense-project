import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT } from "@/utils/constants/apiConstants";

import { ADMIN_URL } from "@/utils/constants/urlConstant";
import {
  ICreateNewAdminRequest,
  IFetchAccessListResponse,
  IFetchAdminResponse,
  IFetchAdminListRequest,
  IUpdateAdminRequest,
  IFetchAdminRequest,
} from "@/features/Settings/Admins/admins";

const adminApi = createApi({
  reducerPath: "adminApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["adminList"],
  endpoints: (builder) => ({
    fetchAdminList: builder.query<IFetchAccessListResponse, IFetchAdminListRequest>({
      query: (data) => ({
        url: ADMIN_URL,
        method: GET,
        data,
      }),
      providesTags: ["adminList"],
    }),
    fetchAdmin: builder.query<IFetchAdminResponse, IFetchAdminRequest>({
      query: (data) => ({
        url: `${ADMIN_URL}/${data.uid}`,
        method: GET,
        showFailureNotification: true,
      }),
    }),
    createNewAdmin: builder.mutation<void, ICreateNewAdminRequest>({
      query: (data) => ({
        url: ADMIN_URL,
        method: POST,
        data,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
      invalidatesTags: ["adminList"],
    }),
    updateAdmin: builder.mutation<void, IUpdateAdminRequest>({
      query: (data) => ({
        url: `${ADMIN_URL}/${data?.uid}`,
        method: PUT,
        data: data?.params,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
      invalidatesTags: ["adminList"],
    }),
  }),
});

export const { useFetchAdminListQuery, useFetchAdminQuery, useCreateNewAdminMutation, useUpdateAdminMutation } =
  adminApi;

export default adminApi;

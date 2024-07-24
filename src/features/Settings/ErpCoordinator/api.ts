import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE, PUT } from "@/utils/constants/apiConstants";
import { ERP_COORDINATOR_API_ENDPOINTS } from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import {
  IAddErpCoordinatorRequest,
  IAddErpCoordinatorResponse,
  IDeleteErpCoordinatorResponse,
  IErpCoordinatorShowRequest,
  IErpCoordinatorShowResponse,
  IErpCoordinatorsListRequest,
  IErpCoordinatorsListResponse,
  IErpCoordinatorsUsersListResponse,
  IUpdateErpCoordinatorRequest,
  IUpdateErpCoordinatorResponse,
} from "./ErpCoordinator";

const { ERP_COORDINATORS, ERP_COORDINATOR_USERS_LIST } = ERP_COORDINATOR_API_ENDPOINTS;

const { ERP_COORDINATORS_LIST, ERP_COORDINATOR_SHOW } = API_TAG_TYPES;

const erpCoordinatorsApi = createApi({
  reducerPath: "erpCoordinatorsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [ERP_COORDINATORS_LIST, ERP_COORDINATOR_SHOW],
  endpoints: (builder) => ({
    getErpCoordinatorsList: builder.query<IErpCoordinatorsListResponse, IErpCoordinatorsListRequest>({
      query: (data) => ({
        url: ERP_COORDINATORS,
        method: GET,
        data,
      }),
      providesTags: [ERP_COORDINATORS_LIST],
    }),
    getErpCoordinator: builder.query<IErpCoordinatorShowResponse, IErpCoordinatorShowRequest>({
      query: (data) => ({
        url: `${ERP_COORDINATORS}/${data.uid}`,
        method: GET,
      }),
      providesTags: [ERP_COORDINATOR_SHOW],
    }),
    getErpCoordinatorsUsersList: builder.query<IErpCoordinatorsUsersListResponse, void>({
      query: (data) => ({
        url: ERP_COORDINATOR_USERS_LIST,
        method: GET,
        data,
      }),
    }),
    addErpCoordinator: builder.mutation<IAddErpCoordinatorResponse, IAddErpCoordinatorRequest>({
      query: (data) => ({
        url: ERP_COORDINATORS,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ERP_COORDINATORS_LIST],
    }),
    updateErpCoordinator: builder.mutation<IUpdateErpCoordinatorResponse, IUpdateErpCoordinatorRequest>({
      query: (data) => ({
        url: `${ERP_COORDINATORS}/${data.uid}`,
        method: PUT,
        data: data.erpCoordinatorData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ERP_COORDINATORS_LIST],
    }),
    deleteErpCoordinator: builder.mutation<IDeleteErpCoordinatorResponse, string>({
      query: (uid) => ({
        url: `${ERP_COORDINATORS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ERP_COORDINATORS_LIST],
    }),
  }),
});

export const {
  useGetErpCoordinatorsListQuery,
  useGetErpCoordinatorQuery,
  useLazyGetErpCoordinatorQuery,
  useGetErpCoordinatorsUsersListQuery,
  useAddErpCoordinatorMutation,
  useUpdateErpCoordinatorMutation,
  useDeleteErpCoordinatorMutation,
} = erpCoordinatorsApi;

export default erpCoordinatorsApi;

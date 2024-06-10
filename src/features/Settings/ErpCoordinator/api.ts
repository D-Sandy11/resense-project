import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE, PUT } from "@/utils/constants/apiConstants";
import { ERP_COORDINATOR_API_ENDPOINTS } from "@/utils/constants/urlConstant";

const { ERP_COORDINATORS, ERP_COORDINATOR_USERS_LIST } = ERP_COORDINATOR_API_ENDPOINTS;

const erpCoordinatorsApi = createApi({
  reducerPath: "erpCoordinatorsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["ErpCoordinatorsList"],
  endpoints: (builder) => ({
    getErpCoordinatorsList: builder.query<IErpCoordinatorsListResponse, IErpCoordinatorsListRequest>({
      query: (data) => ({
        url: ERP_COORDINATORS,
        method: GET,
        data,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
      providesTags: ["ErpCoordinatorsList"],
    }),
    getErpCoordinator: builder.query<IErpCoordinatorShowResponse, IErpCoordinatorShowRequest>({
      query: (data) => ({
        url: `${ERP_COORDINATORS}/${data.uid}`,
        method: GET,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
    }),
    getErpCoordinatorsUsersList: builder.query<IErpCoordinatorsUsersListResponse, IErpCoordinatorsUsersListRequest>({
      query: (data) => ({
        url: ERP_COORDINATOR_USERS_LIST,
        method: GET,
        data,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
    }),
    addErpCoordinator: builder.mutation<IAddErpCoordinatorResponse, IAddErpCoordinatorRequest>({
      query: (data) => ({
        url: ERP_COORDINATORS,
        method: POST,
        data,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
      invalidatesTags: ["ErpCoordinatorsList"],
    }),
    updateErpCoordinator: builder.mutation<IUpdateErpCoordinatorResponse, IUpdateErpCoordinatorRequest>({
      query: (data) => ({
        url: `${ERP_COORDINATORS}/${data.uid}`,
        method: PUT,
        data: data.erpCoordinatorData,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
      invalidatesTags: ["ErpCoordinatorsList"],
    }),
    deleteErpCoordinator: builder.mutation<IDeleteErpCoordinatorResponse, string>({
      query: (uid) => ({
        url: `${ERP_COORDINATORS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
      invalidatesTags: ["ErpCoordinatorsList"],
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

import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE, PUT } from "@/utils/constants/apiConstants";
import { ERP_COORDINATOR_API_ENDPOINTS } from "@/utils/constants/urlConstant";

const { ERP_COORDINATORS, ERP_COORDINATOR_USERS_LIST } = ERP_COORDINATOR_API_ENDPOINTS;

const erpCoordinatorsApi = createApi({
  reducerPath: "erpCoordinatorsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["erpCoordinatorsList"],
  endpoints: (builder) => ({
    getErpCoordinatorsList: builder.query<IErpCoordinatorsListResponse, IErpCoordinatorsListRequest>({
      query: (data) => ({
        url: ERP_COORDINATORS,
        method: GET,
        data,
        showFailureNotification: true,
      }),
      providesTags: ["erpCoordinatorsList"],
    }),
    getErpCoordinator: builder.query<IErpCoordinatorShowResponse, IErpCoordinatorShowRequest>({
      query: (data) => ({
        url: `${ERP_COORDINATORS}/${data.uid}`,
        method: GET,
        showFailureNotification: true,
      }),
    }),
    getErpCoordinatorsUsersList: builder.query<IErpCoordinatorsUsersListResponse, void>({
      query: (data) => ({
        url: ERP_COORDINATOR_USERS_LIST,
        method: GET,
        data,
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
      invalidatesTags: ["erpCoordinatorsList"],
    }),
    updateErpCoordinator: builder.mutation<IUpdateErpCoordinatorResponse, IUpdateErpCoordinatorRequest>({
      query: (data) => ({
        url: `${ERP_COORDINATORS}/${data.uid}`,
        method: PUT,
        data: data.erpCoordinatorData,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
      invalidatesTags: ["erpCoordinatorsList"],
    }),
    deleteErpCoordinator: builder.mutation<IDeleteErpCoordinatorResponse, string>({
      query: (uid) => ({
        url: `${ERP_COORDINATORS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
      invalidatesTags: ["erpCoordinatorsList"],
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

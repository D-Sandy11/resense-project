import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE, PUT } from "@/utils/constants/apiConstants";
import { ACCESS_RIGHTS_API_ENDPOINTS } from "@/utils/constants/urlConstant";

const { POSITIONS } = ACCESS_RIGHTS_API_ENDPOINTS;

const accessRightsPositionsApi = createApi({
  reducerPath: "accessRightsPositionsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["positionsList"],
  endpoints: (builder) => ({
    getPositionsList: builder.query<IGetPositionsListResponse, IGetPositionsListRequest>({
      query: (data) => ({
        url: POSITIONS,
        method: GET,
        data,
      }),
      providesTags: ["positionsList"],
    }),
    getErpCoordinator: builder.query<IErpCoordinatorShowResponse, IErpCoordinatorShowRequest>({
      query: (data) => ({
        url: `${POSITIONS}/${data.uid}`,
        method: GET,
      }),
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
      invalidatesTags: ["positionsList"],
    }),
    updateErpCoordinator: builder.mutation<IUpdateErpCoordinatorResponse, IUpdateErpCoordinatorRequest>({
      query: (data) => ({
        url: `${ERP_COORDINATORS}/${data.uid}`,
        method: PUT,
        data: data.erpCoordinatorData,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["positionsList"],
    }),
    deleteErpCoordinator: builder.mutation<IDeleteErpCoordinatorResponse, string>({
      query: (uid) => ({
        url: `${ERP_COORDINATORS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["positionsList"],
    }),
    reorderPositions: builder.mutation<any, any>({
      query: (data) => ({
        url: `${POSITIONS}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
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
  useReorderPositionsMutation,
} = accessRightsPositionsApi;

export default accessRightsPositionsApi;

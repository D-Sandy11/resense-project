import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE, PUT } from "@/utils/constants/apiConstants";
import { ACCESS_RIGHTS_API_ENDPOINTS } from "@/utils/constants/urlConstant";

const { POSITIONS, POSITION_TYPES, REORDER } = ACCESS_RIGHTS_API_ENDPOINTS;

const accessRightsPositionsApi = createApi({
  reducerPath: "accessRightsPositionsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["positionsList"],
  endpoints: (builder) => ({
    getPositionsList: builder.query<IGetPositionsListResponse, void>({
      query: (data) => ({
        url: POSITIONS,
        method: GET,
        data,
      }),
      providesTags: ["positionsList"],
    }),
    getPosition: builder.query<IErpCoordinatorShowResponse, IErpCoordinatorShowRequest>({
      query: (data) => ({
        url: `${POSITIONS}/${data.uid}`,
        method: GET,
      }),
    }),
    getPositionTypesList: builder.query<IErpCoordinatorsUsersListResponse, void>({
      query: (data) => ({
        url: `${POSITIONS}/${POSITION_TYPES}`,
        method: GET,
        data,
      }),
    }),
    createPosition: builder.mutation<IAddErpCoordinatorResponse, IAddErpCoordinatorRequest>({
      query: (data) => ({
        url: POSITIONS,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["positionsList"],
    }),
    updatePosition: builder.mutation<IUpdateErpCoordinatorResponse, IUpdateErpCoordinatorRequest>({
      query: (data) => ({
        url: `${POSITIONS}/${data.uid}`,
        method: PUT,
        data: data.erpCoordinatorData,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["positionsList"],
    }),
    deletePosition: builder.mutation<IDeleteErpCoordinatorResponse, string>({
      query: (uid) => ({
        url: `${POSITIONS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["positionsList"],
    }),
    reorderPositions: builder.mutation<any, any>({
      query: (data) => ({
        url: `${POSITIONS}/${REORDER}`,
        method: PUT,
        data,
        showSuccesNotification: true,
        invalidatesTags: ["positionsList"],
      }),
    }),
  }),
});

export const {
  useGetPositionsListQuery,
  useGetPositionQuery,
  // useLazyGetPositionQuery,
  useGetPositionTypesListQuery,
  useCreatePositionMutation,
  useUpdatePositionMutation,
  useDeletePositionMutation,
  useReorderPositionsMutation,
} = accessRightsPositionsApi;

export default accessRightsPositionsApi;

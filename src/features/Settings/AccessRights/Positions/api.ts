import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE, PUT } from "@/utils/constants/apiConstants";
import { ACCESS_RIGHTS_API_ENDPOINTS } from "@/utils/constants/urlConstant";
import {
  IPosition,
  IPositionListResponse,
  IPositionRequest,
  IPositionResponse,
  IPositionTypeRequest,
  IPositionTypesListResponse,
} from "./Positions";

const { POSITIONS, POSITION_TYPES, REORDER } = ACCESS_RIGHTS_API_ENDPOINTS;

const accessRightsPositionsApi = createApi({
  reducerPath: "accessRightsPositionsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["positionsList"],
  endpoints: (builder) => ({
    getPositionsList: builder.query<IPositionListResponse, void>({
      query: (data) => ({
        url: POSITIONS,
        method: GET,
        data,
      }),
      providesTags: ["positionsList"],
    }),
    getPosition: builder.query<IPositionResponse, { uid: string }>({
      query: (data) => ({
        url: `${POSITIONS}/${data.uid}`,
        method: GET,
      }),
    }),
    getPositionTypesList: builder.query<IPositionTypesListResponse, void>({
      query: (data) => ({
        url: `${POSITIONS}/${POSITION_TYPES}`,
        method: GET,
        data,
      }),
    }),
    createPosition: builder.mutation<IPositionResponse, IPositionRequest>({
      query: (data) => ({
        url: POSITIONS,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["positionsList"],
    }),
    updatePosition: builder.mutation<IPositionResponse, { uid: string; data: IPositionTypeRequest }>({
      query: ({ uid, data }) => ({
        url: `${POSITIONS}/${uid}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["positionsList"],
    }),
    deletePosition: builder.mutation<IPositionResponse, string>({
      query: (uid) => ({
        url: `${POSITIONS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["positionsList"],
    }),
    reorderPositions: builder.mutation<IPositionResponse, IPosition>({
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

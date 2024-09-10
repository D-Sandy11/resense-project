import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE, PUT } from "@/utils/constants/apiConstants";
import { ERP_COORDINATOR_API_ENDPOINTS } from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import {
  IAcademicCoordinatorApiResponse,
  IAddErpCoordinatorRequest,
  IAddErpCoordinatorResponse,
  IDeleteErpCoordinatorResponse,
  IEditDeleteAcademicCoordinatorRequest,
  IErpCoordinatorShowRequest,
  IErpCoordinatorShowResponse,
  IErpCoordinatorsListRequest,
  IErpCoordinatorsListResponse,
  IErpCoordinatorsUsersListResponse,
  IUpdateErpCoordinatorRequest,
  IUpdateErpCoordinatorResponse,
} from "./ErpCoordinator";

const {
  ERP_COORDINATORS,
  ERP_COORDINATOR_USERS_LIST,
  ACADEMIC_COORDINATOR_TYPE,
  GET_ACADEMIC_COORDINATOR_TYPE,
  POSITIONS,
  ACADEMIC_COORDINATOR_LIST_DATA,
} = ERP_COORDINATOR_API_ENDPOINTS;

const { ERP_COORDINATORS_LIST, ERP_COORDINATOR_SHOW, ACADEMIC_COORDINATOR_LIST, ACADEMIC_COORDINATOR_SHOW } =
  API_TAG_TYPES;

const erpCoordinatorsApi = createApi({
  reducerPath: "erpCoordinatorsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [ERP_COORDINATORS_LIST, ERP_COORDINATOR_SHOW, ACADEMIC_COORDINATOR_LIST, ACADEMIC_COORDINATOR_SHOW],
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
        url: `${ERP_COORDINATORS}/${data.uid}?erp_coordinator_type=${data.erp_coordinator_type}`,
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
    deleteErpCoordinator: builder.mutation<
      IDeleteErpCoordinatorResponse,
      { uid: string; erp_coordinator_type: string | undefined }
    >({
      query: ({ uid, erp_coordinator_type }) => ({
        url: `${ERP_COORDINATORS}/${uid}?erp_coordinator_type=${erp_coordinator_type}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ERP_COORDINATORS_LIST],
    }),
    createAcademicCordinatorType: builder.mutation<
      IAcademicCoordinatorApiResponse,
      IEditDeleteAcademicCoordinatorRequest
    >({
      query: (data) => ({
        url: ACADEMIC_COORDINATOR_TYPE,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ACADEMIC_COORDINATOR_LIST],
    }),
    getAcademicCordinatorTypeList: builder.query<IAcademicCoordinatorApiResponse, void>({
      query: (data) => ({
        url: GET_ACADEMIC_COORDINATOR_TYPE,
        method: GET,
        data,
      }),
      providesTags: [ACADEMIC_COORDINATOR_LIST],
    }),
    updateAcademicCordinatorType: builder.mutation<
      IAcademicCoordinatorApiResponse,
      { uid: string; data: IEditDeleteAcademicCoordinatorRequest }
    >({
      query: ({ uid, data }) => ({
        url: `${POSITIONS}/${uid}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ACADEMIC_COORDINATOR_LIST],
    }),
    deleteAcademicCordinatorType: builder.mutation<IAcademicCoordinatorApiResponse, string>({
      query: (uid) => ({
        url: `${POSITIONS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ACADEMIC_COORDINATOR_LIST],
    }),
    showAcademicCordinatorType: builder.query<IAcademicCoordinatorApiResponse, IErpCoordinatorShowRequest>({
      query: (data) => ({
        url: `${POSITIONS}/${data.uid}`,
        method: GET,
      }),
      providesTags: [ACADEMIC_COORDINATOR_SHOW],
    }),
    getErpCoordinatorsAcademicList: builder.query<IErpCoordinatorsUsersListResponse, void>({
      query: (data) => ({
        url: ACADEMIC_COORDINATOR_LIST_DATA,
        method: GET,
        data,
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
  useCreateAcademicCordinatorTypeMutation,
  useGetAcademicCordinatorTypeListQuery,
  useUpdateAcademicCordinatorTypeMutation,
  useDeleteAcademicCordinatorTypeMutation,
  useShowAcademicCordinatorTypeQuery,
  useGetErpCoordinatorsAcademicListQuery,
} = erpCoordinatorsApi;

export default erpCoordinatorsApi;

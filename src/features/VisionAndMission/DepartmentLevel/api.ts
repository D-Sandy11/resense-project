import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE, PATCH } from "@/utils/constants/apiConstants";
import {
  DEPARTMENT_LIST,
  DOWNLOAD_REPORT,
  EDU_UNIT_URL,
  FREEZE_URL,
  LIST_ACADEMIC_YEAR,
  VISION_AND_MISSION,
} from "@/utils/constants/urlConstant";

import {
  IAcademicYearResponse,
  IDepartmentResponse,
  IDownloadReportResponse,
  IDownloadRequest,
  IEducationalUnitResponse,
  IFetchAcademicRequest,
  IFetchEducationalRequest,
  IFetchUniversityRequest,
  IFreezeRequest,
  IVisionAndMission,
  IVisionAndMissionResponse,
} from "@/features/VisionAndMission/DepartmentLevel/department";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { DEPARTMENT } = API_TAG_TYPES;

const visionMissionDepartmentApi = createApi({
  reducerPath: "departmentApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [DEPARTMENT],
  endpoints: (builder) => ({
    addDepartment: builder.mutation<IVisionAndMissionResponse, IVisionAndMission>({
      query: (data) => ({
        url: VISION_AND_MISSION,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [DEPARTMENT],
    }),
    updateDepartment: builder.mutation<IVisionAndMissionResponse, { id: string; data: IVisionAndMission }>({
      query: ({ id, data }) => ({
        url: `${VISION_AND_MISSION}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [DEPARTMENT],
    }),
    freezeDepartment: builder.mutation<IVisionAndMissionResponse, { id: string; data: IFreezeRequest }>({
      query: ({ id, data }) => ({
        url: `${FREEZE_URL}/${id}`,
        method: PATCH,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [DEPARTMENT],
    }),

    listDepartment: builder.query<IVisionAndMissionResponse, IFetchEducationalRequest>({
      query: (data) => ({
        url: VISION_AND_MISSION,
        method: GET,
        data,
      }),
      providesTags: [DEPARTMENT],
    }),
    showDepartment: builder.query<IVisionAndMissionResponse, IFetchUniversityRequest>({
      query: (data) => ({
        url: `${VISION_AND_MISSION}/${data.uid}`,
        method: GET,
        data,
      }),
    }),
    deleteDepartment: builder.mutation<IVisionAndMissionResponse, string>({
      query: (id) => ({
        url: `${VISION_AND_MISSION}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [DEPARTMENT],
    }),
    academicList: builder.query<IAcademicYearResponse, IFetchAcademicRequest>({
      query: (data) => ({
        url: LIST_ACADEMIC_YEAR,
        method: GET,
        data,
      }),
    }),
    educationaUnitList: builder.query<IEducationalUnitResponse, void>({
      query: (data) => ({
        url: EDU_UNIT_URL,
        method: GET,
        data,
      }),
    }),
    departmentList: builder.query<IDepartmentResponse, void>({
      query: (data) => ({
        url: DEPARTMENT_LIST,
        method: GET,
        data,
      }),
    }),
    downloadReport: builder.query<IDownloadReportResponse, IDownloadRequest>({
      query: (data) => ({
        url: DOWNLOAD_REPORT,
        method: GET,
        data,
      }),
    }),
  }),
});

export const {
  useAddDepartmentMutation,
  useDeleteDepartmentMutation,
  useFreezeDepartmentMutation,
  useUpdateDepartmentMutation,
  useShowDepartmentQuery,
  useListDepartmentQuery,
  useAcademicListQuery,
  useEducationaUnitListQuery,
  useDepartmentListQuery,
  useDownloadReportQuery,
} = visionMissionDepartmentApi;

export default visionMissionDepartmentApi;

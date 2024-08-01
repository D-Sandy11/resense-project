import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE, PATCH } from "@/utils/constants/apiConstants";
import {
  DOWNLOAD_REPORT,
  EDU_UNIT_URL,
  FREEZE_URL,
  LIST_ACADEMIC_YEAR,
  VISION_AND_MISSION,
} from "@/utils/constants/urlConstant";

import {
  IDownloadReportResponse,
  IAcademicYearResponse,
  IDownloadRequest,
  IEducationalUnitResponse,
  IFetchAcademicRequest,
  IFetchEducationalRequest,
  IFetchUniversityRequest,
  IFreezeRequest,
  IVisionAndMission,
  IVisionAndMissionResponse,
} from "@/features/VisionAndMission/UniversityInstituteLevel/univerisity";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { UNIVERSITY } = API_TAG_TYPES;

const visionMissionuniversityApi = createApi({
  reducerPath: "universityApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [UNIVERSITY],
  endpoints: (builder) => ({
    addUniversityOrInstitute: builder.mutation<IVisionAndMissionResponse, IVisionAndMission>({
      query: (data) => ({
        url: VISION_AND_MISSION,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [UNIVERSITY],
    }),
    updateUniversityOrInstitute: builder.mutation<IVisionAndMissionResponse, { id: string; data: IVisionAndMission }>({
      query: ({ id, data }) => ({
        url: `${VISION_AND_MISSION}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [UNIVERSITY],
    }),
    freezeUniversityOrInstitute: builder.mutation<IVisionAndMissionResponse, { id: string; data: IFreezeRequest }>({
      query: ({ id, data }) => ({
        url: `${FREEZE_URL}/${id}`,
        method: PATCH,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [UNIVERSITY],
    }),

    listuniversityOrInstitute: builder.query<IVisionAndMissionResponse, IFetchEducationalRequest>({
      query: (data) => ({
        url: VISION_AND_MISSION,
        method: GET,
        data,
      }),
      providesTags: [UNIVERSITY],
    }),
    showUniversityOrInstitute: builder.query<IVisionAndMissionResponse, IFetchUniversityRequest>({
      query: (data) => ({
        url: `${VISION_AND_MISSION}/${data.uid}`,
        method: GET,
        data,
      }),
    }),
    deleteUniversityOrInstitute: builder.mutation<IVisionAndMissionResponse, string>({
      query: (id) => ({
        url: `${VISION_AND_MISSION}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [UNIVERSITY],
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
  useAddUniversityOrInstituteMutation,
  useUpdateUniversityOrInstituteMutation,
  useFreezeUniversityOrInstituteMutation,
  useListuniversityOrInstituteQuery,
  useShowUniversityOrInstituteQuery,
  useDeleteUniversityOrInstituteMutation,
  useAcademicListQuery,
  useEducationaUnitListQuery,
  useDownloadReportQuery,
} = visionMissionuniversityApi;

export default visionMissionuniversityApi;

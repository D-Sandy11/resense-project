import { createApi } from "@reduxjs/toolkit/query/react";
import { DOWNLOAD_ELECTIVE_SPECIALIZATION_REPORT, ELECTIVE_SPECIALIZATION_URL } from "@/utils/constants/urlConstant";
import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";

import axiosBaseQuery from "@/axiosconfig/baseQuery";
import {
  IApiElectiveSpecializationResponse,
  IDownloadReportResponse,
  IDownloadRequest,
  IElectiveSpecialization,
  IElectiveSpecializationRequest,
  IElectiveSpecializationResponse,
  IFetchCourseMasterRequest,
  IFetchSubFacultyRequest,
  IShowElectiveSpecializationResponse,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { ElectiveSpecialization } = API_TAG_TYPES;
const electiveSpecializationApi = createApi({
  reducerPath: "electiveSpecializationApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [ElectiveSpecialization],
  endpoints: (builder) => ({
    addElectiveSpecialization: builder.mutation<IApiElectiveSpecializationResponse, IElectiveSpecialization>({
      query: (data) => ({
        url: ELECTIVE_SPECIALIZATION_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ElectiveSpecialization],
    }),
    updateElectiveSpecialization: builder.mutation<IApiElectiveSpecializationResponse, IElectiveSpecializationRequest>({
      query: ({ id, data }) => ({
        url: `${ELECTIVE_SPECIALIZATION_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ElectiveSpecialization],
    }),
    listElectiveSpecialization: builder.query<IElectiveSpecializationResponse, IFetchSubFacultyRequest>({
      query: (data) => ({
        url: `${ELECTIVE_SPECIALIZATION_URL}`,
        method: GET,
        data,
      }),
      providesTags: [ElectiveSpecialization],
    }),
    showElectiveSpecialization: builder.query<IShowElectiveSpecializationResponse, IFetchCourseMasterRequest>({
      query: ({ uid }) => ({
        url: `${ELECTIVE_SPECIALIZATION_URL}/${uid}`,
        method: GET,
      }),
    }),
    deleteElectiveSpecialization: builder.mutation<IApiElectiveSpecializationResponse, string>({
      query: (id) => ({
        url: `${ELECTIVE_SPECIALIZATION_URL}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ElectiveSpecialization],
    }),
    downloadReport: builder.query<IDownloadReportResponse, IDownloadRequest>({
      query: (data) => ({
        url: DOWNLOAD_ELECTIVE_SPECIALIZATION_REPORT,
        method: GET,
        data,
      }),
    }),
  }),
  refetchOnFocus: true,
});

export const {
  useAddElectiveSpecializationMutation,
  useUpdateElectiveSpecializationMutation,
  useListElectiveSpecializationQuery,
  useShowElectiveSpecializationQuery,
  useDeleteElectiveSpecializationMutation,
  useDownloadReportQuery,
} = electiveSpecializationApi;

export default electiveSpecializationApi;

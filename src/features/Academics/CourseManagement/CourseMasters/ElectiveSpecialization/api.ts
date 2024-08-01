import { createApi } from "@reduxjs/toolkit/query/react";
import { DOWNLOAD_ELECTIVE_SPECIALIZATION_REPORT, ELECTIVE_SPECIALIZATION_URL } from "@/utils/constants/urlConstant";
import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";

import axiosBaseQuery from "@/axiosconfig/baseQuery";
import {
  IApiElectiveSpecializationResponse,
  IDownloadReportResponse,
  IDownloadRequest,
  IElectiveSpecialization,
  IElectiveSpecializationResponse,
  IFetchCourseMasterRequest,
  IFetchSubFacultyRequest,
  IShowElectiveSpecializationResponse,
} from "@/features/Academics/CourseManagement/CourseMasters/course_master";

const electiveSpecializationApi = createApi({
  reducerPath: "electiveSpecializationApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["electiveSpecialization"],
  endpoints: (builder) => ({
    addElectiveSpecialization: builder.mutation<IApiElectiveSpecializationResponse, IElectiveSpecialization>({
      query: (data) => ({
        url: ELECTIVE_SPECIALIZATION_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["electiveSpecialization"],
    }),
    updateElectiveSpecialization: builder.mutation<
      IApiElectiveSpecializationResponse,
      { id: string; data: IElectiveSpecialization }
    >({
      query: ({ id, data }) => ({
        url: `${ELECTIVE_SPECIALIZATION_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["electiveSpecialization"],
    }),
    listElectiveSpecialization: builder.query<IElectiveSpecializationResponse, IFetchSubFacultyRequest>({
      query: (data) => ({
        url: `${ELECTIVE_SPECIALIZATION_URL}`,
        method: GET,
        data,
      }),
      providesTags: ["electiveSpecialization"],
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
      invalidatesTags: ["electiveSpecialization"],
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

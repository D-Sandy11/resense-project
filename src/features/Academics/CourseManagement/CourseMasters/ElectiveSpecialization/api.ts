import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import {
  IApiElectiveSpecializationResponse,
  IElectiveSpecializationPayload,
  IElectiveSpecializationRequest,
  IElectiveSpecializationResponse,
  IFetchCourseMasterRequest,
  IFetchSubFacultyRequest,
  IShowElectiveSpecializationResponse,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";

import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { COURSE_MASTERS, ELECTIVE_SPECIALIZATION_URL } from "@/utils/constants/urlConstant";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { IBulkUploadResponse } from "@/features/Employees/EmployeesRecords/employeeRecord";

const { ElectiveSpecialization } = API_TAG_TYPES;

const {
  DOWNLOAD_ELECTIVE_SPECIALIZATION_REPORT,
  DOWNLOAD_BULK_ELECTIVE_SPECIALIZATION,
  UPLOAD_BULK_ELECTIVE_SPECIALIZATION,
} = COURSE_MASTERS;

const electiveSpecializationApi = createApi({
  reducerPath: "electiveSpecializationApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [ElectiveSpecialization],
  endpoints: (builder) => ({
    addElectiveSpecialization: builder.mutation<IApiElectiveSpecializationResponse, IElectiveSpecializationPayload>({
      query: (data) => ({
        url: ELECTIVE_SPECIALIZATION_URL,
        method: POST,
        data: { elective_specialization: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [ElectiveSpecialization],
    }),
    updateElectiveSpecialization: builder.mutation<IApiElectiveSpecializationResponse, IElectiveSpecializationRequest>({
      query: ({ id, data }) => ({
        url: `${ELECTIVE_SPECIALIZATION_URL}/${id}`,
        method: PUT,
        data: { elective_specialization: data },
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

    downloadBulkElectiveSpecializationCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_ELECTIVE_SPECIALIZATION}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    uploadBulkElectiveSpecializationData: builder.mutation<
      IBulkUploadResponse,
      { formData: FormData; subfaculty_key: string }
    >({
      query: ({ formData, subfaculty_key }) => ({
        url: `${UPLOAD_BULK_ELECTIVE_SPECIALIZATION}/upload?subfaculty_key=${subfaculty_key}`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
    }),

    importBulkElectiveSpecializationData: builder.mutation<
      IBulkUploadResponse,
      { formData: FormData; subfaculty_key: string }
    >({
      query: ({ formData, subfaculty_key }) => ({
        url: `${UPLOAD_BULK_ELECTIVE_SPECIALIZATION}/import?subfaculty_key=${subfaculty_key}`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ElectiveSpecialization],
    }),

    downloadElectiveSpecializationsReport: builder.mutation<Blob, { sub_facultykey: string }>({
      query: ({ sub_facultykey }) => ({
        url: `${DOWNLOAD_ELECTIVE_SPECIALIZATION_REPORT}&subfaculty_key=${sub_facultykey}`,
        method: GET,
        responseType: "blob",
      }),
    }),
  }),
});

export const {
  useAddElectiveSpecializationMutation,
  useUpdateElectiveSpecializationMutation,
  useListElectiveSpecializationQuery,
  useShowElectiveSpecializationQuery,
  useDeleteElectiveSpecializationMutation,
  useLazyDownloadBulkElectiveSpecializationCreateTemplateQuery,
  useUploadBulkElectiveSpecializationDataMutation,
  useImportBulkElectiveSpecializationDataMutation,
  useDownloadElectiveSpecializationsReportMutation,
} = electiveSpecializationApi;

export default electiveSpecializationApi;

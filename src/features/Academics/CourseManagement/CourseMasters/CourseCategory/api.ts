import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { COURSE_CATEGORY_URL, COURSE_MASTERS, DOWNLOAD_CATEGORY_REPORT } from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

import {
  IApiCourseCategoryResponse,
  IFetchCourseMasterRequest,
  IShowCourseCategoryResponse,
  IFetchSubFacultyRequest,
  ICourseCategoryResponse,
  IDownloadReportResponse,
  IDownloadRequest,
  ICourseCategoryRequest,
  ICourseCategoriesPayload,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { IBulkUploadResponse } from "@/features/Employees/EmployeesRecords/employeeRecord";

const { COURSE_CATEGORY } = API_TAG_TYPES;
const { DOWNLOAD_COURSE_CATEGORIES_REPORT, DOWNLOAD_BULK_COURSE_CATEGORIES, UPLOAD_BULK_COURSE_CATEGORIES } =
  COURSE_MASTERS;

const courseCategoryApi = createApi({
  reducerPath: "courseCategoryApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [COURSE_CATEGORY],
  endpoints: (builder) => ({
    addCourseCategory: builder.mutation<IApiCourseCategoryResponse, ICourseCategoriesPayload>({
      query: (data) => ({
        url: COURSE_CATEGORY_URL,
        method: POST,
        data: { course_category: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [COURSE_CATEGORY],
    }),
    updateCourseCategory: builder.mutation<IApiCourseCategoryResponse, ICourseCategoryRequest>({
      query: ({ id, data }) => ({
        url: `${COURSE_CATEGORY_URL}/${id}`,
        method: PUT,
        data: { course_category: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [COURSE_CATEGORY],
    }),
    listCourseCategories: builder.query<ICourseCategoryResponse, IFetchSubFacultyRequest>({
      query: (data) => ({
        url: `${COURSE_CATEGORY_URL}`,
        method: GET,
        data,
      }),
      providesTags: [COURSE_CATEGORY],
    }),
    showCourseCategory: builder.query<IShowCourseCategoryResponse, IFetchCourseMasterRequest>({
      query: ({ uid }) => ({
        url: `${COURSE_CATEGORY_URL}/${uid}`,
        method: GET,
      }),
    }),
    deleteCourseCategory: builder.mutation<IApiCourseCategoryResponse, string>({
      query: (id) => ({
        url: `${COURSE_CATEGORY_URL}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [COURSE_CATEGORY],
    }),
    downloadReport: builder.query<IDownloadReportResponse, IDownloadRequest>({
      query: (data) => ({
        url: DOWNLOAD_CATEGORY_REPORT,
        method: GET,
        data,
      }),
    }),

    downloadBulkCourseCategoryCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_COURSE_CATEGORIES}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    uploadBulkCourseCategoryData: builder.mutation<IBulkUploadResponse, { formData: FormData; subfaculty_key: string }>(
      {
        query: ({ formData, subfaculty_key }) => ({
          url: `${UPLOAD_BULK_COURSE_CATEGORIES}/upload?subfaculty_key=${subfaculty_key}`,
          method: POST,
          data: formData,
          showSuccesNotification: true,
        }),
      },
    ),

    importBulkCourseCategoryData: builder.mutation<IBulkUploadResponse, { formData: FormData; subfaculty_key: string }>(
      {
        query: ({ formData, subfaculty_key }) => ({
          url: `${UPLOAD_BULK_COURSE_CATEGORIES}/import?subfaculty_key=${subfaculty_key}`,
          method: POST,
          data: formData,
          showSuccesNotification: true,
        }),
        invalidatesTags: [COURSE_CATEGORY],
      },
    ),

    downloadCourseCategoriesReport: builder.mutation<Blob, { sub_facultykey: string }>({
      query: ({ sub_facultykey }) => ({
        url: `${DOWNLOAD_COURSE_CATEGORIES_REPORT}&subfaculty_key=${sub_facultykey}`,
        method: GET,
        responseType: "blob",
      }),
    }),
  }),
});

export const {
  useAddCourseCategoryMutation,
  useUpdateCourseCategoryMutation,
  useListCourseCategoriesQuery,
  useShowCourseCategoryQuery,
  useDeleteCourseCategoryMutation,
  useLazyDownloadBulkCourseCategoryCreateTemplateQuery,
  useUploadBulkCourseCategoryDataMutation,
  useImportBulkCourseCategoryDataMutation,
  useDownloadCourseCategoriesReportMutation,
} = courseCategoryApi;

export default courseCategoryApi;

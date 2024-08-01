import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";

import { COURSE_CATEGORY_URL, DOWNLOAD_CATEGORY_REPORT } from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

import {
  IApiCourseCategoryResponse,
  IFetchCourseMasterRequest,
  ICourseCategory,
  IShowCourseCategoryResponse,
  IFetchSubFacultyRequest,
  ICourseCategoryResponse,
  IDownloadReportResponse,
  IDownloadRequest,
  ICourseCategoryRequest,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";

const { COURSE_CATEGORY } = API_TAG_TYPES;

const courseCategoryApi = createApi({
  reducerPath: "courseCategoryApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [COURSE_CATEGORY],
  endpoints: (builder) => ({
    addCourseCategory: builder.mutation<IApiCourseCategoryResponse, ICourseCategory>({
      query: (data) => ({
        url: COURSE_CATEGORY_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [COURSE_CATEGORY],
    }),
    updateCourseCategory: builder.mutation<IApiCourseCategoryResponse, ICourseCategoryRequest>({
      query: ({ id, data }) => ({
        url: `${COURSE_CATEGORY_URL}/${id}`,
        method: PUT,
        data,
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
  }),
  refetchOnFocus: true,
});

export const {
  useAddCourseCategoryMutation,
  useUpdateCourseCategoryMutation,
  useListCourseCategoriesQuery,
  useShowCourseCategoryQuery,
  useDeleteCourseCategoryMutation,
  useDownloadReportQuery,
} = courseCategoryApi;

export default courseCategoryApi;

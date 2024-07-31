import { createApi } from "@reduxjs/toolkit/query/react";
import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { COURSE_CATEGORY_URL } from "@/utils/constants/urlConstant";

import {
  IApiCourseCategoryResponse,
  IFetchCourseMasterRequest,
  ICourseCategory,
  IShowCourseCategoryResponse,
  IFetchSubFacultyRequest,
  ICourseCategoryResponse,
} from "@/features/Academics/CourseManagement/CourseMasters/course_master";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

const courseCategoryApi = createApi({
  reducerPath: "courseCategoryApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["courseCategory"],
  endpoints: (builder) => ({
    addCourseCategory: builder.mutation<IApiCourseCategoryResponse, ICourseCategory>({
      query: (data) => ({
        url: COURSE_CATEGORY_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["courseCategory"],
    }),
    updateCourseCategory: builder.mutation<IApiCourseCategoryResponse, { id: string; data: ICourseCategory }>({
      query: ({ id, data }) => ({
        url: `${COURSE_CATEGORY_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["courseCategory"],
    }),
    listCourseCategories: builder.query<ICourseCategoryResponse, IFetchSubFacultyRequest>({
      query: (data) => ({
        url: `${COURSE_CATEGORY_URL}`,
        method: GET,
        data,
      }),
      providesTags: ["courseCategory"],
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
      invalidatesTags: ["courseCategory"],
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
} = courseCategoryApi;

export default courseCategoryApi;

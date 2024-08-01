import { createApi } from "@reduxjs/toolkit/query/react";
import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { DOWNLOAD_RESULT_TOOL_TYPE_REPORT, RESULT_TOOL_TYPE_URL } from "@/utils/constants/urlConstant";

import axiosBaseQuery from "@/axiosconfig/baseQuery";
import {
  IApiResultToolTypeResponse,
  IResultToolType,
  IResultToolTypeResponse,
  IShowResultToolTypeResponse,
  IFetchCourseMasterRequest,
  IDownloadReportResponse,
} from "@/features/Academics/CourseManagement/CourseMasters/course_master";

const resultToolTypeApi = createApi({
  reducerPath: "resultToolTypeApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["resultToolType"],
  endpoints: (builder) => ({
    addResultToolType: builder.mutation<IApiResultToolTypeResponse, IResultToolType>({
      query: (data) => ({
        url: RESULT_TOOL_TYPE_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["resultToolType"],
    }),
    updateResultToolType: builder.mutation<
      IApiResultToolTypeResponse,
      { id: string | undefined; data: IResultToolType }
    >({
      query: ({ id, data }) => ({
        url: `${RESULT_TOOL_TYPE_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["resultToolType"],
    }),
    listResultToolType: builder.query<IResultToolTypeResponse, void>({
      query: () => ({
        url: `${RESULT_TOOL_TYPE_URL}`,
        method: GET,
      }),
      providesTags: ["resultToolType"],
    }),
    showResultToolType: builder.query<IShowResultToolTypeResponse, IFetchCourseMasterRequest>({
      query: ({ uid }) => ({
        url: `${RESULT_TOOL_TYPE_URL}/${uid}`,
        method: GET,
      }),
    }),
    deleteResultToolType: builder.mutation<IApiResultToolTypeResponse, string | undefined>({
      query: (id) => ({
        url: `${RESULT_TOOL_TYPE_URL}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["resultToolType"],
    }),
    downloadReport: builder.query<IDownloadReportResponse, void>({
      query: () => ({
        url: DOWNLOAD_RESULT_TOOL_TYPE_REPORT,
        method: GET,
      }),
    }),
  }),
  refetchOnFocus: true,
});

export const {
  useAddResultToolTypeMutation,
  useUpdateResultToolTypeMutation,
  useListResultToolTypeQuery,
  useShowResultToolTypeQuery,
  useDeleteResultToolTypeMutation,
  useDownloadReportQuery,
} = resultToolTypeApi;

export default resultToolTypeApi;

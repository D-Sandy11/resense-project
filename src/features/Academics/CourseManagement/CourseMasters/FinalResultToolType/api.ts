import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import {
  IApiResultToolTypeResponse,
  IResultToolType,
  IResultToolTypeResponse,
  IShowResultToolTypeResponse,
  IFetchCourseMasterRequest,
  IDownloadReportResponse,
  IResultToolTypeRequest,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { DOWNLOAD_RESULT_TOOL_TYPE_REPORT, RESULT_TOOL_TYPE_URL } from "@/utils/constants/urlConstant";

const { ResultToolType } = API_TAG_TYPES;
const resultToolTypeApi = createApi({
  reducerPath: "resultToolTypeApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [ResultToolType],
  endpoints: (builder) => ({
    addResultToolType: builder.mutation<IApiResultToolTypeResponse, IResultToolType>({
      query: (data) => ({
        url: RESULT_TOOL_TYPE_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ResultToolType],
    }),
    updateResultToolType: builder.mutation<IApiResultToolTypeResponse, IResultToolTypeRequest>({
      query: ({ id, data }) => ({
        url: `${RESULT_TOOL_TYPE_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ResultToolType],
    }),
    listResultToolType: builder.query<IResultToolTypeResponse, void>({
      query: () => ({
        url: `${RESULT_TOOL_TYPE_URL}`,
        method: GET,
      }),
      providesTags: [ResultToolType],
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
      invalidatesTags: [ResultToolType],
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

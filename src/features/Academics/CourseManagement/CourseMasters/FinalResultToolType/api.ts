import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import {
  IApiResultToolTypeResponse,
  IResultToolTypePayload,
  IResultToolTypeResponse,
  IShowResultToolTypeResponse,
  IFetchCourseMasterRequest,
  IDownloadReportResponse,
  IResultToolTypeRequest,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { DOWNLOAD_RESULT_TOOL_TYPE_REPORT, RESULT_TOOL_TYPE_URL } from "@/utils/constants/urlConstant";
import { COURSE_MASTERS } from "@/utils/constants/urlConstant";
import { IBulkUploadResponse } from "@/features/Employees/EmployeesRecords/employeeRecord";

const { ResultToolType } = API_TAG_TYPES;
const {
  DOWNLOAD_BULK_FINAL_RESULT_TOOL_TYPES,
  UPLOAD_BULK_FINAL_RESULT_TOOL_TYPES,
  DOWNLOAD_FINAL_RESULT_TOOL_TYPES_REPORT,
} = COURSE_MASTERS;
const resultToolTypeApi = createApi({
  reducerPath: "resultToolTypeApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [ResultToolType],
  endpoints: (builder) => ({
    addResultToolType: builder.mutation<IApiResultToolTypeResponse, IResultToolTypePayload>({
      query: (data) => ({
        url: RESULT_TOOL_TYPE_URL,
        method: POST,
        data: { final_result_tool_type: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [ResultToolType],
    }),
    updateResultToolType: builder.mutation<IApiResultToolTypeResponse, IResultToolTypeRequest>({
      query: ({ id, data }) => ({
        url: `${RESULT_TOOL_TYPE_URL}/${id}`,
        method: PUT,
        data: { final_result_tool_type: data },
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

    downloadBulkFinalResultToolTypeCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_FINAL_RESULT_TOOL_TYPES}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    uploadBulkFinalResultToolTypeData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formDataObj) => ({
        url: `${UPLOAD_BULK_FINAL_RESULT_TOOL_TYPES}/upload`,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
    }),

    importBulkFinalResultToolTypeData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formData) => ({
        url: `${UPLOAD_BULK_FINAL_RESULT_TOOL_TYPES}/import`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ResultToolType],
    }),

    downloadFinalResultToolTypesReport: builder.mutation<Blob, void>({
      query: () => ({
        url: DOWNLOAD_FINAL_RESULT_TOOL_TYPES_REPORT,
        method: GET,
        responseType: "blob",
      }),
    }),
  }),
});

export const {
  useAddResultToolTypeMutation,
  useUpdateResultToolTypeMutation,
  useListResultToolTypeQuery,
  useShowResultToolTypeQuery,
  useDeleteResultToolTypeMutation,
  useLazyDownloadBulkFinalResultToolTypeCreateTemplateQuery,
  useUploadBulkFinalResultToolTypeDataMutation,
  useImportBulkFinalResultToolTypeDataMutation,
  useDownloadFinalResultToolTypesReportMutation,
} = resultToolTypeApi;

export default resultToolTypeApi;

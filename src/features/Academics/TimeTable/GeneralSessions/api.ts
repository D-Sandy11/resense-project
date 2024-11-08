import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE, PUT } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { IBulkUploadResponse, IGeneralSessionCreateRequest, IGeneralSessionResponse } from "./GeneralSession";
import {
  DOWNLOAD_BULK_GENERAL_SESSION_URL,
  DOWNLOAD_GENERAL_SESSION_REPORT,
  GENERAL_SESSION_URL,
  IMPORT_BULK_GENERAL_SESSION_URL,
  UPLOAD_BULK_GENERAL_SESSION_URL,
} from "@/utils/constants/urlConstant";

const { GENERAL_SESSION } = API_TAG_TYPES;

const generalSessionApi = createApi({
  reducerPath: "generalSessionApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [GENERAL_SESSION],

  endpoints: (builder) => ({
    createGeneralSession: builder.mutation<IGeneralSessionResponse, IGeneralSessionCreateRequest>({
      query: (data) => ({
        url: GENERAL_SESSION_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [GENERAL_SESSION],
    }),

    getSessions: builder.query<IGeneralSessionResponse, void>({
      query: () => ({
        url: GENERAL_SESSION_URL,
        method: GET,
      }),
      providesTags: [GENERAL_SESSION],
    }),

    getSession: builder.query<IGeneralSessionResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${GENERAL_SESSION_URL}/${uid}`,
        method: GET,
      }),
    }),

    deleteSession: builder.mutation<IGeneralSessionResponse, string>({
      query: (uid) => ({
        url: `${GENERAL_SESSION_URL}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [GENERAL_SESSION],
    }),

    updateSession: builder.mutation({
      query: ({ id, data }) => {
        return {
          url: `${GENERAL_SESSION_URL}/${id}`,
          method: PUT,
          data: {
            general_sessions: data.general_sessions,
          },
          showSuccesNotification: true,
        };
      },
      invalidatesTags: [GENERAL_SESSION],
    }),
    downloadReport: builder.mutation<Blob, void>({
      query: () => ({
        url: DOWNLOAD_GENERAL_SESSION_REPORT,
        method: GET,
        responseType: "blob",
      }),
    }),
    downloadBulkCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_GENERAL_SESSION_URL}`,
        method: GET,
        responseType: "blob",
      }),
    }),
    uploadBulkEmployeeData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formDataObj) => ({
        url: UPLOAD_BULK_GENERAL_SESSION_URL,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
    }),
    importBulkGeneralSessionData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formData) => ({
        url: IMPORT_BULK_GENERAL_SESSION_URL,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [GENERAL_SESSION],
    }),
  }),
});

export const {
  useCreateGeneralSessionMutation,
  useGetSessionsQuery,
  useGetSessionQuery,
  useDeleteSessionMutation,
  useUpdateSessionMutation,
  useDownloadReportMutation,
  useLazyDownloadBulkCreateTemplateQuery,
  useUploadBulkEmployeeDataMutation,
  useImportBulkGeneralSessionDataMutation,
} = generalSessionApi;

export default generalSessionApi;

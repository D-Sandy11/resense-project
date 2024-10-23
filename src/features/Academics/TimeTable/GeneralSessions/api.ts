import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE, PUT } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import {
  ICreateMinorQualificationTitle,
  // IDownloadReportResponse,
  IMinorQualificationTitleDeleteUpdateResponse,
  IMinorQualificationTitleMultipleResponse,
  IMinorQualificationTitleSingleResponse,
} from "./GeneralSession";
import { DOWNLOAD_GENERAL_SESSION_REPORT, GENERAL_SESSION_URL } from "@/utils/constants/urlConstant";

const { GENERAL_SESSION } = API_TAG_TYPES;

const generalSessionApi = createApi({
  reducerPath: "generalSessionApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [GENERAL_SESSION],

  endpoints: (builder) => ({
    createGeneralSession: builder.mutation<IMinorQualificationTitleSingleResponse, ICreateMinorQualificationTitle>({
      query: (data) => ({
        url: GENERAL_SESSION_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [GENERAL_SESSION],
    }),

    getSessions: builder.query<IMinorQualificationTitleMultipleResponse, void>({
      query: () => ({
        url: GENERAL_SESSION_URL,
        method: GET,
      }),
      providesTags: [GENERAL_SESSION],
    }),

    getSession: builder.query<IMinorQualificationTitleSingleResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${GENERAL_SESSION_URL}/${uid}`,
        method: GET,
      }),
    }),

    deleteSession: builder.mutation<IMinorQualificationTitleDeleteUpdateResponse, string>({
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
  }),
});

export const {
  useCreateGeneralSessionMutation,
  useGetSessionsQuery,
  useGetSessionQuery,
  useDeleteSessionMutation,
  useUpdateSessionMutation,
  useDownloadReportMutation,
} = generalSessionApi;

export default generalSessionApi;

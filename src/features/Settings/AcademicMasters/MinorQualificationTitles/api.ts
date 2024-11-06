import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

import { MINOR_QUALIFICATION_TITLE } from "@/utils/constants/urlConstant";
import {
  ICreateMinorQualificationTitle,
  IMinorQualificationTitleDeleteUpdateResponse,
  IMinorQualificationTitleMultipleResponse,
  IMinorQualificationTitleSingleResponse,
} from "@/features/Settings/AcademicMasters/MinorQualificationTitles/MinorQualificationTitles";

const { MINOR_QUAL, MINOR_QUAL_LIST } = API_TAG_TYPES;

const minorQualificationTitlesApi = createApi({
  reducerPath: "minorQualificationTitlesApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [MINOR_QUAL, MINOR_QUAL_LIST],

  endpoints: (builder) => ({
    createMinorQualificationTitles: builder.mutation<
      IMinorQualificationTitleSingleResponse,
      ICreateMinorQualificationTitle
    >({
      query: (data) => ({
        url: MINOR_QUALIFICATION_TITLE,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [MINOR_QUAL_LIST],
    }),

    fetchMinorQualificationTitles: builder.query<IMinorQualificationTitleMultipleResponse, void>({
      query: () => ({
        url: MINOR_QUALIFICATION_TITLE,
        method: GET,
      }),
      providesTags: [MINOR_QUAL_LIST],
    }),

    fetchMinorQualificationTitle: builder.query<IMinorQualificationTitleSingleResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${MINOR_QUALIFICATION_TITLE}/${uid}`,
        method: GET,
      }),
    }),

    deleteMinorQualificationTitle: builder.mutation<IMinorQualificationTitleDeleteUpdateResponse, string>({
      query: (uid) => ({
        url: `${MINOR_QUALIFICATION_TITLE}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [MINOR_QUAL_LIST],
    }),

    updateMinorQualificationTitle: builder.mutation<
      IMinorQualificationTitleDeleteUpdateResponse,
      { uid: string; minor_qualification_title: ICreateMinorQualificationTitle }
    >({
      query: ({ uid, minor_qualification_title }) => ({
        url: `${MINOR_QUALIFICATION_TITLE}/${uid}`,
        method: PUT,
        data: {
          minor_qualification_title: minor_qualification_title.minor_qualification_title,
        },
        showSuccesNotification: true,
      }),
      invalidatesTags: [MINOR_QUAL_LIST],
    }),
  }),
});

export const {
  useCreateMinorQualificationTitlesMutation,
  useFetchMinorQualificationTitlesQuery,
  useFetchMinorQualificationTitleQuery,
  useUpdateMinorQualificationTitleMutation,
  useDeleteMinorQualificationTitleMutation,
} = minorQualificationTitlesApi;

export default minorQualificationTitlesApi;

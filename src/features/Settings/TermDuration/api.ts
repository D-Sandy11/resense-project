import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT } from "@/utils/constants/apiConstants";

import { SYSTEM_CONSTANTS, TERM_DURATION_URL } from "@/utils/constants/urlConstant";
import { TERM_DURATION_LIST } from "@/features/Settings/constants";

import {
  IEditApiResponse,
  IFetchAcademicYearsRequest,
  IFetchAcademicYearsResponse,
  IFetchTermDurationRequest,
  IFetchTermDurationResponseNew,
  IListKeyValueDataResponse,
  ISystemConstApiRequest,
  ITermDurationDataRequest,
} from "@/features/Settings/TermDuration/termDuration";

const { FETCH_ACADEMIC_YEARS, FETCH_TERM_DETAILS, UPDATE_ACADEMIC_PATTERN, ADD_ACADEMIC_PATTERN } = TERM_DURATION_URL;

const termDurationApi = createApi({
  reducerPath: "termDurationApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [TERM_DURATION_LIST],
  endpoints: (builder) => ({
    fetchTermList: builder.query<IFetchTermDurationResponseNew, IFetchTermDurationRequest>({
      query: (data) => ({
        url: FETCH_TERM_DETAILS,
        method: GET,
        data,
      }),
      providesTags: [TERM_DURATION_LIST],
    }),
    fetchAcademicYears: builder.query<IFetchAcademicYearsResponse, IFetchAcademicYearsRequest>({
      query: (data) => ({
        url: FETCH_ACADEMIC_YEARS,
        method: GET,
        data,
        showFailureNotification: true,
      }),
    }),
    fetchListKeyValueData: builder.query<IListKeyValueDataResponse, ISystemConstApiRequest>({
      query: (data) => ({
        url: SYSTEM_CONSTANTS,
        method: GET,
        data,
      }),
    }),
    editTermDuration: builder.mutation<IEditApiResponse, ITermDurationDataRequest>({
      query: (data) => ({
        url: UPDATE_ACADEMIC_PATTERN,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [TERM_DURATION_LIST],
    }),
    addTermDuration: builder.mutation<IEditApiResponse, ITermDurationDataRequest>({
      query: (data) => ({
        url: ADD_ACADEMIC_PATTERN,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [TERM_DURATION_LIST],
    }),
  }),
});

export const {
  useFetchTermListQuery,
  useFetchAcademicYearsQuery,
  useFetchListKeyValueDataQuery,
  useEditTermDurationMutation,
  useAddTermDurationMutation,
} = termDurationApi;

export default termDurationApi;

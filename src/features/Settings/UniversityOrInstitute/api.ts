import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, PUT } from "@/utils/constants/apiConstants";
import { REGIONS_URL, SYSTEM_CONSTANTS, UNI_INST_API } from "@/utils/constants/urlConstant";
import {
  IFetchAcademicYearsRequest,
  IFetchAcademicYearsResponse,
  IFetchOrganisationDetailsResponce,
  IFetchRegionRequest,
  IFetchRegionResponse,
  IFetchStatesRequest,
  IFetchStatesResponse,
  IListKeyValueDataResponse,
  IUpdataOrganisationRequest,
} from "@/features/Settings/UniversityOrInstitute/universityOrInstitute";

const { ORGANISATION_EDIT_URL, ESTABLISHMENT_YEARS_URL, EDU_LEVEL_UPDATE_URL } = UNI_INST_API;

const universitesInstituteApi = createApi({
  reducerPath: "universitesInstituteApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["organisationList"],
  endpoints: (builder) => ({
    fetchOrganisationDetails: builder.query<IFetchOrganisationDetailsResponce, string>({
      query: (uid) => ({
        url: ORGANISATION_EDIT_URL.replace(":uid", uid),
        method: GET,
      }),
      providesTags: ["organisationList"],
    }),
    updataOrganisation: builder.mutation<IFetchOrganisationDetailsResponce, IUpdataOrganisationRequest>({
      query: ({ uid, ...rest }) => ({
        url: ORGANISATION_EDIT_URL.replace(":uid", uid),
        method: PUT,
        data: rest,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["organisationList"],
    }),
    fetchStates: builder.query<IFetchStatesResponse, IFetchStatesRequest>({
      query: (data) => ({
        url: REGIONS_URL,
        method: GET,
        data,
      }),
    }),
    fetchRegion: builder.query<IFetchRegionResponse, IFetchRegionRequest>({
      query: () => ({
        url: REGIONS_URL,
        method: GET,
      }),
    }),
    fetchAcademicYears: builder.query<IFetchAcademicYearsResponse, IFetchAcademicYearsRequest>({
      query: (data) => ({
        url: ESTABLISHMENT_YEARS_URL,
        method: GET,
        data,
      }),
    }),
    updataEduLevels: builder.mutation<IFetchOrganisationDetailsResponce, IUpdataOrganisationRequest>({
      query: ({ uid, ...rest }) => ({
        url: EDU_LEVEL_UPDATE_URL.replace(":uid", uid),
        method: PUT,
        data: rest,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["organisationList"],
    }),
    fetchListKeyValueData: builder.query<IListKeyValueDataResponse, object>({
      query: (data) => ({
        url: SYSTEM_CONSTANTS,
        method: GET,
        data,
      }),
    }),
  }),
});

export const {
  useFetchOrganisationDetailsQuery,
  useUpdataOrganisationMutation,
  useFetchRegionQuery,
  useFetchStatesQuery,
  useFetchAcademicYearsQuery,
  useUpdataEduLevelsMutation,
  useFetchListKeyValueDataQuery,
} = universitesInstituteApi;

export default universitesInstituteApi;

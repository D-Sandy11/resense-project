import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE, PUT } from "@/utils/constants/apiConstants";
import {
  CURRICULUM_SCHEMES,
  OFFERED_BY,
  SCHEME_BOS_MINORS,
  SCHEME_HONORS,
  MINORS_LIST,
  SCHEME_MINORS,
  SCHEME_HONORS_PROGRAM_LIST,
  CURRICULUM_SCHEME_LIST_BATCH_SCHEME,
} from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import {
  ICreateBOSMinorPayload,
  ICreateBOSMinorResponse,
  ICreateCurriculumScheme,
  ICreateHonor,
  ICurriculumSchemeCreateResponse,
  ICurriculumSchemeFetchResponse,
  ICurriculumSchemeListResponse,
  IFetchBOSMinorsListResponse,
  IFetchBOSMinorsMinorQualTitleResponse,
  IFetchHonorResponse,
  IFetchHonorsListResponse,
  IFetchOfferedByListRequest,
  IFetchHonorsParams,
  IFetchProgramsListResponse,
  IGetBOSMinorResponse,
  IOfferedByResponse,
  IParamsData,
  IParamsDataToFetchBOSMinors,
  ITransformedBOSMinorPayload,
  ICreateSchemeMinorResponse,
  IMinorsCreateApiPayload,
  IGetSchemeMinorsResponse,
  IGetSingleMinorResponse,
  IGetProgramListForCurriculumSchemeHonors,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import { CURRICULUM_SCHEME_LIST } from "@/features/Academics/ProgramManagement/CurriculumScheme/constants";
import {
  IFetchCurriculumSchemesResponse,
  IGetCurriculumSchemesPayload,
} from "@/features/Academics/ProgramManagement/BatchSchemeMapping/BatchSchemeMapping";

const {
  CURRICULUM_SCHEMES_API,
  HONORS_API,
  FETCH_CURRICULUM_SCHEMES,
  MINOR_QUAL_LIST,
  MINOR_QUAL,
  FETCH_BOS_MINORS,
  BOS_MINORS,
  MINORS_API,
  SINGLE_UPDATE_SCHEME,
} = API_TAG_TYPES;

const curriculumSchemesApi = createApi({
  reducerPath: "curriculumSchemesApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [CURRICULUM_SCHEMES_API, HONORS_API, FETCH_CURRICULUM_SCHEMES, MINORS_API, SINGLE_UPDATE_SCHEME],
  endpoints: (builder) => ({
    fetchCurriculumSchemesList: builder.query<ICurriculumSchemeListResponse, IParamsData>({
      query: ({ edu_level, bos_scheme }) => {
        // Construct the query parameters dynamically
        return {
          url: `${CURRICULUM_SCHEMES}/${CURRICULUM_SCHEME_LIST}?bos_scheme=${bos_scheme}&edu_level=${edu_level}`,
          method: GET,
        };
      },
      providesTags: [FETCH_CURRICULUM_SCHEMES],
    }),

    createCurriculumScheme: builder.mutation<ICurriculumSchemeCreateResponse, ICreateCurriculumScheme>({
      query: (data) => ({
        url: `${CURRICULUM_SCHEMES}`,
        method: POST,
        data: { curriculum_scheme: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [CURRICULUM_SCHEMES_API, FETCH_CURRICULUM_SCHEMES],
    }),

    fetchCurriculumSchemes: builder.query<ICurriculumSchemeFetchResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${CURRICULUM_SCHEMES}/${uid}`,
        method: GET,
      }),
      keepUnusedDataFor: 0,
      providesTags: [SINGLE_UPDATE_SCHEME],
    }),

    fetchProgramList: builder.query<IFetchProgramsListResponse, { program_uid: string; bos_scheme: boolean }>({
      query: ({ program_uid, bos_scheme }) => ({
        url: `${CURRICULUM_SCHEMES}/program_list?program_uid=${program_uid}&bos_scheme=${bos_scheme}`,
        method: GET,
      }),
    }),

    fetchFirstProgramList: builder.query<IFetchProgramsListResponse, { edu_level: string; bos_scheme: boolean }>({
      query: ({ edu_level, bos_scheme }) => ({
        url: `${CURRICULUM_SCHEMES}/program_list?bos_scheme=${bos_scheme}&edu_level=${edu_level}`,
        method: GET,
      }),
    }),

    deleteCurriculumScheme: builder.mutation<ICurriculumSchemeFetchResponse, string>({
      query: (uid) => ({
        url: `${CURRICULUM_SCHEMES}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [FETCH_CURRICULUM_SCHEMES, CURRICULUM_SCHEMES_API],
    }),

    updateCurriculumScheme: builder.mutation<
      ICurriculumSchemeFetchResponse,
      { uid: string; curriculum_scheme: ICreateCurriculumScheme }
    >({
      query: ({ uid, curriculum_scheme }) => ({
        url: `${CURRICULUM_SCHEMES}/${uid}`,
        method: PUT,
        data: { curriculum_scheme: curriculum_scheme },
        showSuccesNotification: true,
      }),
      invalidatesTags: [CURRICULUM_SCHEMES_API, FETCH_CURRICULUM_SCHEMES, SINGLE_UPDATE_SCHEME],
    }),
    fetchHonorsList: builder.query<IFetchHonorsListResponse, IFetchHonorsParams>({
      query: ({ scheme_uid, program_uid }) => ({
        url: `${SCHEME_HONORS}/?scheme_uid=${scheme_uid}&program_uid=${program_uid}`,
        method: GET,
      }),
      providesTags: [HONORS_API, CURRICULUM_SCHEMES_API],
    }),

    fetchHonor: builder.query<IFetchHonorResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${SCHEME_HONORS}/${uid}`,
        method: GET,
      }),
      providesTags: [HONORS_API],
    }),

    deleteHonor: builder.mutation<IFetchHonorResponse, string>({
      query: (uid) => ({
        url: `${SCHEME_HONORS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [HONORS_API, CURRICULUM_SCHEMES_API],
    }),

    createHonor: builder.mutation<IFetchHonorResponse, ICreateHonor>({
      query: (honor) => ({
        url: SCHEME_HONORS,
        method: POST,
        data: {
          honor,
        },
        showSuccesNotification: true,
      }),
      invalidatesTags: [HONORS_API, CURRICULUM_SCHEMES_API],
    }),

    updateHonor: builder.mutation<IFetchHonorResponse, { uid: string; honor: ICreateHonor }>({
      query: ({ uid, honor }) => ({
        url: `${SCHEME_HONORS}/${uid}`,
        method: PUT,
        data: { honor: honor },
        showSuccesNotification: true,
      }),
      invalidatesTags: [HONORS_API],
    }),

    fetchBOSMinorsList: builder.query<IFetchBOSMinorsMinorQualTitleResponse, { scheme_uid: string }>({
      query: ({ scheme_uid }) => ({
        url: `${SCHEME_BOS_MINORS}/bos_minor_list/?scheme_uid=${scheme_uid}`,
      }),
      providesTags: [MINOR_QUAL_LIST, MINOR_QUAL],
    }),

    createBOSMinor: builder.mutation<ICreateBOSMinorResponse, ICreateBOSMinorPayload>({
      query: (bosMinorPayload) => ({
        url: `${SCHEME_BOS_MINORS}`,
        method: POST,
        data: {
          bos_minor: bosMinorPayload,
        },
        showSuccesNotification: true,
      }),
      invalidatesTags: [FETCH_BOS_MINORS, BOS_MINORS],
    }),

    fetchBOSMinors: builder.query<IGetBOSMinorResponse, { scheme_uid: string }>({
      query: ({ scheme_uid }) => ({
        url: `${SCHEME_BOS_MINORS}/?scheme_uid=${scheme_uid}`,
        method: GET,
      }),
      providesTags: [FETCH_BOS_MINORS, BOS_MINORS],
    }),

    fetchBOSMinor: builder.query<ICreateBOSMinorResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${SCHEME_BOS_MINORS}/${uid}`,
      }),
    }),

    deleteBOSMinor: builder.mutation<IGetBOSMinorResponse, string>({
      query: (uid) => ({
        url: `${SCHEME_BOS_MINORS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [FETCH_BOS_MINORS, BOS_MINORS, CURRICULUM_SCHEMES_API],
    }),

    updateBOSMinor: builder.mutation<ICreateBOSMinorResponse, { uid: string; bos_minor: ITransformedBOSMinorPayload }>({
      query: ({ uid, bos_minor }) => ({
        url: `${SCHEME_BOS_MINORS}/${uid}`,
        method: PUT,
        data: { bos_minor: bos_minor },
        showSuccesNotification: true,
      }),
      invalidatesTags: [FETCH_BOS_MINORS, BOS_MINORS, CURRICULUM_SCHEMES_API],
    }),

    fetchOfferedByList: builder.query<IOfferedByResponse, IFetchOfferedByListRequest>({
      query: ({ scheme_uid, edu_unit_uid }) => ({
        url: `${OFFERED_BY}/?scheme_uid=${scheme_uid}&edu_unit_uid=${edu_unit_uid}`,
        method: GET,
      }),
    }),

    fetchBOSMinorsListForMinors: builder.query<IFetchBOSMinorsListResponse, IParamsDataToFetchBOSMinors>({
      query: ({ scheme_uid, offered_by_uid, bos_scheme }) => ({
        url: `${MINORS_LIST}/?scheme_uid=${scheme_uid}&offered_by_uid=${offered_by_uid}&bos_scheme=${bos_scheme}`,
        method: GET,
      }),
    }),

    createMinor: builder.mutation<ICreateSchemeMinorResponse, IMinorsCreateApiPayload>({
      query: ({ minor }) => ({
        url: `${SCHEME_MINORS}`,
        method: POST,
        data: {
          minor: minor,
        },
        showSuccesNotification: true,
      }),
      invalidatesTags: [MINORS_API],
    }),

    fetchMinors: builder.query<IGetSchemeMinorsResponse, { scheme_uid: string; edu_unit_uid: string }>({
      query: ({ scheme_uid, edu_unit_uid }) => ({
        url: `${SCHEME_MINORS}/?scheme_uid=${scheme_uid}&edu_unit_uid=${edu_unit_uid}`,
        method: GET,
      }),
      providesTags: [MINORS_API],
    }),

    fetchMinor: builder.query<IGetSingleMinorResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${SCHEME_MINORS}/${uid}`,
        method: GET,
      }),
    }),

    deleteMinor: builder.mutation<IFetchHonorResponse, string>({
      query: (uid) => ({
        url: `${SCHEME_MINORS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [MINORS_API],
    }),

    updateMinor: builder.mutation<ICreateSchemeMinorResponse, { uid: string; minor: IMinorsCreateApiPayload }>({
      query: ({ uid, minor }) => ({
        url: `${SCHEME_MINORS}/${uid}`,
        method: PUT,
        data: { minor: minor.minor },
        showSuccesNotification: true,
      }),
      invalidatesTags: [MINORS_API],
    }),

    getProgramListForCurriculumSchemeHonors: builder.query<
      IGetProgramListForCurriculumSchemeHonors,
      { scheme_uid: string }
    >({
      query: ({ scheme_uid }) => ({
        url: `${SCHEME_HONORS_PROGRAM_LIST}/?scheme_uid=${scheme_uid}`,
        method: GET,
      }),
    }),

    fetchCurriculumSchemesListForBatches: builder.query<IFetchCurriculumSchemesResponse, IGetCurriculumSchemesPayload>({
      query: ({ edu_level, program_uid }) => ({
        url: `${CURRICULUM_SCHEME_LIST_BATCH_SCHEME}/?edu_level=${edu_level}&program_uid=${program_uid}`,
        method: GET,
      }),
      providesTags: [CURRICULUM_SCHEMES_API, FETCH_CURRICULUM_SCHEMES],
    }),

    fetchCurriculumSchemesListToCloneSchemes: builder.query<ICurriculumSchemeListResponse, IParamsData>({
      query: ({ edu_level, bos_scheme }) => ({
        url: `${CURRICULUM_SCHEMES}/${CURRICULUM_SCHEME_LIST}?bos_scheme=${bos_scheme}&edu_level=${edu_level}&is_clone=true`,
        method: GET,
      }),
      providesTags: [CURRICULUM_SCHEMES_API, FETCH_CURRICULUM_SCHEMES],
    }),
  }),
});

export const {
  useFetchCurriculumSchemesListQuery,
  useFetchCurriculumSchemesQuery,
  useCreateCurriculumSchemeMutation,
  useDeleteCurriculumSchemeMutation,
  useUpdateCurriculumSchemeMutation,
  useFetchHonorsListQuery,
  useFetchHonorQuery,
  useDeleteHonorMutation,
  useCreateHonorMutation,
  useUpdateHonorMutation,
  useFetchBOSMinorsListQuery,
  useCreateBOSMinorMutation,
  useFetchBOSMinorsQuery,
  useFetchBOSMinorQuery,
  useDeleteBOSMinorMutation,
  useUpdateBOSMinorMutation,
  useFetchOfferedByListQuery,
  useFetchBOSMinorsListForMinorsQuery,
  useFetchProgramListQuery,
  useCreateMinorMutation,
  useFetchMinorsQuery,
  useFetchMinorQuery,
  useDeleteMinorMutation,
  useUpdateMinorMutation,
  useGetProgramListForCurriculumSchemeHonorsQuery,
  useFetchFirstProgramListQuery,
  useFetchCurriculumSchemesListForBatchesQuery,
  useFetchCurriculumSchemesListToCloneSchemesQuery,
} = curriculumSchemesApi;

export default curriculumSchemesApi;

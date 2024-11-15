import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, PUT } from "@/utils/constants/apiConstants";

import {
  BATCH_SCHEME_MAPPING_URL,
  CURRICULUM_SCHEME_LIST_BATCH_SCHEME,
  PROGRAM_LIST_BATCH_SCHEME,
} from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import {
  IApiBatchSchemeMappingResponse,
  IApiBatchSchemeMappingSingleResponse,
  IFetchBatchSchemeParams,
  IFetchCurriculumSchemesResponse,
  IFetchProgramsForBatchSchemeParams,
  IFetchProgramsResponseData,
  IGetCurriculumSchemesPayload,
  IUpdateBatchSchemeMappingPayload,
} from "@/features/Academics/ProgramManagement/BatchSchemeMapping/BatchSchemeMapping";

const { BATCH_SCHEME_MAPPING_TAG } = API_TAG_TYPES;

const batchSchemeMappingApi = createApi({
  reducerPath: "batchSchemeMappingApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [BATCH_SCHEME_MAPPING_TAG],

  endpoints: (builder) => ({
    fetchBatchSchemeMapping: builder.query<IApiBatchSchemeMappingResponse, IFetchBatchSchemeParams>({
      query: ({ edu_level, program_uid }) => ({
        url: `${BATCH_SCHEME_MAPPING_URL}/?edu_level=${edu_level}&program_uid=${program_uid}`,
        method: GET,
      }),
      providesTags: [BATCH_SCHEME_MAPPING_TAG],
    }),

    fetchProgramListBatchScheme: builder.query<IFetchProgramsResponseData, IFetchProgramsForBatchSchemeParams>({
      query: ({ edu_level }) => ({
        url: `${PROGRAM_LIST_BATCH_SCHEME}/?edu_level=${edu_level}`,
        method: GET,
      }),
      providesTags: [BATCH_SCHEME_MAPPING_TAG],
    }),

    fetchSingleBatchScheme: builder.query<IApiBatchSchemeMappingSingleResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${BATCH_SCHEME_MAPPING_URL}/${uid}`,
        method: GET,
      }),
    }),

    fetchCurriculumSchemesListForBatches: builder.query<IFetchCurriculumSchemesResponse, IGetCurriculumSchemesPayload>({
      query: ({ edu_level, program_uid }) => ({
        url: `${CURRICULUM_SCHEME_LIST_BATCH_SCHEME}/?edu_level=${edu_level}&program_uid=${program_uid}`,
        method: GET,
      }),
    }),

    updateBatchScheme: builder.mutation<IApiBatchSchemeMappingSingleResponse, IUpdateBatchSchemeMappingPayload>({
      query: ({ uid, scheme_batch }) => ({
        url: `${BATCH_SCHEME_MAPPING_URL}/${uid}`,
        method: PUT,
        data: { scheme_batch },
      }),
      invalidatesTags: [BATCH_SCHEME_MAPPING_TAG],
    }),
  }),
});

export const {
  useFetchBatchSchemeMappingQuery,
  useFetchProgramListBatchSchemeQuery,
  useFetchSingleBatchSchemeQuery,
  useFetchCurriculumSchemesListForBatchesQuery,
  useUpdateBatchSchemeMutation,
} = batchSchemeMappingApi;
export default batchSchemeMappingApi;

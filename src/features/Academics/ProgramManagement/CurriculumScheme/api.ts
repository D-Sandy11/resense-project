import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE, PUT } from "@/utils/constants/apiConstants";
import { CURRICULUM_SCHEMES, SCHEME_HONORS } from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import {
  ICreateCurriculumScheme,
  ICreateHonor,
  ICurriculumSchemeCreateResponse,
  ICurriculumSchemeFetchResponse,
  ICurriculumSchemeListResponse,
  IFetchHonorResponse,
  IFetchHonorsListResponse,
  IFetchHonorsParams,
  IParamsData,
} from "./CurriculumScheme";
import { CURRICULUM_SCHEME_LIST } from "./constants";

const { CURRICULUM_SCHEMES_API, HONORS_API, FETCH_CURRICULUM_SCHEMES } = API_TAG_TYPES;

const curriculumSchemesApi = createApi({
  reducerPath: "curriculumSchemesApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [CURRICULUM_SCHEMES_API, HONORS_API, FETCH_CURRICULUM_SCHEMES],
  endpoints: (builder) => ({
    fetchCurriculumSchemesList: builder.query<ICurriculumSchemeListResponse, IParamsData>({
      query: ({ edu_level }) => ({
        url: `${CURRICULUM_SCHEMES}/${CURRICULUM_SCHEME_LIST}?edu_level=${edu_level}`,
        method: GET,
      }),
      providesTags: [FETCH_CURRICULUM_SCHEMES],
    }),

    createCurriculumScheme: builder.mutation<ICurriculumSchemeCreateResponse, ICreateCurriculumScheme>({
      query: (data) => ({
        url: `${CURRICULUM_SCHEMES}`,
        method: POST,
        data: { curriculum_scheme: data },
        showSuccesNotification: true,
<<<<<<< HEAD
=======
        // showFailureNotification: false,
>>>>>>> ef9fc16b ([add]: basic CRUD of curriculum scheme)
      }),
      invalidatesTags: [CURRICULUM_SCHEMES_API, FETCH_CURRICULUM_SCHEMES],
    }),

    fetchCurriculumSchemes: builder.query<ICurriculumSchemeFetchResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${CURRICULUM_SCHEMES}/${uid}`,
        method: GET,
      }),
      providesTags: [CURRICULUM_SCHEMES_API],
    }),

    deleteCurriculumScheme: builder.mutation<ICurriculumSchemeFetchResponse, string>({
      query: (uid) => ({
        url: `${CURRICULUM_SCHEMES}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [FETCH_CURRICULUM_SCHEMES],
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
      invalidatesTags: [CURRICULUM_SCHEMES_API],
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
} = curriculumSchemesApi;

export default curriculumSchemesApi;

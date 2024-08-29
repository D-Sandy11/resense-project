/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE, PATCH } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

import {
  ACADEMIC_TERMS,
  ACADEMIC_TERMS_UPDATE,
  PROGRAM_STRUCTURE_URL,
  SYSTEM_CONSTANTS,
  VALIDATE_PROGRAM_NAME,
} from "@/utils/constants/urlConstant";
import {
  IAYProgramStructure,
  IAYProgramStructureResponse,
  ICreateProgramStructureRequest,
  ICreateProgramStructureResponse,
  IDeleteProgramStructureResponse,
  IFetchAcademicYearRequest,
  IFetchAcademicYearResponse,
  IFetchProgramStructurConstantRequest,
  IFetchProgramStructurRequest,
  IFetchProgramStructurResponse,
  IProgramStructureItem,
  IUpdateProgramStructureRequest,
  IUpdatesProgramStructureResponse,
  IValidateProgramNameRequest,
  IValidateProgramNameResponse,
} from "./programStructure";

const { PROGRAM_STRUCTURE_LIST, PROGRAM_STRUCTURE } = API_TAG_TYPES;

//TODO: types of all request responses
const programStructureApi = createApi({
  reducerPath: "programStructureApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [PROGRAM_STRUCTURE_LIST, PROGRAM_STRUCTURE],
  endpoints: (builder) => ({
    fetchProgramStructureList: builder.query<{ data: IProgramStructureItem[] }, object>({
      query: (data) => ({
        url: PROGRAM_STRUCTURE_URL,
        method: GET,
        data,
      }),
      providesTags: [PROGRAM_STRUCTURE_LIST],
    }),
    fetchProgramStructure: builder.query<IFetchProgramStructurResponse, IFetchProgramStructurRequest>({
      query: (data) => ({
        url: `${PROGRAM_STRUCTURE_URL}/${data.uid}`,
        method: GET,
        data,
      }),
      providesTags: [PROGRAM_STRUCTURE],
    }),
    fetchProgramStructureConstants: builder.query<any, IFetchProgramStructurConstantRequest>({
      query: (data) => ({
        url: SYSTEM_CONSTANTS,
        method: GET,
        data: data,
      }),
    }),
    validateProgramName: builder.mutation<IValidateProgramNameResponse, IValidateProgramNameRequest>({
      query: (data) => ({
        url: VALIDATE_PROGRAM_NAME,
        method: POST,
        data: data,
      }),
    }),
    createNewProgramStructure: builder.mutation<ICreateProgramStructureResponse, ICreateProgramStructureRequest>({
      query: (data) => ({
        url: PROGRAM_STRUCTURE_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [PROGRAM_STRUCTURE_LIST],
    }),
    updateProgramStructure: builder.mutation<IUpdatesProgramStructureResponse, IUpdateProgramStructureRequest>({
      query: (data) => ({
        url: `${PROGRAM_STRUCTURE_URL}/${data?.uid}`,
        method: PUT,
        data: data?.params,
        showSuccesNotification: true,
      }),
      invalidatesTags: [PROGRAM_STRUCTURE_LIST, PROGRAM_STRUCTURE],
    }),
    deleteProgramStructure: builder.mutation<IDeleteProgramStructureResponse, string | undefined>({
      query: (uid) => ({
        url: `${PROGRAM_STRUCTURE_URL}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [PROGRAM_STRUCTURE_LIST],
    }),
    // for Ay wise Placement
    createAcademicTerm: builder.mutation<IAYProgramStructureResponse, IAYProgramStructure>({
      query: (data) => ({
        url: ACADEMIC_TERMS,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [PROGRAM_STRUCTURE_LIST],
    }),
    fetchAYAcademicTerm: builder.query<IFetchAcademicYearResponse, IFetchAcademicYearRequest>({
      query: (data) => ({
        url: ACADEMIC_TERMS,
        method: GET,
        data,
      }),
      providesTags: [PROGRAM_STRUCTURE],
    }),
    updateAYAcademicTerm: builder.mutation<IAYProgramStructureResponse, IAYProgramStructure>({
      query: (data) => ({
        url: ACADEMIC_TERMS_UPDATE,
        method: PATCH,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [PROGRAM_STRUCTURE],
    }),
  }),
});

export const {
  useFetchProgramStructureListQuery,
  useFetchProgramStructureQuery,
  useCreateNewProgramStructureMutation,
  useUpdateProgramStructureMutation,
  useFetchProgramStructureConstantsQuery,
  useValidateProgramNameMutation,
  useDeleteProgramStructureMutation,
  useCreateAcademicTermMutation,
  useFetchAYAcademicTermQuery,
  useUpdateAYAcademicTermMutation,
} = programStructureApi;

export default programStructureApi;

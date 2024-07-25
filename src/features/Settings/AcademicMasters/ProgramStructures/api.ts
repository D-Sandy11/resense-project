/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";

import { PROGRAM_STRUCTURE_URL, SYSTEM_CONSTANTS, VALIDATE_PROGRAM_NAME } from "@/utils/constants/urlConstant";
import {
  ICreateProgramStructureRequest,
  ICreateProgramStructureResponse,
  IDeleteProgramStructureResponse,
  IFetchProgramStructurConstantRequest,
  IFetchProgramStructurRequest,
  IFetchProgramStructurResponse,
  IProgramStructureItem,
  IUpdateProgramStructureRequest,
  IUpdatesProgramStructureResponse,
  IValidateProgramNameRequest,
  IValidateProgramNameResponse,
} from "./programStructure";

//TODO: types of all request responses
const programStructureApi = createApi({
  reducerPath: "programStructureApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["programStructureList", "programStructure"],
  endpoints: (builder) => ({
    fetchProgramStructureList: builder.query<{ data: IProgramStructureItem[] }, object>({
      query: (data) => ({
        url: PROGRAM_STRUCTURE_URL,
        method: GET,
        data,
      }),
      providesTags: ["programStructureList"],
    }),
    fetchProgramStructure: builder.query<IFetchProgramStructurResponse, IFetchProgramStructurRequest>({
      query: (data) => ({
        url: `${PROGRAM_STRUCTURE_URL}/${data.uid}`,
        method: GET,
        data,
      }),
      providesTags: ["programStructure"],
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
      invalidatesTags: ["programStructureList"],
    }),
    updateProgramStructure: builder.mutation<IUpdatesProgramStructureResponse, IUpdateProgramStructureRequest>({
      query: (data) => ({
        url: `${PROGRAM_STRUCTURE_URL}/${data?.uid}`,
        method: PUT,
        data: data?.params,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["programStructureList", "programStructure"],
    }),
    deleteProgramStructure: builder.mutation<IDeleteProgramStructureResponse, string | undefined>({
      query: (uid) => ({
        url: `${PROGRAM_STRUCTURE_URL}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["programStructureList"],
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
} = programStructureApi;

export default programStructureApi;

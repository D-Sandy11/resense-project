/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { DELETE, GET, POST, PUT } from "@/utils/constants/apiConstants";
import { PROGRAM_STRUCTURE_URL, PROGRAMS, VALIDATE_NAME_OF_PROGRAM } from "@/utils/constants/urlConstant";
import {
  IFetchProgramStructurRequest,
  IFetchProgramStructurResponse,
} from "../AcademicMasters/ProgramStructures/programStructure";

const programApi = createApi({
  reducerPath: "programApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["programList"],
  endpoints: (builder) => ({
    fetchProgramList: builder.query<any, any>({
      query: (data) => ({
        url: PROGRAMS,
        method: GET,
        data,
      }),
      providesTags: ["programList"],
    }),
    fetchProgram: builder.query<any, any>({
      query: ({ programId, data }) => ({
        url: `${PROGRAMS}/${programId}`,
        method: GET,
        data,
      }),
    }),
    validateProgramName: builder.mutation<any, any>({
      query: (data) => ({
        url: VALIDATE_NAME_OF_PROGRAM,
        method: POST,
        data: data,
      }),
    }),
    createProgram: builder.mutation<void, any>({
      query: (data) => ({
        url: PROGRAMS,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["programList"],
    }),
    updateProgram: builder.mutation<void, { programId: string; data: any }>({
      query: ({ programId, data }) => ({
        url: `${PROGRAMS}/${programId}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["programList"],
    }),
    deleteProgram: builder.mutation<void, string>({
      query: (programId) => ({
        url: `${PROGRAMS}/${programId}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["programList"],
    }),
    fetchProgramStructureOptions: builder.query<any, any>({
      query: (data) => ({
        url: `${PROGRAM_STRUCTURE_URL}?type=f`,
        method: GET,
        data,
      }),
    }),
    fetchProgramStructure: builder.query<IFetchProgramStructurResponse, IFetchProgramStructurRequest>({
      query: (data) => ({
        url: `${PROGRAM_STRUCTURE_URL}/${data.uid}`,
        method: GET,
        data,
      }),
    }),
  }),
});

export const {
  useFetchProgramListQuery,
  useCreateProgramMutation,
  useUpdateProgramMutation,
  useDeleteProgramMutation,
  useFetchProgramQuery,
  useFetchProgramStructureQuery,
  useFetchProgramStructureOptionsQuery,
  useValidateProgramNameMutation,
} = programApi;

export default programApi;

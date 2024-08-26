/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { DELETE, GET, POST, PUT } from "@/utils/constants/apiConstants";
import {
  DEPARTMENTS_ENDPOINTS,
  FETCH_COMMENCEMENT_YRS,
  FETCH_DEPARTMENT_OPTIONS,
  PROGRAM_STRUCTURE_URL,
  PROGRAMS,
  VALIDATE_NAME_OF_PROGRAM,
} from "@/utils/constants/urlConstant";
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
      query: (data) => ({
        url: `${PROGRAMS}/${data.uid}`,
        method: GET,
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
        url: `${PROGRAMS}/step/${data.currentStep + 1}`,
        method: POST,
        data: { draft: true, ...data.data },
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
    deleteProgram: builder.mutation<any, string>({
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
    fetchParentProgramOptions: builder.query<any, any>({
      query: (data) => ({
        url: `${PROGRAMS}?type=parent`,
        method: GET,
        data,
      }),
    }),
    fetchDepartmentsOptions: builder.query<any, any>({
      query: (data) => ({
        url: FETCH_DEPARTMENT_OPTIONS,
        method: GET,
        data: data,
      }),
    }),
    fetchEduLevelFacultyCommYearOptions: builder.query<any, any>({
      query: () => ({
        url: DEPARTMENTS_ENDPOINTS.FETCH_EDU_FACULTY_COMMENCEMENT_YEAR_URL,
        method: GET,
      }),
    }),
    fetchCommYearOptions: builder.query<any, any>({
      query: (data) => ({
        url: FETCH_COMMENCEMENT_YRS,
        data: data,
        method: GET,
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
  useFetchParentProgramOptionsQuery,
  useFetchEduLevelFacultyCommYearOptionsQuery,
  useFetchDepartmentsOptionsQuery,
  useFetchCommYearOptionsQuery,
  useValidateProgramNameMutation,
} = programApi;

export default programApi;

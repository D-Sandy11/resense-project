/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { DELETE, GET, PATCH, POST, PUT } from "@/utils/constants/apiConstants";
import {
  DEPARTMENTS_ENDPOINTS,
  EDUCATIONAL_UNIT_URL,
  FETCH_ALL_DEPARTMENTS,
  FETCH_AFFILIATION_TYPE_OPTIONS,
  FETCH_COMMENCEMENT_YRS,
  FETCH_DEPARTMENT_OPTIONS,
  FETCH_FACULTY_SUBFACULTY_OPTIONS,
  PROGRAM_STRUCTURE_URL,
  PROGRAMS,
  VALIDATE_NAME_OF_PROGRAM,
  BOS_PROGRAM_API_ENDPOINTS,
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
    BosProgramList: builder.query<any, any>({
      query: (data) => ({
        url: BOS_PROGRAM_API_ENDPOINTS.PROGRAM_DROPDOWN,
        method: GET,
        data,
      }),
    }),
    BosList: builder.query<any, any>({
      query: (data) => ({
        url: BOS_PROGRAM_API_ENDPOINTS.BOS_DROPDOWN,
        method: GET,
        data,
      }),
    }),
    validateProgramName: builder.mutation<any, any>({
      query: (data) => ({
        url: VALIDATE_NAME_OF_PROGRAM,
        method: POST,
        data,
      }),
    }),
    createProgram: builder.mutation<void, any>({
      query: (data) => ({
        url: `${PROGRAMS}/step/${data?.currentStep + 1}`,
        method: POST,
        data: data?.data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["programList"],
    }),
    updateProgram: builder.mutation<void, any>({
      query: (data) => ({
        url: `${PROGRAMS}/step/${data?.currentStep + 1}/${data?.programId}`,
        method: PUT,
        data: data?.data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["programList"],
    }),
    closeProgram: builder.mutation<any, any>({
      query: ({ data, programId }) => ({
        url: `${PROGRAMS}/close_program/${programId}`,
        method: PATCH,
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
        url: `${PROGRAM_STRUCTURE_URL}`,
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
        data,
      }),
    }),
    fetchAllDepartments: builder.query<any, any>({
      query: (data) => ({
        url: FETCH_ALL_DEPARTMENTS,
        method: GET,
        data,
      }),
    }),
    fetchFacultySubFacultyOptions: builder.query<any, any>({
      query: (data) => ({
        url: FETCH_FACULTY_SUBFACULTY_OPTIONS,
        method: GET,
        data,
      }),
    }),
    fetchEduLevelFacultyCommYearOptions: builder.query<any, any>({
      query: () => ({
        url: DEPARTMENTS_ENDPOINTS.FETCH_EDU_FACULTY_COMMENCEMENT_YEAR_URL,
        method: GET,
      }),
    }),
    fetchEducationalUnitOptions: builder.query<any, any>({
      query: (data) => ({
        url: EDUCATIONAL_UNIT_URL,
        data,
        method: GET,
      }),
    }),
    fetchCommYearOptions: builder.query<any, any>({
      query: (data) => ({
        url: FETCH_COMMENCEMENT_YRS,
        data,
        method: GET,
      }),
    }),
    fetchYearOfImplementationOptions: builder.query<any, any>({
      query: (data) => ({
        url: FETCH_COMMENCEMENT_YRS,
        data,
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
    fetchAdditionalProgramDetails: builder.query<any, any>({
      query: (data) => ({
        url: `program_requirements?type=f`,
        method: GET,
        data,
      }),
    }),
    fetchAffiliationTypeOptions: builder.query<any, any>({
      query: () => ({
        url: FETCH_AFFILIATION_TYPE_OPTIONS,
        method: GET,
      }),
    }),
    BosProgramList: builder.query<any, any>({
      query: (data) => ({
        url: BOS_PROGRAM_API_ENDPOINTS.PROGRAM_DROPDOWN,
        method: GET,
        data,
      }),
    }),
    BosList: builder.query<any, any>({
      query: (data) => ({
        url: BOS_PROGRAM_API_ENDPOINTS.BOS_DROPDOWN,
        method: GET, // const { data: BosDropdownData } = useBosProgramDataQuery({});

        data,
      }),
    }),
    BosProgramData: builder.query<any, any>({
      query: (data) => ({
        url: `${BOS_PROGRAM_API_ENDPOINTS.GET_BOS_DATA}/${data?.uid}`,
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
  useCloseProgramMutation,
  useFetchProgramQuery,
  useFetchProgramStructureQuery,
  useFetchProgramStructureOptionsQuery,
  useFetchParentProgramOptionsQuery,
  useFetchEduLevelFacultyCommYearOptionsQuery,
  useFetchDepartmentsOptionsQuery,
  useBosListQuery,
  useBosProgramListQuery,
  useFetchAllDepartmentsQuery,
  useFetchFacultySubFacultyOptionsQuery,
  useFetchCommYearOptionsQuery,
  useFetchEducationalUnitOptionsQuery,
  useFetchYearOfImplementationOptionsQuery,
  useValidateProgramNameMutation,
  useFetchAdditionalProgramDetailsQuery,
  useFetchAffiliationTypeOptionsQuery,
  useBosProgramListQuery,
  useBosListQuery,
  useBosProgramDataQuery,
  useLazyBosProgramDataQuery,
} = programApi;

export default programApi;

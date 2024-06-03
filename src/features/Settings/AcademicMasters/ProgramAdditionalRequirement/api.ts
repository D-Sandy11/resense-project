import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { DELETE, GET, POST, PUT } from "@/utils/constants/apiConstants";
import { PROGRAM_ADDITIONAL_REQUIREMENT_URL } from "@/utils/constants/urlConstant";

import {
  IProgramRequestData,
  IProgramRequirementResponse,
} from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/requirement";

const programAdditionalRequirementApi = createApi({
  reducerPath: "ProgramAdditionalRequirementApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["ProgramAdditionalRequirementList"],
  endpoints: (builder) => ({
    fetchProgramAdditionalRequirementList: builder.query<IProgramRequirementResponse, void>({
      query: (data) => ({
        url: PROGRAM_ADDITIONAL_REQUIREMENT_URL,
        method: GET,
        data,
      }),
      providesTags: ["ProgramAdditionalRequirementList"],
    }),
    createNewProgramAdditionalRequirement: builder.mutation<void, IProgramRequestData>({
      query: (data) => ({
        url: PROGRAM_ADDITIONAL_REQUIREMENT_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["ProgramAdditionalRequirementList"],
    }),
    updateProgramAdditionalRequirement: builder.mutation<void, { programId: string; data: IProgramRequestData }>({
      query: ({ programId, data }) => ({
        url: `${PROGRAM_ADDITIONAL_REQUIREMENT_URL}/${programId}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["ProgramAdditionalRequirementList"],
    }),
    deleteProgramAdditionalRequirement: builder.mutation<void, string>({
      query: (facultyId) => ({
        url: `${PROGRAM_ADDITIONAL_REQUIREMENT_URL}/${facultyId}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["ProgramAdditionalRequirementList"],
    }),
  }),
});

export const {
  useFetchProgramAdditionalRequirementListQuery,
  useCreateNewProgramAdditionalRequirementMutation,
  useUpdateProgramAdditionalRequirementMutation,
  useDeleteProgramAdditionalRequirementMutation,
} = programAdditionalRequirementApi;

export default programAdditionalRequirementApi;

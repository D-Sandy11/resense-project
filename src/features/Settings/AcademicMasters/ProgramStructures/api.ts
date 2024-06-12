/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT } from "@/utils/constants/apiConstants";

import { PROGRAM_STRUCTURE_URL } from "@/utils/constants/urlConstant";

const programStructureApi = createApi({
  reducerPath: "programStructureApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["programStructureList"],
  endpoints: (builder) => ({
    fetchProgramStructureList: builder.query<any, any>({
      query: (data) => ({
        url: PROGRAM_STRUCTURE_URL,
        method: GET,
        data,
      }),
      providesTags: ["programStructureList"],
    }),
    fetchProgramStructure: builder.query<any, any>({
      query: (data) => ({
        url: `${PROGRAM_STRUCTURE_URL}/${data.uid}`,
        method: GET,
        showFailureNotification: true,
      }),
    }),
    createNewProgramStructure: builder.mutation<void, any>({
      query: (data) => ({
        url: PROGRAM_STRUCTURE_URL,
        method: POST,
        data,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
      invalidatesTags: ["programStructureList"],
    }),
    updateProgramStructure: builder.mutation<void, any>({
      query: (data) => ({
        url: `${PROGRAM_STRUCTURE_URL}/${data?.uid}`,
        method: PUT,
        data: data?.params,
        showSuccesNotification: true,
        showFailureNotification: true,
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
} = programStructureApi;

export default programStructureApi;

import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { PUT, POST, GET, DELETE } from "@/utils/constants/apiConstants";
import { TOOLS } from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

import {
  IApiToolResponse,
  IDeleteToolResponse,
  IFetchToolsListResponse,
  IGetTool,
  IParamsData,
  IToolsCreateValues,
} from "@/features/Academics/EvaluationTools/Tools/Tools";

import { EDU_LEVEL_LIST, FETCH_TOOLS_LIST } from "@/features/Academics/EvaluationTools/Tools/utils";

const { TOOLS_API } = API_TAG_TYPES;

const toolsApi = createApi({
  reducerPath: "toolsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [TOOLS_API],
  endpoints: (builder) => ({
    fetchToolList: builder.query<IApiToolResponse, IParamsData>({
      query: ({ edu_level, is_active }) => ({
        url: `${TOOLS}?edu_level=${edu_level}&is_active=${is_active}`,
        method: GET,
      }),
      providesTags: [TOOLS_API],
    }),
    addTool: builder.mutation<IDeleteToolResponse, IToolsCreateValues>({
      query: (toolData) => ({
        url: TOOLS,
        method: POST,
        data: {
          tool: toolData.tool,
        },
        showSuccesNotification: true,
      }),
      invalidatesTags: [TOOLS_API],
    }),
    updateTool: builder.mutation<IDeleteToolResponse, { uid: string; tool: IToolsCreateValues }>({
      query: ({ uid, tool }) => ({
        url: `${TOOLS}/${uid}`,
        method: PUT,
        data: {
          tool: tool, // Pass the tool data in the data object
        },
        showSuccesNotification: true,
      }),
      invalidatesTags: [TOOLS_API],
    }),
    deleteTool: builder.mutation<IDeleteToolResponse, string>({
      query: (uid) => ({
        url: `${TOOLS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [TOOLS_API],
    }),
    fetchToolDetails: builder.query<IGetTool, { uid: string }>({
      query: ({ uid }) => ({
        url: `${TOOLS}/${uid}`,
        method: GET,
      }),
      providesTags: [TOOLS_API],
    }),
    fetchDropdownData: builder.query<IFetchToolsListResponse, IParamsData>({
      query: ({ edu_level, is_active }) => ({
        url: `${TOOLS}/${FETCH_TOOLS_LIST}?edu_level=${edu_level}&is_active=${is_active}`,
        method: GET,
      }),
      providesTags: [TOOLS_API],
    }),
    fetchEduLevels: builder.query<IFetchToolsListResponse, void>({
      query: () => ({
        url: `${TOOLS}/${EDU_LEVEL_LIST}`,
        method: GET,
      }),
      providesTags: [TOOLS_API],
    }),
    toggleTool: builder.mutation<IGetTool, { uid: string; is_active: boolean }>({
      query: ({ uid, is_active }) => ({
        url: `${TOOLS}/${uid}`,
        method: PUT,
        data: {
          tool: { is_active: is_active },
        },
        showSuccesNotification: true,
      }),
    }),
  }),
});

export const {
  useFetchToolListQuery,
  useAddToolMutation,
  useUpdateToolMutation,
  useDeleteToolMutation,
  useFetchToolDetailsQuery,
  useFetchDropdownDataQuery,
  useFetchEduLevelsQuery,
  useLazyFetchEduLevelsQuery,
  useToggleToolMutation,
} = toolsApi;

export default toolsApi;

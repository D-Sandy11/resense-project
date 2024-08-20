import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { PUT, POST, GET, DELETE } from "@/utils/constants/apiConstants";
import { TOOLS } from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { IApiToolResponse, IParamsData, IToolAttributes } from "@/features/Academics/EvaluationTools/Tools/Tools";

const { TOOLS_API } = API_TAG_TYPES;

const toolsApi = createApi({
  reducerPath: "toolsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [TOOLS_API],
  endpoints: (builder) => ({
    fetchToolList: builder.query<IApiToolResponse, IParamsData>({
      query: ({ is_active }) => ({
        url: `${TOOLS}?edu_level=ug&is_active=${is_active}`,
        method: GET,
      }),
      providesTags: [TOOLS_API],
    }),
    addTool: builder.mutation<IApiToolResponse, IToolAttributes>({
      query: (tool) => ({
        url: TOOLS,
        method: POST,
        data: tool,
      }),
      invalidatesTags: [TOOLS_API],
    }),
    updateTool: builder.mutation<IApiToolResponse, { uid: string; tool: Partial<IToolAttributes> }>({
      query: ({ uid, tool }) => ({
        url: `${TOOLS}/${uid}`,
        method: PUT,
        data: tool,
      }),
      invalidatesTags: [TOOLS_API],
    }),
    deleteTool: builder.mutation<IApiToolResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${TOOLS}/${uid}`,
        method: DELETE,
      }),
      invalidatesTags: [TOOLS_API],
    }),
    fetchToolDetails: builder.query<IApiToolResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${TOOLS}/${uid}`,
        method: GET,
      }),
      providesTags: [TOOLS_API],
    }),
  }),
});

export const {
  useFetchToolListQuery,
  useAddToolMutation,
  useUpdateToolMutation,
  useDeleteToolMutation,
  useFetchToolDetailsQuery,
} = toolsApi;

export default toolsApi;

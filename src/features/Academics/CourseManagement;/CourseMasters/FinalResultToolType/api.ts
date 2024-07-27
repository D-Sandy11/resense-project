import { createApi } from "@reduxjs/toolkit/query/react";
import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { RESULT_TOOL_TYPE_URL } from "@/utils/constants/urlConstant";

import axiosBaseQuery from "@/axiosconfig/baseQuery";
import {
  ApiResultToolTypeResponse,
  IResultToolType,
  IResultToolTypeResponse,
  IShowResultToolTypeResponse,
  IFetchCourseMasterRequest,
} from "../course_master";

const resultToolTypeApi = createApi({
  reducerPath: "resultToolTypeApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["resultToolType"],
  endpoints: (builder) => ({
    addResultToolType: builder.mutation<ApiResultToolTypeResponse, IResultToolType>({
      query: (data) => ({
        url: RESULT_TOOL_TYPE_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["resultToolType"],
    }),
    updateResultToolType: builder.mutation<
      ApiResultToolTypeResponse,
      { id: string | undefined; data: IResultToolType }
    >({
      query: ({ id, data }) => ({
        url: `${RESULT_TOOL_TYPE_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["resultToolType"],
    }),
    listResultToolType: builder.query<IResultToolTypeResponse, void>({
      query: () => ({
        url: `${RESULT_TOOL_TYPE_URL}`,
        method: GET,
      }),
      providesTags: ["resultToolType"],
    }),
    showResultToolType: builder.query<IShowResultToolTypeResponse, IFetchCourseMasterRequest>({
      query: ({ uid }) => ({
        url: `${RESULT_TOOL_TYPE_URL}/${uid}`,
        method: GET,
      }),
    }),
    deleteResultToolType: builder.mutation<ApiResultToolTypeResponse, string | undefined>({
      query: (id) => ({
        url: `${RESULT_TOOL_TYPE_URL}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["resultToolType"],
    }),
  }),
  refetchOnFocus: true,
});

export const {
  useAddResultToolTypeMutation,
  useUpdateResultToolTypeMutation,
  useListResultToolTypeQuery,
  useShowResultToolTypeQuery,
  useDeleteResultToolTypeMutation,
} = resultToolTypeApi;

export default resultToolTypeApi;

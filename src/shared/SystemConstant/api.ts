import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET } from "@/utils/constants/apiConstants";
import { SYSTEM_CONSTANT_URL } from "@/utils/constants/urlConstant";
import { ISystemConstantApiResponse } from "@/shared/SystemConstant/systemConstant";

const systemConstantsApi = createApi({
  reducerPath: "systemConstantsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["systemConstantList"],
  endpoints: (builder) => ({
    fetchSystemConstantList: builder.query<ISystemConstantApiResponse, void>({
      query: (data) => ({
        url: SYSTEM_CONSTANT_URL,
        method: GET,
        data,
      }),
      providesTags: ["systemConstantList"],
    }),
  }),
});

export const { useFetchSystemConstantListQuery } = systemConstantsApi;

export default systemConstantsApi;

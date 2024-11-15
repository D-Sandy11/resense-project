import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET } from "@/utils/constants/apiConstants";
import { SYSTEM_CONSTANT_URL } from "@/utils/constants/urlConstant";
import { ISystemConstantApiResponse } from "@/shared/SystemConstant/systemConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { SYSTEM_CONSTANT_LIST } = API_TAG_TYPES;

const systemConstantsApi = createApi({
  reducerPath: "systemConstantsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [SYSTEM_CONSTANT_LIST],
  endpoints: (builder) => ({
    fetchSystemConstantList: builder.query<ISystemConstantApiResponse, Record<string, never>>({
      query: (data) => ({
        url: SYSTEM_CONSTANT_URL,
        method: GET,
        data,
      }),
      providesTags: [SYSTEM_CONSTANT_LIST],
    }),
  }),
});

export const { useFetchSystemConstantListQuery } = systemConstantsApi;

export default systemConstantsApi;

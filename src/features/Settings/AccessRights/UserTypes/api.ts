import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, PUT } from "@/utils/constants/apiConstants";
import { ACCESS_RIGHTS_API_ENDPOINTS } from "@/utils/constants/urlConstant";

const { ACCESS_RIGHTS, USER_TYPES } = ACCESS_RIGHTS_API_ENDPOINTS;

const accessRightsUserTypesApi = createApi({
  reducerPath: "accessRightsUserTypesApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["getUserTypesAccessRights"],
  endpoints: (builder) => ({
    getUserTypesAccessRights: builder.query<IGetUserTypesAccessRightsResponse, IGetUserTypesAccessRightsRequest>({
      query: (data) => ({
        url: ACCESS_RIGHTS,
        method: GET,
        data,
      }),
      providesTags: ["getUserTypesAccessRights"],
      //   only refetch in the case of student and parents
    }),
    updateUserTypesAccessRights: builder.mutation<IUpdateUserTypesAccessRightsResponse, IUpdateUserTypesAccessRightsRequest>({
      query: (data) => ({
        url: `${ACCESS_RIGHTS}/${data.uid}`,
        method: PUT,
        data: data.accessRightsData,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["getUserTypesAccessRights"],
    }),
  }),
});

export const { useGetUserTypesAccessRightsQuery, useUpdateUserTypesAccessRightsMutation } = accessRightsUserTypesApi;

export default accessRightsUserTypesApi;

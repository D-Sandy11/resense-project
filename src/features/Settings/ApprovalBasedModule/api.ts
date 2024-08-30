import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, PUT } from "@/utils/constants/apiConstants";

import {
  IApprovalBasedModuleResponse,
  IEmployeeDetailsResponse,
  IPositionListResponse,
} from "@/features/Settings/ApprovalBasedModule/ApprovalBasedModule";

import { APPROVAL_LIST, EMPLOYEE_LIST_DROPDOWN, POSITION_LIST_DROPDOWN } from "@/utils/constants/urlConstant";

const approvalApi = createApi({
  reducerPath: "approvalApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["approvalList"],
  endpoints: (builder) => ({
    fetchApprovalList: builder.query<IApprovalBasedModuleResponse, void>({
      query: (data) => ({
        url: APPROVAL_LIST,
        method: GET,
        data,
      }),
      providesTags: ["approvalList"],
    }),
    fetchApprovalData: builder.query({
      query: (data) => ({
        url: `${APPROVAL_LIST}/${data?.uid}`,
        method: GET,
      }),
    }),
    fetchEmployeesList: builder.query<IEmployeeDetailsResponse, void>({
      query: (data) => ({
        url: EMPLOYEE_LIST_DROPDOWN,
        method: GET,
        data,
      }),
      providesTags: ["approvalList"],
    }),
    fetchPostionList: builder.query<IPositionListResponse, void>({
      query: (data) => ({
        url: POSITION_LIST_DROPDOWN,
        method: GET,
        data,
      }),
      providesTags: ["approvalList"],
    }),
    updateApprovalBasedModule: builder.mutation({
      query: (data) => ({
        url: `${APPROVAL_LIST}/${data?.uid}`,
        method: PUT,
        data: data.payload,
      }),
      invalidatesTags: ["approvalList"],
    }),
  }),
});

export const {
  useFetchApprovalListQuery,
  useFetchApprovalDataQuery,
  useFetchEmployeesListQuery,
  useFetchPostionListQuery,
  useUpdateApprovalBasedModuleMutation,
  useLazyFetchApprovalDataQuery,
} = approvalApi;

export default approvalApi;

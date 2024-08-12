import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { PUT, POST, GET } from "@/utils/constants/apiConstants";
import { EMPLOYEES_URL, SEND_INVITATION_URL } from "@/utils/constants/urlConstant";

import {
  IEmployeeApiResponse,
  IEmployeeApiResponseData,
  IParamsData,
  ISendInvitationsRequest,
  ISendInvitationsResponse,
  IUpdateEmployeeLoginEmailRequest,
} from "./EmployeeLogins";

import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { EMPLOYEE_LOGINS_API } = API_TAG_TYPES;

const employeeLoginsApi = createApi({
  reducerPath: "employeeLoginsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [EMPLOYEE_LOGINS_API],
  refetchOnFocus: true,
  endpoints: (builder) => ({
    updateEmployeeLogin: builder.mutation<IEmployeeApiResponseData, IUpdateEmployeeLoginEmailRequest>({
      query: ({ uid, personal_email }) => ({
        url: `${EMPLOYEES_URL}/${uid}`,
        method: PUT,
        data: { personal_email: personal_email },
        showSuccesNotification: true,
      }),
      invalidatesTags: [EMPLOYEE_LOGINS_API],
    }),
    sendInvitations: builder.mutation<ISendInvitationsResponse, ISendInvitationsRequest>({
      query: (body) => ({
        url: `${SEND_INVITATION_URL}`,
        method: POST,
        data: body,
        showSuccesNotification: true,
      }),
      invalidatesTags: [EMPLOYEE_LOGINS_API],
    }),
    fetchEmployeeList: builder.query<IEmployeeApiResponse, IParamsData>({
      query: ({ searchValue, currentPage, pageSize, filterString, sortString }) => ({
        url: `${EMPLOYEES_URL}?page=${currentPage}&per_page=${pageSize}&${filterString}&${sortString}&search=${searchValue}`,
        method: GET,
      }),
      providesTags: [EMPLOYEE_LOGINS_API],
    }),
  }),
});

export const { useUpdateEmployeeLoginMutation, useSendInvitationsMutation, useFetchEmployeeListQuery } =
  employeeLoginsApi;

export default employeeLoginsApi;

import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { PUT, POST, GET } from "@/utils/constants/apiConstants";
import { EMPLOYEES_URL } from "@/utils/constants/urlConstant";
import { ISendInvitationsRequest, IUpdateEmployeeLoginEmailRequest } from "./EmployeeLogins";
import { IEmployeeApiResponse } from "../EmployeesRecords/employeeRecord";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { EMPLOYEE_LOGINS_API } = API_TAG_TYPES;

const employeeLoginsApi = createApi({
  reducerPath: "employeeLoginsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [EMPLOYEE_LOGINS_API],
  endpoints: (builder) => ({
    updateEmployeeLogin: builder.mutation<void, IUpdateEmployeeLoginEmailRequest>({
      query: ({ uid, personal_email }) => ({
        url: `${EMPLOYEES_URL}/${uid}`,
        method: PUT,
        data: { personal_email: personal_email },
      }),
      invalidatesTags: [EMPLOYEE_LOGINS_API],
    }),

    sendInvitations: builder.mutation<void, ISendInvitationsRequest>({
      query: (body) => ({
        url: `${EMPLOYEES_URL}/send_invitations`,
        method: POST,
        data: body,
      }),
      invalidatesTags: [EMPLOYEE_LOGINS_API],
    }),

    fetchEmployee: builder.query<IEmployeeApiResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${EMPLOYEES_URL}/{uid}`,
        method: GET,
        data: uid,
      }),
      providesTags: [EMPLOYEE_LOGINS_API],
    }),
  }),
});

export const { useUpdateEmployeeLoginMutation, useSendInvitationsMutation, useFetchEmployeeQuery } = employeeLoginsApi;

export default employeeLoginsApi;

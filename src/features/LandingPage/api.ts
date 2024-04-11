/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { POST } from "@/utils/constants/apiConstants";
import { AUTH_SIGNIN, VALIDATE_INVITATION } from "@/utils/constants/urlConstant";

interface IUser {
  email: string;
  otp: string;
}

const loginApi = createApi({
  reducerPath: "loginApi",
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    loginUser: builder.mutation<void, Partial<IUser>>({
      query: (data) => ({
        url: AUTH_SIGNIN,
        method: POST,
        data,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
    }),
    validateInvitation: builder.mutation<void, Partial<any>>({
      query: (data) => ({
        url: VALIDATE_INVITATION,
        method: POST,
        data,
        showFailureNotification: true,
        showSuccesNotification: true,
      }),
    }),
  }),
});

export const { useLoginUserMutation, useValidateInvitationMutation } = loginApi;

export default loginApi;

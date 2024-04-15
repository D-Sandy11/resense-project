import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { IAuthenticateUser, IAuthenticateUserWithInvitation, IGenerateToken, IValidateInvitation } from "./LandingPage";

import { POST } from "@/utils/constants/apiConstants";
import {
  AUTHENTICATE_USER,
  AUTHENTICATE_USER_WITH_INVITATION,
  GENERATE_TOKEN,
  VALIDATE_INVITATION,
} from "@/utils/constants/urlConstant";
// import session from "@/utils/helpers/session";

// const pToken = session.getItem("PToken");

const loginApi = createApi({
  reducerPath: "loginApi",
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    authenticateUser: builder.mutation<void, Partial<IAuthenticateUser>>({
      query: (data) => ({
        url: AUTHENTICATE_USER,
        method: POST,
        data,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
    }),
    authenticateUserWithInvitation: builder.mutation<void, Partial<IAuthenticateUserWithInvitation>>({
      query: (data) => ({
        url: AUTHENTICATE_USER_WITH_INVITATION,
        method: POST,
        data,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
    }),
    generateToken: builder.mutation<void, Partial<IGenerateToken>>({
      query: (data) => ({
        url: GENERATE_TOKEN,
        method: POST,
        data,
        headers: {
          Authorization:
            "eyJhbGciOiJIUzI1NiJ9.eyJwYXJlbnRfdWlkIjoiMzYzMWVmMWItNGFjZS00YjczLThhZGEtZGUzYmRhNWRiNTcwIiwiZXhwIjoxNzEzMDkwMTA5fQ.ndiderzxZqs7jsL0HyR7VYOExecJYs1Yty247e8ZKmw",
        },
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
    }),
    validateInvitation: builder.mutation<void, Partial<IValidateInvitation>>({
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

export const {
  useAuthenticateUserMutation,
  useAuthenticateUserWithInvitationMutation,
  useGenerateTokenMutation,
  useValidateInvitationMutation,
} = loginApi;

export default loginApi;

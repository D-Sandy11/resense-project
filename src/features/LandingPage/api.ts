import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { IAuthenticateUser, IAuthenticateUserWithInvitation, IGenerateToken, IValidateInvitation } from "./LandingPage";

import { GET, POST } from "@/utils/constants/apiConstants";
import {
  AUTHENTICATE_USER,
  AUTHENTICATE_USER_WITH_INVITATION,
  GENERATE_TOKEN,
  VALIDATE_INVITATION,
  ACCESS_LIST,
} from "@/utils/constants/urlConstant";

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
      }),
    }),
    authenticateUserWithInvitation: builder.mutation<void, Partial<IAuthenticateUserWithInvitation>>({
      query: (data) => ({
        url: AUTHENTICATE_USER_WITH_INVITATION,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
    }),
    getAccessList: builder.query<void, Partial<unknown>>({
      query: () => ({
        url: ACCESS_LIST,
        method: GET,
      }),
    }),
    generateToken: builder.mutation<void, Partial<IGenerateToken>>({
      query: (data) => ({
        url: GENERATE_TOKEN,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
    }),
    validateInvitation: builder.query<void, Partial<IValidateInvitation>>({
      query: (data) => ({
        url: VALIDATE_INVITATION,
        method: GET,
        data,
      }),
    }),
  }),
});

export const {
  useAuthenticateUserMutation,
  useAuthenticateUserWithInvitationMutation,
  useGenerateTokenMutation,
  useValidateInvitationQuery,
  useGetAccessListQuery,
} = loginApi;

export default loginApi;

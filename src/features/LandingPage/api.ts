import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import {
  IAuthenticateUserRequest,
  IAuthenticateUserWithInvitationRequest,
  IGenerateTokenRequest,
  IGetAccessListResponse,
  IValidateInvitationRequest,
  IValidateInvitationResponse,
} from "@/features/LandingPage/LandingPage";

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
    authenticateUser: builder.mutation<void, IAuthenticateUserRequest>({
      query: (data) => ({
        url: AUTHENTICATE_USER,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
    }),
    authenticateUserWithInvitation: builder.mutation<void, IAuthenticateUserWithInvitationRequest>({
      query: (data) => ({
        url: AUTHENTICATE_USER_WITH_INVITATION,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
    }),
    getAccessList: builder.query<IGetAccessListResponse, object>({
      query: () => ({
        url: ACCESS_LIST,
        method: GET,
      }),
    }),
    generateToken: builder.mutation<void, IGenerateTokenRequest>({
      query: (data) => ({
        url: GENERATE_TOKEN,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
    }),
    validateInvitation: builder.query<IValidateInvitationResponse, IValidateInvitationRequest>({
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

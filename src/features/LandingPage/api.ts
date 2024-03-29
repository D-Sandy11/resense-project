import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { POST } from "@/utils/constants/apiConstants";
import { AUTH_SIGNIN } from "@/utils/constants/urlConstant";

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
  }),
});

export const { useLoginUserMutation } = loginApi;

export default loginApi;

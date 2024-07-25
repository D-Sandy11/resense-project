/* eslint-disable @typescript-eslint/no-explicit-any */

import { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";

import store from "@/redux/store";

import { setNotification } from "@/shared/Notification/slice";
import axiosInstance from "@/axiosconfig/axiosInstance";
import session from "@/utils/helpers/session";

import { ERROR, LOGGED_IN_USER } from "@/utils/constants/appConstants";
import { ACCESS_LIST, VALIDATE_INVITATION } from "@/utils/constants/urlConstant";
import { ILoginState } from "@/features/LandingPage/LandingPage";

export interface IError {
  config: { url: string };
  response: { data: { errors: any }; status: number };
  // Disabled eslint for file because need to handle in future once we change all files for field level.
  // response: { data: { errors: [{ detail: string }] }; status: number };
}

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const { parentToken, clientToken }: ILoginState = session.getItem(LOGGED_IN_USER);

    if (config?.url === ACCESS_LIST) {
      config.headers.Authorization = parentToken && parentToken;
    } else {
      config.headers.Authorization = clientToken ? clientToken : parentToken;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

//Error Handling interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: IError) => {
    if (error?.response?.status === 401) {
      session.clear();
      store.dispatch(setNotification({ type: ERROR, message: error?.response?.data?.errors[0]?.details }));
    } else if (error?.response?.status === 422) {
      // TODO: We ahve added this for UAT, need to handle errors field-wise
      // Currrently we are showing first element array of first object for now.

      const keys = Object.keys(error?.response?.data?.errors);
      const firstValueArray = error?.response?.data?.errors[keys[0]];

      session.clear();
      store.dispatch(setNotification({ type: ERROR, message: firstValueArray[0] }));
    } else {
      if (!error?.config?.url.includes(VALIDATE_INVITATION)) {
        store.dispatch(setNotification({ type: ERROR, message: error?.response?.data?.errors[0]?.details }));
      }
    }
    return Promise.reject(error);
  },
);

import { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";

import store from "@/redux/store";

import { setNotification } from "@/shared/Notification/slice";
import axiosInstance from "@/axiosconfig/axiosInstance";
import session from "@/utils/helpers/session";

import { CLIENT_TOKEN, ERROR, PARENT_TOKEN } from "@/utils/constants/appConstants";
import { ACCESS_LIST, VALIDATE_INVITATION } from "@/utils/constants/urlConstant";

interface IError {
  config: { url: string };
  response: { data: { errors: [{ detail: string }] }; status: number };
}

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const cToken: string = session.getItem(CLIENT_TOKEN);
    const pToken: string = session.getItem(PARENT_TOKEN);

    if (config.url === ACCESS_LIST) {
      config.headers.Authorization = pToken && pToken;
    } else {
      config.headers.Authorization = cToken ? cToken : pToken;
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
      store.dispatch(setNotification({ type: ERROR, message: error?.response?.data?.errors[0]?.detail }));
    } else {
      if (!error?.config?.url.includes(VALIDATE_INVITATION)) {
        store.dispatch(setNotification({ type: ERROR, message: error?.response?.data?.errors[0]?.detail }));
      }
    }
    return Promise.reject(error);
  },
);

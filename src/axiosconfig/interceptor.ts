import { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";

import store from "@/redux/store";

import { setNotification } from "@/shared/Notification/slice";
import { axiosInstance } from "@/axiosconfig/baseQuery";
import session from "@/utils/helpers/session";

import { ERROR } from "@/utils/constants/appConstants";

interface IError {
  response: { data: { errors: [{ detail: string }] }; status: number };
}

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = session.getItem("token");
    if (token) {
      config.headers.Authorization = token as string;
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
      store.dispatch(setNotification({ type: ERROR, message: error?.response?.data?.errors[0]?.detail }));
    }

    return Promise.reject(error);
  },
);

import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import { BaseQueryFn } from "@reduxjs/toolkit/query";

import store from "@/redux/store";

import { setNotification } from "@/shared/Notification/slice";

import { ERROR, SUCCESS } from "@/utils/constants/appConstants";
import { API_URL, API_VERSION } from "@/utils/constants/apiConstants";

const baseHeaders = {
  "Content-Type": "application/json",
  Accept: "application/json",
};

export const axiosInstance = axios.create({
  baseURL: `${API_URL}${API_VERSION}`,
  headers: baseHeaders,
});

const axiosBaseQuery =
  (): BaseQueryFn<
    {
      url: string;
      method?: AxiosRequestConfig["method"];
      data?: AxiosRequestConfig["data"];
      params?: AxiosRequestConfig["params"];
      headers?: AxiosRequestConfig["headers"];
      showSuccesNotification?: boolean;
      showFailureNotification?: boolean;
    },
    unknown,
    unknown
  > =>
  async ({ url, method, data, headers, showSuccesNotification = false, showFailureNotification = false }) => {
    try {
      const customHeaders = { ...headers, ...baseHeaders };

      //Axios configuration object
      const requestConfig: AxiosRequestConfig = {
        url,
        method,
        data,
        headers: customHeaders,
      };

      //Axios request using config
      const result: AxiosResponse = await axiosInstance(requestConfig);

      const responseData = result?.data;
      //Show success message via notification component
      showSuccesNotification && store.dispatch(setNotification({ type: SUCCESS, message: responseData?.message }));

      //Return the response data
      return { data: responseData };
    } catch (axiosError) {
      const error = axiosError as AxiosError;

      //Show error notification if falg is true
      showFailureNotification && store.dispatch(setNotification({ type: ERROR, message: error?.message }));

      return {
        error: {
          status: error.response?.status,
          data: error.response?.data || error.message,
        },
      };
    }
  };

export default axiosBaseQuery;

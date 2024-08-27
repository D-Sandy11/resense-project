import { AxiosRequestConfig, AxiosResponse, ResponseType } from "axios";
import { BaseQueryFn } from "@reduxjs/toolkit/query";

import store from "@/redux/store";

import { setNotification } from "@/shared/Notification/slice";
import axiosInstance, { baseHeaders } from "@/axiosconfig/axiosInstance";
import "@/axiosconfig/interceptor";

import { ERROR, SUCCESS } from "@/utils/constants/appConstants";
import { GET } from "@/utils/constants/apiConstants";
import { IError } from "@/axiosconfig/interceptor";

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
      responseType?: ResponseType;
    },
    unknown,
    unknown
  > =>
  async ({
    url,
    method,
    data,
    headers,
    showSuccesNotification = false,
    showFailureNotification = false,
    responseType,
  }) => {
    try {
      const customHeaders = { ...headers, ...baseHeaders };

      //Axios configuration object

      const requestConfig: AxiosRequestConfig =
        method === GET
          ? { url, method, params: data, headers: customHeaders }
          : { url, method, data, headers: customHeaders };

      if (responseType) {
        requestConfig.responseType = responseType;
      }
      //Axios request using config
      const result: AxiosResponse = await axiosInstance(requestConfig);

      const responseData = result?.data;

      //Show success message via notification component
      showSuccesNotification && store.dispatch(setNotification({ type: SUCCESS, message: responseData?.message }));

      //Return the response data
      return { data: responseData };
    } catch (axiosError) {
      const error = axiosError as IError;

      //Show error notification if flag is true
      showFailureNotification &&
        store.dispatch(setNotification({ type: ERROR, message: error?.response?.data?.errors[0]?.detail }));

      return {
        error: {
          status: error.response?.status,
          data: error?.response?.data?.errors,
        },
      };
    }
  };

export default axiosBaseQuery;

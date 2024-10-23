import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";
import {
  IMaritalStatusFetchData,
  IMaritalStatusPayload,
  IMaritalStatusResponseData,
  IMaritalStatusSingleFetchData,
} from "./MaritalStatus";

const { MARITAL_STATUS } = API_TAG_TYPES;
const { EMP_MARITAL_STATUS } = EMPLOYEE_MASTERS;

const maritalStatusApi = createApi({
  reducerPath: "maritalStatusApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [MARITAL_STATUS],

  endpoints: (builder) => ({
    createMaritalStatuses: builder.mutation<IMaritalStatusResponseData, IMaritalStatusPayload>({
      query: (data) => ({
        url: EMP_MARITAL_STATUS,
        method: POST,
        data: { marital_status: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [MARITAL_STATUS],
    }),

    fetchMaritalStatuses: builder.query<IMaritalStatusFetchData, void>({
      query: () => ({
        url: EMP_MARITAL_STATUS,
        method: GET,
      }),
      providesTags: [MARITAL_STATUS],
    }),

    fetchSingleMaritalStatus: builder.query<IMaritalStatusSingleFetchData, { uid: string }>({
      query: ({ uid }) => ({
        url: `${EMP_MARITAL_STATUS}/${uid}`,
        method: GET,
      }),
    }),

    deleteMaritalStatus: builder.mutation<IMaritalStatusSingleFetchData, string>({
      query: (uid) => ({
        url: `${EMP_MARITAL_STATUS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [MARITAL_STATUS],
    }),

    updateMaritalStatus: builder.mutation<
      IMaritalStatusSingleFetchData,
      { uid: string; marital_status: IMaritalStatusPayload }
    >({
      query: (data) => ({
        url: `${EMP_MARITAL_STATUS}/${data?.uid}`,
        method: PUT,
        data: { marital_status: data.marital_status },
        showSuccesNotification: true,
      }),
      invalidatesTags: [MARITAL_STATUS],
    }),
  }),
});

export const {
  useCreateMaritalStatusesMutation,
  useFetchMaritalStatusesQuery,
  useFetchSingleMaritalStatusQuery,
  useDeleteMaritalStatusMutation,
  useUpdateMaritalStatusMutation,
} = maritalStatusApi;

export default maritalStatusApi;

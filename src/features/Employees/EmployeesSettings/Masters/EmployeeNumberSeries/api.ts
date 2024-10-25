import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";

import {
  ICreateEmployeeNumberSeriesRequest,
  IEmployeeNumberSeriesFetchData,
  IEmployeeNumberSeriesResponseData,
  IEmployeeNumberSeriesSingleFetch,
} from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/EmployeeNumberSeries";

const { EMPLOYEE_NUMBER_SERIES } = API_TAG_TYPES;
const { EMP_NUMBER_SERIES } = EMPLOYEE_MASTERS;

const employeeNumberSeriesApi = createApi({
  reducerPath: "employeeNumberSeriesApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [EMPLOYEE_NUMBER_SERIES],

  endpoints: (builder) => ({
    createEmployeeNumberSeries: builder.mutation<IEmployeeNumberSeriesResponseData, ICreateEmployeeNumberSeriesRequest>(
      {
        query: (data) => ({
          url: EMP_NUMBER_SERIES,
          method: POST,
          data: { employee_number_series: data },
          showSuccesNotification: true,
        }),
        invalidatesTags: [EMPLOYEE_NUMBER_SERIES],
      },
    ),

    fetchEmployeeNumberSeries: builder.query<IEmployeeNumberSeriesFetchData, void>({
      query: () => ({
        url: EMP_NUMBER_SERIES,
        method: GET,
      }),
      providesTags: [EMPLOYEE_NUMBER_SERIES],
    }),

    fetchSingleEmployeeNumberSeries: builder.query<IEmployeeNumberSeriesSingleFetch, { uid: string }>({
      query: ({ uid }) => {
        return {
          url: `${EMP_NUMBER_SERIES}/${uid}`,
          method: GET,
        };
      },
    }),

    deleteEmployeeNumberSeries: builder.mutation<IEmployeeNumberSeriesSingleFetch, string>({
      query: (uid) => ({
        url: `${EMP_NUMBER_SERIES}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [EMPLOYEE_NUMBER_SERIES],
    }),

    updateEmployeeNumberSeries: builder.mutation<
      IEmployeeNumberSeriesSingleFetch,
      { uid: string; employee_num_series: ICreateEmployeeNumberSeriesRequest }
    >({
      query: (data) => ({
        url: `${EMP_NUMBER_SERIES}/${data?.uid}`,
        method: PUT,
        data: { employee_number_series: data.employee_num_series },
        showSuccesNotification: true,
      }),
      invalidatesTags: [EMPLOYEE_NUMBER_SERIES],
    }),
  }),
});

export const {
  useCreateEmployeeNumberSeriesMutation,
  useFetchEmployeeNumberSeriesQuery,
  useFetchSingleEmployeeNumberSeriesQuery,
  useDeleteEmployeeNumberSeriesMutation,
  useUpdateEmployeeNumberSeriesMutation,
} = employeeNumberSeriesApi;

export default employeeNumberSeriesApi;

import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST } from "@/utils/constants/apiConstants";
import { EMPLOYEES_DROPDOWN_URL, EMPLOYEES_URL, ORG_SETTING_URL } from "@/utils/constants/urlConstant";
import {
  IEmployeeApiResponse,
  IEmployeeNumberApiRequestData,
  IEmployeesApiRequestData,
  IEmployeesDropdownApiResponse,
  IParamsData,
} from "@/features/Employees/EmployeesRecords/employeeRecord";

const employeeApi = createApi({
  reducerPath: "employeeApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["employeeList", "employeeDropdownList"],
  endpoints: (builder) => ({
    fetchEmployeeList: builder.query<IEmployeeApiResponse, IParamsData>({
      query: ({ searchValue, currentPage, pageSize, filterString, sortString }) => ({
        url: `${EMPLOYEES_URL}?page=${currentPage}&per_page=${pageSize}&${filterString}&${sortString}&search=${searchValue}`,
        method: GET,
      }),
      providesTags: ["employeeList"],
    }),
    fetchEmployeeDropdownList: builder.query<IEmployeesDropdownApiResponse, void>({
      query: (data) => ({
        url: EMPLOYEES_DROPDOWN_URL,
        method: GET,
        data,
      }),
      providesTags: ["employeeDropdownList"],
    }),
    createEmployee: builder.mutation<void, IEmployeesApiRequestData>({
      query: (data) => ({
        url: EMPLOYEES_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["employeeList", "employeeDropdownList"],
    }),
    createOrgSetting: builder.mutation<void, IEmployeeNumberApiRequestData>({
      query: (data) => ({
        url: ORG_SETTING_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["employeeDropdownList"],
    }),
  }),
});

export const {
  useFetchEmployeeListQuery,
  useFetchEmployeeDropdownListQuery,
  useCreateEmployeeMutation,
  useCreateOrgSettingMutation,
} = employeeApi;

export default employeeApi;

/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST } from "@/utils/constants/apiConstants";
import { ACCESS_RIGHTS_API_ENDPOINTS, EMPLOYEES_DROPDOWN_URL, EMPLOYEES_URL } from "@/utils/constants/urlConstant";
import {
  IEmployeeApiResponse,
  IEmployeesDropdownApiResponse,
} from "@/features/Employees/EmployeesRecords/employeeRecord";
import { IParamsData } from "./employee";

const { ACCESS_RIGHTS, EMPLOYEES_LIST, CREATE_MULTIPLE } = ACCESS_RIGHTS_API_ENDPOINTS;

const accessRightsEmployeeApi = createApi({
  reducerPath: "accessRightsEmployeeApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["employeeList", "employeeDropdownList", "multipleEmployeeList"],
  endpoints: (builder) => ({
    getMultipleEmployeesList: builder.query<any, { employeesUids: string }>({
      query: ({ employeesUids }) => ({
        url: `${ACCESS_RIGHTS}/${EMPLOYEES_LIST}?${employeesUids}`,
        method: GET,
      }),
      providesTags: ["multipleEmployeeList"],
    }),
    fetchEmployeeList: builder.query<IEmployeeApiResponse, IParamsData>({
      query: ({ searchValue, currentPage, pageSize, filterString }) => ({
        url: `${EMPLOYEES_URL}?page=${currentPage}&per_page=${pageSize}&${filterString}&search=${searchValue}`,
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
    updateMultipleAccessRights: builder.mutation<any, any>({
      query: (data) => ({
        url: `${ACCESS_RIGHTS}/${CREATE_MULTIPLE}`,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
    }),
  }),
});

export const {
  useFetchEmployeeListQuery,
  useFetchEmployeeDropdownListQuery,
  useGetMultipleEmployeesListQuery,
  useUpdateMultipleAccessRightsMutation,
} = accessRightsEmployeeApi;

export default accessRightsEmployeeApi;

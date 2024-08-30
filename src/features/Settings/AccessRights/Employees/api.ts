import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE, PUT } from "@/utils/constants/apiConstants";
import { ACCESS_RIGHTS_API_ENDPOINTS, EMPLOYEES_URL } from "@/utils/constants/urlConstant";
import { IEmployeeApiResponse } from "@/features/Employees/EmployeesRecords/employeeRecord";

const { ACCESS_RIGHTS, EMPLOYEES, EMPLOYEES_LIST } = ACCESS_RIGHTS_API_ENDPOINTS;

const accessRightsEmployeeApi = createApi({
  reducerPath: "accessRightsEmployeeApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["employeeList"],
  endpoints: (builder) => ({
    // getMultipleEmployeesList: builder.query<any, any>({
    //   query: (data) => ({
    //     url: `${ACCESS_RIGHTS}/${EMPLOYEES_LIST}`,
    //     method: GET,
    //     data,
    //   }),
    //   providesTags: ["employeeList"],
    // }),
    fetchEmployeeList: builder.query<IEmployeeApiResponse, any>({
      query: ({ searchValue, currentPage, pageSize }) => ({
        url: `${EMPLOYEES_URL}?page=${currentPage}&per_page=${pageSize}&search=${searchValue}`,
        method: GET,
      }),
      providesTags: ["employeeList"],
    }),
    // getErpCoordinator: builder.query<IErpCoordinatorShowResponse, IErpCoordinatorShowRequest>({
    //   query: (data) => ({
    //     url: `${EMPLOYEES}/${data.uid}`,
    //     method: GET,
    //   }),
    // }),
    // getErpCoordinatorsUsersList: builder.query<IErpCoordinatorsUsersListResponse, void>({
    //   query: (data) => ({
    //     url: ERP_COORDINATOR_USERS_LIST,
    //     method: GET,
    //     data,
    //   }),
    // }),
    // addErpCoordinator: builder.mutation<IAddErpCoordinatorResponse, IAddErpCoordinatorRequest>({
    //   query: (data) => ({
    //     url: ERP_COORDINATORS,
    //     method: POST,
    //     data,
    //     showSuccesNotification: true,
    //   }),
    //   invalidatesTags: ["employeeList"],
    // }),
    // updateErpCoordinator: builder.mutation<IUpdateErpCoordinatorResponse, IUpdateErpCoordinatorRequest>({
    //   query: (data) => ({
    //     url: `${ERP_COORDINATORS}/${data.uid}`,
    //     method: PUT,
    //     data: data.erpCoordinatorData,
    //     showSuccesNotification: true,
    //   }),
    //   invalidatesTags: ["employeeList"],
    // }),
    // deleteErpCoordinator: builder.mutation<IDeleteErpCoordinatorResponse, string>({
    //   query: (uid) => ({
    //     url: `${ERP_COORDINATORS}/${uid}`,
    //     method: DELETE,
    //     showSuccesNotification: true,
    //   }),
    //   invalidatesTags: ["employeeList"],
    // }),
  }),
});

export const {
  // useGetMultipleEmployeesListQuery,
  useFetchEmployeeListQuery,
  // useGetErpCoordinatorQuery,
  // useLazyGetErpCoordinatorQuery,
  // useGetErpCoordinatorsUsersListQuery,
  // useAddErpCoordinatorMutation,
  // useUpdateErpCoordinatorMutation,
  // useDeleteErpCoordinatorMutation,
} = accessRightsEmployeeApi;

export default accessRightsEmployeeApi;

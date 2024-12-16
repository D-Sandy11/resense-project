import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT } from "@/utils/constants/apiConstants";
import { DEPARTMENTS_ENDPOINTS, SYSTEM_CONSTANTS } from "@/utils/constants/urlConstant";
import { DELETE } from "@/features/Settings/constants";

import {
  ICommencementYearDetails,
  ICreateDepartmentResponce,
  ICreateNewDepartmentRequest,
  IDropdownDataResponse,
  IFetchDepartmentsResponce,
  ISubFacultyListRequest,
  ISubFacultyListResponse,
  IUpdateDepartmentRequest,
} from "@/features/Settings/Departments/department2";

const {
  FETCH_DEPARTMENTS_URL,
  FETCH_EDU_FACULTY_COMMENCEMENT_YEAR_URL,
  CREATE_DEPARTMENT,
  FETCH_DEPARTMENT_DETAIL_URL,
  UPDATE_DEPARTMENT,
} = DEPARTMENTS_ENDPOINTS;

const departmentsApi = createApi({
  reducerPath: "departmentsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["departmentList", "deparmentDropdownList"],
  endpoints: (builder) => ({
    fetchDepartments: builder.query<IFetchDepartmentsResponce, void>({
      query: () => ({
        url: FETCH_DEPARTMENTS_URL,
        method: GET,
      }),
      providesTags: ["departmentList"],
    }),
    fetchEduLevelFacultyCommYear: builder.query<IDropdownDataResponse, void>({
      query: () => ({
        url: FETCH_EDU_FACULTY_COMMENCEMENT_YEAR_URL,
        method: GET,
      }),
      providesTags: ["deparmentDropdownList"],
    }),
    createNewDepartment: builder.mutation<ICreateDepartmentResponce, ICreateNewDepartmentRequest>({
      query: (data) => ({
        url: CREATE_DEPARTMENT,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["departmentList"],
    }),
    fetchDepartmentDetails: builder.query({
      query: (data) => ({
        url: FETCH_DEPARTMENT_DETAIL_URL.replace(":uid", data.uid),
        method: GET,
      }),
    }),
    updateDepartment: builder.mutation<IFetchDepartmentsResponce, IUpdateDepartmentRequest>({
      query: (data) => {
        return {
          url: UPDATE_DEPARTMENT.replace(":uid", data.uid),
          method: PUT,
          data: data.payload,
          showSuccesNotification: true,
        };
      },
      invalidatesTags: ["departmentList"],
    }),
    DeleteDepartment: builder.mutation<void, string>({
      query: (educationalId) => ({
        url: `${FETCH_DEPARTMENTS_URL}/${educationalId}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["departmentList"],
    }),
    closeDepartment: builder.mutation<void, IUpdateDepartmentRequest>({
      query: (data) => {
        return {
          url: UPDATE_DEPARTMENT.replace(":uid", data.uid),
          method: PUT,
          data: data.payload,
          showSuccesNotification: true,
        };
      },
      invalidatesTags: ["departmentList"],
    }),

    fetchSubFacultyList: builder.query<ISubFacultyListResponse, ISubFacultyListRequest>({
      query: (data) => ({
        url: SYSTEM_CONSTANTS,
        method: GET,
        data,
      }),
    }),
    fetchCommencementYear: builder.query<ICommencementYearDetails, { uid: string }>({
      query: ({ uid }) => ({
        url: `${FETCH_EDU_FACULTY_COMMENCEMENT_YEAR_URL}?type=commencement_year&${uid}`,
        method: GET,
      }),
      providesTags: ["departmentList"],
    }),
  }),
});

export const {
  useFetchDepartmentsQuery,
  useFetchEduLevelFacultyCommYearQuery,
  useCreateNewDepartmentMutation,
  useFetchDepartmentDetailsQuery,
  useUpdateDepartmentMutation,
  useDeleteDepartmentMutation,
  useCloseDepartmentMutation,
  useFetchSubFacultyListQuery,
  useFetchCommencementYearQuery,
} = departmentsApi;

export default departmentsApi;

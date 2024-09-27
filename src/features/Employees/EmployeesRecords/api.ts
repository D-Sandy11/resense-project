import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST } from "@/utils/constants/apiConstants";
import {
  DOWNLOAD_BULK_CREATE_TEMPLATE_URL,
  EMPLOYEES_DROPDOWN_URL,
  EMPLOYEES_URL,
  IMPORT_BULK_CREATE_URL,
  ORG_SETTING_URL,
  SYSTEM_CONSTANTS,
  UPLOAD_BULK_CREATE_URL,
} from "@/utils/constants/urlConstant";
import { BLOB, EMPLOYEE_DROPDOWN_LIST, EMPLOYEE_LIST } from "@/features/Employees/EmployeesRecords/constants";
import {
  IBulkImportResponse,
  IBulkUploadResponse,
  IEmployeeApiResponse,
  IEmployeeNumberApiRequestData,
  IEmployeesApiRequestData,
  IEmployeesDropdownApiResponse,
  IParamsData,
  ISysytemConstantListRequest,
  ISysytemConstantListResponse,
} from "@/features/Employees/EmployeesRecords/employeeRecord";

const employeeApi = createApi({
  reducerPath: "employeeApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [EMPLOYEE_LIST, EMPLOYEE_DROPDOWN_LIST],
  endpoints: (builder) => ({
    fetchEmployeeList: builder.query<IEmployeeApiResponse, IParamsData>({
      query: ({ searchValue, currentPage, pageSize, filterString, sortString }) => ({
        url: `${EMPLOYEES_URL}?page=${currentPage}&per_page=${pageSize}&${filterString}&${sortString}&search=${searchValue}`,
        method: GET,
      }),
      providesTags: [EMPLOYEE_LIST],
    }),
    fetchEmployeeDropdownList: builder.query<IEmployeesDropdownApiResponse, void>({
      query: (data) => ({
        url: EMPLOYEES_DROPDOWN_URL,
        method: GET,
        data,
      }),
      providesTags: [EMPLOYEE_DROPDOWN_LIST],
    }),
    createEmployee: builder.mutation<void, IEmployeesApiRequestData>({
      query: (data) => ({
        url: EMPLOYEES_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [EMPLOYEE_LIST, EMPLOYEE_DROPDOWN_LIST],
    }),
    createOrgSetting: builder.mutation<void, IEmployeeNumberApiRequestData>({
      query: (data) => ({
        url: ORG_SETTING_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [EMPLOYEE_DROPDOWN_LIST],
    }),
    downloadBulkCreateTemplate: builder.query<Blob, { edu_unit: string }>({
      query: ({ edu_unit }) => ({
        url: `${DOWNLOAD_BULK_CREATE_TEMPLATE_URL}?${edu_unit}`,
        method: GET,
        responseType: BLOB,
      }),
    }),
    uploadBulkEmployeeData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formDataObj) => ({
        url: UPLOAD_BULK_CREATE_URL,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
    }),
    importBulkEmployeeData: builder.mutation<IBulkImportResponse, FormData>({
      query: (formData) => ({
        url: IMPORT_BULK_CREATE_URL,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [EMPLOYEE_LIST],
    }),
    fetchSystemConstantLabel: builder.query<ISysytemConstantListResponse, ISysytemConstantListRequest>({
      query: (data) => ({
        url: SYSTEM_CONSTANTS,
        method: GET,
        data,
      }),
    }),
  }),
});

export const {
  useFetchEmployeeListQuery,
  useFetchEmployeeDropdownListQuery,
  useCreateEmployeeMutation,
  useCreateOrgSettingMutation,
  useLazyDownloadBulkCreateTemplateQuery,
  useUploadBulkEmployeeDataMutation,
  useImportBulkEmployeeDataMutation,
  useFetchSystemConstantLabelQuery,
} = employeeApi;

export default employeeApi;

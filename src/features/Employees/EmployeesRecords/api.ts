import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST } from "@/utils/constants/apiConstants";
import {
  DOWNLOAD_BULK_CREATE_TEMPLATE_URL,
  EMPLOYEES_DROPDOWN_URL,
  EMPLOYEES_URL,
  IMPORT_BULK_CREATE_URL,
  ORG_SETTING_URL,
  UPLOAD_BULK_CREATE_URL,
} from "@/utils/constants/urlConstant";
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
    downloadBulkCreateTemplate: builder.query<Blob, { edu_unit: string }>({
      query: ({ edu_unit }) => ({
        url: `${DOWNLOAD_BULK_CREATE_TEMPLATE_URL}?${edu_unit}`,
        method: GET,
        responseType: "blob",
      }),
    }),
    uploadBulkEmployeeData: builder.mutation<void, { formDataObj: FormData; edu_unit: string }>({
      query: ({ formDataObj, edu_unit }) => ({
        url: `${UPLOAD_BULK_CREATE_URL}?${edu_unit}`,
        method: POST,
        data: formDataObj,
        showSuccessNotification: true,
      }),
    }),
    importBulkEmployeeData: builder.mutation<void, { formData: FormData; edu_unit: string }>({
      query: ({ formData, edu_unit }) => ({
        url: `${IMPORT_BULK_CREATE_URL}?${edu_unit}`,
        method: POST,
        data: formData,
        showSuccessNotification: true,
      }),
      invalidatesTags: ["employeeList"],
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
} = employeeApi;

export default employeeApi;

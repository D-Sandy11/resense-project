import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { GENDER_URL, EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

import {
  IFetchEmployeeRequest,
  IGenderResponse,
  ApiGendertResponse,
  IShowGenderResponse,
  IGenderDropdownData,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import { IGendersPayload, IBulkUploadResponse } from "@/features/Employees/EmployeesSettings/Masters/Genders/Genders";

const { GENDERS } = API_TAG_TYPES;
const { DOWNLOAD_BULK_GENDERS, UPLOAD_BULK_GENDERS, DOWNLOAD_GENDERS_REPORT } = EMPLOYEE_MASTERS;

const genderApi = createApi({
  reducerPath: "genderApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [GENDERS],
  endpoints: (builder) => ({
    addGender: builder.mutation<ApiGendertResponse, IGendersPayload>({
      query: (data) => ({
        url: GENDER_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [GENDERS],
    }),
    updateGender: builder.mutation<ApiGendertResponse, { uid: string; genders: IGendersPayload }>({
      query: (data) => ({
        url: `${GENDER_URL}/${data?.uid}`,
        method: PUT,
        data: data.genders,
        showSuccesNotification: true,
      }),
      invalidatesTags: [GENDERS],
    }),
    listGenders: builder.query<IGenderResponse, void>({
      query: (data) => ({
        url: GENDER_URL,
        method: GET,
        data,
      }),
      providesTags: [GENDERS],
    }),
    showGenders: builder.query<IShowGenderResponse, IFetchEmployeeRequest>({
      query: (data) => ({
        url: `${GENDER_URL}/${data.uid}`,
        method: GET,
        data,
      }),
    }),
    deletegender: builder.mutation<ApiGendertResponse, string>({
      query: (id) => ({
        url: `${GENDER_URL}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [GENDERS],
    }),

    downloadBulkGenderCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_GENDERS}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    uploadBulkGenderData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formDataObj) => ({
        url: `${UPLOAD_BULK_GENDERS}/upload`,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
    }),

    importBulkGenderData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formData) => ({
        url: `${UPLOAD_BULK_GENDERS}/import`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [GENDERS],
    }),

    downloadGendersReport: builder.mutation<Blob, void>({
      query: () => ({
        url: DOWNLOAD_GENDERS_REPORT,
        method: GET,
        responseType: "blob",
      }),
    }),
    fetchGendersDropdown: builder.query<IGenderDropdownData, void>({
      query: (data) => ({
        url: `${GENDER_URL}/?type=f`,
        method: GET,
        data,
      }),
      providesTags: ["gender"],
    }),
  }),
});

export const {
  useAddGenderMutation,
  useUpdateGenderMutation,
  useShowGendersQuery,
  useDeletegenderMutation,
  useListGendersQuery,
  useLazyDownloadBulkGenderCreateTemplateQuery,
  useUploadBulkGenderDataMutation,
  useImportBulkGenderDataMutation,
  useDownloadGendersReportMutation,
  useFetchGendersDropdownQuery,
} = genderApi;

export default genderApi;

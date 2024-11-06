import axiosBaseQuery from "@/axiosconfig/baseQuery";
import { createApi, SkipToken } from "@reduxjs/toolkit/query/react";

import {
  ACADEMIC_HOLIDAYS_URL,
  DOWNLOAD_ACADEMIC_HOLIDAYS_REPORT,
  DOWNLOAD_BULK_ACADEMIC_HOLIDAYS_URL,
  IMPORT_BULK_ACADEMIC_HOLIDAY_URL,
  UPLOAD_BULK_ACADEMIC_HOLIDAYS_URL,
} from "@/utils/constants/urlConstant";
import { DELETE, GET, POST, PUT } from "@/utils/constants/apiConstants";
import { EDUCATIONAL_UNIT } from "./constants";
import {
  IAcademicHolidaysActionResponseData,
  IAcademicHolidaysResponseData,
  IBulkRequestParams,
  IBulkUploadResponse,
  ICreateHolidayPayload,
  IEducationalUnitResponse,
  IUpdateHolidayPayload,
} from "./AcademicHolidays";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { ACADEMIC_HOLIDAYS } = API_TAG_TYPES;

const academicHolidaysApi = createApi({
  reducerPath: "academicHolidaysApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [ACADEMIC_HOLIDAYS],

  endpoints: (builder) => ({
    getHolidays: builder.query<IAcademicHolidaysResponseData, { calendar_year: string; edu_unit_uid: string }>({
      query: ({ calendar_year, edu_unit_uid }) => ({
        url: `${ACADEMIC_HOLIDAYS_URL}?calendar_year=${calendar_year}&edu_unit_uid=${edu_unit_uid}`,
        method: "GET",
      }),
      providesTags: [ACADEMIC_HOLIDAYS],
    }),
    getHoliday: builder.query<IAcademicHolidaysResponseData, { uid: string }>({
      query: ({ uid }) => ({
        url: `${ACADEMIC_HOLIDAYS_URL}/${uid}`,
        method: GET,
      }),
    }),
    createHoliday: builder.mutation<IAcademicHolidaysResponseData, ICreateHolidayPayload>({
      query: (data) => ({
        url: ACADEMIC_HOLIDAYS_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ACADEMIC_HOLIDAYS],
    }),
    deleteHoliday: builder.mutation<IAcademicHolidaysResponseData, string>({
      query: (uid) => ({
        url: `${ACADEMIC_HOLIDAYS_URL}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ACADEMIC_HOLIDAYS],
    }),
    selectEducationaUnitList: builder.query<IEducationalUnitResponse, null | SkipToken>({
      query: () => ({
        url: EDUCATIONAL_UNIT,
        method: GET,
      }),
      providesTags: ["educationalList"],
    }),
    updateHoliday: builder.mutation<IAcademicHolidaysActionResponseData, { id: string; data: IUpdateHolidayPayload }>({
      query: ({ id, data }) => {
        return {
          url: `${ACADEMIC_HOLIDAYS_URL}/${id}`,
          method: PUT,
          data: data,
          showSuccesNotification: true,
        };
      },
      invalidatesTags: [ACADEMIC_HOLIDAYS],
    }),
    downloadReport: builder.mutation<Blob, void>({
      query: () => ({
        url: DOWNLOAD_ACADEMIC_HOLIDAYS_REPORT,
        method: GET,
        responseType: "blob",
      }),
    }),
    downloadBulkCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_ACADEMIC_HOLIDAYS_URL}`,
        method: GET,
        responseType: "blob",
      }),
    }),
    uploadBulkAcademicHolidaysData: builder.mutation<IBulkUploadResponse, IBulkRequestParams>({
      query: ({ formDataObj, edu_unit_uid, calender_year }) => ({
        url: `${UPLOAD_BULK_ACADEMIC_HOLIDAYS_URL}?calender_year=${calender_year}&edu_unit_uid=${edu_unit_uid}`,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
    }),
    importBulkAcademicHolidaysData: builder.mutation<IBulkUploadResponse, IBulkRequestParams>({
      query: ({ formDataObj, edu_unit_uid, calender_year }) => ({
        url: `${IMPORT_BULK_ACADEMIC_HOLIDAY_URL}?calender_year=${calender_year}&edu_unit_uid=${edu_unit_uid}`,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
      invalidatesTags: [ACADEMIC_HOLIDAYS],
    }),
  }),
});

export const {
  useGetHolidaysQuery,
  useGetHolidayQuery,
  useCreateHolidayMutation,
  useDeleteHolidayMutation,
  useSelectEducationaUnitListQuery,
  useUpdateHolidayMutation,
  useDownloadReportMutation,
  useLazyDownloadBulkCreateTemplateQuery,
  useUploadBulkAcademicHolidaysDataMutation,
  useImportBulkAcademicHolidaysDataMutation,
} = academicHolidaysApi;

export default academicHolidaysApi;

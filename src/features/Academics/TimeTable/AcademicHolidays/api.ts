import axiosBaseQuery from "@/axiosconfig/baseQuery";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

import { ACADEMIC_HOLIDAYS_URL, DOWNLOAD_ACADEMIC_HOLIDAYS_REPORT } from "@/utils/constants/urlConstant";
import { DELETE, GET, POST, PUT } from "@/utils/constants/apiConstants";
import { createApi } from "@reduxjs/toolkit/query/react";
import { EDUCATIONAL_UNIT } from "./constants";
import {
  IAcademicHolidaysActionResponseData,
  IAcademicHolidaysResponseData,
  ICreateHolidayPayload,
  IEducationalUnitResponse,
  IUpdateHolidayPayload,
} from "./AcademicHolidays";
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
    selectEducationaUnitList: builder.query<IEducationalUnitResponse, void>({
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
} = academicHolidaysApi;

export default academicHolidaysApi;

import { createApi, SkipToken } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { EDUCATIONAL_UNIT } from "../ constants";
import { IEducationalUnitResponse } from "../Timetable";
import { DAYFORMAT_SETTINGS_URL } from "@/utils/constants/urlConstant";
import {
  ICreateDayFormatPayload,
  IDayFormatResponse,
  IDayFormatTogglePayload,
  IEditModalResponse,
} from "./DayformatSettings.d";

const { DAYFORMAT_SETTINGS } = API_TAG_TYPES;

const dayFormatsApi = createApi({
  reducerPath: "dayFormatsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [DAYFORMAT_SETTINGS],
  endpoints: (builder) => ({
    selectEducationaUnitList: builder.query<IEducationalUnitResponse, null | SkipToken>({
      query: () => ({
        url: EDUCATIONAL_UNIT,
        method: GET,
      }),
      providesTags: ["educationalList"],
    }),
    getDayFormatsList: builder.query<IDayFormatResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${DAYFORMAT_SETTINGS_URL}?edu_unit_uid=${uid}`,
        method: GET,
      }),
      providesTags: [DAYFORMAT_SETTINGS],
    }),
    getDayFormatDetails: builder.query<IDayFormatResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${DAYFORMAT_SETTINGS_URL}/${uid}`,
        method: GET,
      }),
    }),
    updateDayFormatSwitch: builder.mutation<IEditModalResponse, { uid: string; payload: IDayFormatTogglePayload }>({
      query: ({ uid, payload }) => {
        return {
          url: `${DAYFORMAT_SETTINGS_URL}/${uid}`,
          method: PUT,
          data: payload,
          showSuccesNotification: true,
        };
      },
      invalidatesTags: [DAYFORMAT_SETTINGS],
    }),
    createDayFormat: builder.mutation<IDayFormatResponse, ICreateDayFormatPayload>({
      query: (payload) => ({
        url: DAYFORMAT_SETTINGS_URL,
        method: POST,
        data: payload,
        showSuccesNotification: true,
      }),
      invalidatesTags: [DAYFORMAT_SETTINGS],
    }),
    updateDayFormatSettings: builder.mutation<IDayFormatResponse, { uid: string; payload: ICreateDayFormatPayload }>({
      query: ({ uid, payload }) => ({
        url: `${DAYFORMAT_SETTINGS_URL}/${uid}`,
        method: PUT,
        data: payload,
        showSuccesNotification: true,
      }),
      invalidatesTags: [DAYFORMAT_SETTINGS],
    }),
    deleteDayFormatSetting: builder.mutation<IDayFormatResponse, string>({
      query: (uid) => ({
        url: `${DAYFORMAT_SETTINGS_URL}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [DAYFORMAT_SETTINGS],
    }),
  }),
});

export const {
  useSelectEducationaUnitListQuery,
  useGetDayFormatsListQuery,
  useUpdateDayFormatSwitchMutation,
  useCreateDayFormatMutation,
  useUpdateDayFormatSettingsMutation,
  useDeleteDayFormatSettingMutation,
} = dayFormatsApi;

export default dayFormatsApi;

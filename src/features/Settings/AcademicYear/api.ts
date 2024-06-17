import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";
import { GET, POST, PUT } from "@/utils/constants/apiConstants";
import {
  ACADEMICYEARAUTOFILLURL,
  ACADEMICYEARGETURL,
  ACADEMICYEARPOSTURL,
  ACADEMICYEARPUTURL,
  ACADEMICYEARURL,
} from "@/utils/constants/urlConstant";
import {
  IAcademicYearData,
  ApiResponse,
  IAcademicYearOrgRequest,
  IAcademicYearsResponse,
  IApiResponseAcademicYear,
  IAcademicYearListRequest,
  IputApiResponse,
  IputApiRequest,
  IAutoFetchDatesResponse,
} from "@/features/Settings/AcademicYear/academicYear";

const academicYearApi = createApi({
  reducerPath: "academicYearApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["academicList", "academicDates"],
  endpoints: (builder) => ({
    fetchAcademicList: builder.query<IAcademicYearsResponse, IAcademicYearOrgRequest>({
      query: (data) => ({
        url: ACADEMICYEARURL,
        method: GET,
        data,
      }),
      providesTags: ["academicDates"],
    }),
    createNewAcademic: builder.mutation<ApiResponse, IAcademicYearData>({
      query: (data) => ({
        url: ACADEMICYEARPOSTURL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["academicList", "academicDates"],
    }),
    getAcademicYear: builder.query<IApiResponseAcademicYear, IAcademicYearListRequest>({
      query: (data) => ({
        url: ACADEMICYEARGETURL,
        method: GET,
        data,
        showSuccesNotification: true,
      }),
      providesTags: ["academicList"],
    }),
    putAcademicYear: builder.mutation<IputApiResponse, IputApiRequest>({
      query: ({ uid, ...rest }) => ({
        url: ACADEMICYEARPUTURL.replace(":uid", uid),
        method: PUT,
        body: rest,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["academicList"],
    }),
    autoFillAcademicYear: builder.query<IAutoFetchDatesResponse, IAcademicYearListRequest>({
      query: (data) => ({
        url: ACADEMICYEARAUTOFILLURL,
        method: GET,
        data,
        showSuccesNotification: true,
      }),
      providesTags: ["academicList", "academicDates"],
    }),
  }),
});

export const {
  useFetchAcademicListQuery,
  useCreateNewAcademicMutation,
  usePutAcademicYearMutation,
  useGetAcademicYearQuery,
  useAutoFillAcademicYearQuery,
} = academicYearApi;

export default academicYearApi;

import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { DELETE, GET, POST, PUT } from "@/utils/constants/apiConstants";
import { EDUCATIONAL_UNIT_URL } from "@/utils/constants/urlConstant";
import {
  ICampusesRequestData,
  IEducationalRequestData,
  IEducationalUnitApiResponse,
  IEducationalUnitShowResponse,
  IRemovableUnitResponse,
} from "@/features/Settings/EducationalUnit/educational";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { EDUCATIONAL_UNIT_LIST, EDUCATIONAL_UNIT } = API_TAG_TYPES;

const educationalUnitApi = createApi({
  reducerPath: "educationalUnitApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [EDUCATIONAL_UNIT_LIST, EDUCATIONAL_UNIT],
  endpoints: (builder) => ({
    fetchEducationalUnitList: builder.query<IEducationalUnitApiResponse, unknown>({
      query: ({ campus_uid = "", type = "educational_unit" } = {}) => ({
        url: `${EDUCATIONAL_UNIT_URL}?filter[edu_unit_type]=${type}&campus_uid=${campus_uid}`,
        method: GET,
      }),
      providesTags: [EDUCATIONAL_UNIT_LIST, "departmentList"],
    }),
    createEducationalUnit: builder.mutation<void, IEducationalRequestData | ICampusesRequestData>({
      query: (data) => ({
        url: EDUCATIONAL_UNIT_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [EDUCATIONAL_UNIT_LIST],
    }),
    updateEducationalUnit: builder.mutation<void, { educationalId: string; data: IEducationalRequestData }>({
      query: ({ educationalId, data }) => ({
        url: `${EDUCATIONAL_UNIT_URL}/${educationalId}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [EDUCATIONAL_UNIT_LIST],
    }),
    showEducationalUnit: builder.query<IEducationalUnitShowResponse, { uid: string | undefined }>({
      query: ({ uid }) => ({
        url: `${EDUCATIONAL_UNIT_URL}/${uid}`,
        method: GET,
        showSuccesNotification: false,
      }),
      providesTags: [EDUCATIONAL_UNIT],
    }),
    deleteEducationalUnit: builder.mutation<void, string>({
      query: (educationalId) => ({
        url: `${EDUCATIONAL_UNIT_URL}/${educationalId}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [EDUCATIONAL_UNIT_LIST],
    }),
    getCampusDetail: builder.query<IEducationalUnitShowResponse, { uid: string | undefined }>({
      query: ({ uid }) => ({
        url: `${EDUCATIONAL_UNIT_URL}/${uid}`,
        method: GET,
        showSuccesNotification: false,
      }),
      providesTags: [EDUCATIONAL_UNIT],
    }),
    getIsUnitRemovable: builder.query<IRemovableUnitResponse, { uid: string }>({
      query: ({ uid }) => ({
        url: `${EDUCATIONAL_UNIT_URL}/check_destroy?id=${uid}`,
        method: GET,
        showFailureNotification: false,
      }),
      providesTags: [EDUCATIONAL_UNIT],
    }),
  }),
});

export const {
  useFetchEducationalUnitListQuery,
  useCreateEducationalUnitMutation,
  useUpdateEducationalUnitMutation,
  useDeleteEducationalUnitMutation,
  useShowEducationalUnitQuery,
  useLazyGetCampusDetailQuery,
  useGetIsUnitRemovableQuery,
} = educationalUnitApi;

export default educationalUnitApi;

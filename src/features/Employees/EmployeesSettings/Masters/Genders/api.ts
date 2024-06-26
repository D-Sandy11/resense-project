import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { GENDER_URL } from "@/utils/constants/urlConstant";
import {
  IFetchEmployeeRequest,
  IGender,
  IGenderResponse,
  ApiGendertResponse,
  IShowGenderResponse,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const genderApi = createApi({
  reducerPath: "genderApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["gender"],
  endpoints: (builder) => ({
    addGender: builder.mutation<ApiGendertResponse, IGender>({
      query: (data) => ({
        url: GENDER_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["gender"],
    }),
    updateGender: builder.mutation<ApiGendertResponse, { id: string; data: IGender }>({
      query: ({ id, data }) => ({
        url: `${GENDER_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["gender"],
    }),
    listGenders: builder.query<IGenderResponse, void>({
      query: (data) => ({
        url: GENDER_URL,
        method: GET,
        data,
      }),
      providesTags: ["gender"],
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
      invalidatesTags: ["gender"],
    }),
  }),
  refetchOnFocus: true,
});

export const {
  useAddGenderMutation,
  useUpdateGenderMutation,
  useShowGendersQuery,
  useDeletegenderMutation,
  useListGendersQuery,
} = genderApi;

export default genderApi;

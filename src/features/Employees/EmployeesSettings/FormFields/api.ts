import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, PUT } from "@/utils/constants/apiConstants";
import { FORMFIELDS } from "@/utils/constants/urlConstant";
import { IApiResponse, IUpdateForm } from "@/features/Employees/EmployeesSettings/FormFields/formfields";

const formFieldsApi = createApi({
  reducerPath: "FormFieldsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["form_fields"],
  endpoints: (builder) => ({
    updateFormField: builder.mutation<IApiResponse, { uid: string; data: IUpdateForm }>({
      query: ({ uid, data }) => ({
        url: `${FORMFIELDS}/${uid}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["form_fields"],
    }),
    fetchFormFieldDetails: builder.query<IApiResponse, void>({
      query: (data) => ({
        url: FORMFIELDS,
        method: GET,
        data,
      }),
      providesTags: ["form_fields"],
    }),
  }),
});

export const { useFetchFormFieldDetailsQuery, useUpdateFormFieldMutation } = formFieldsApi;

export default formFieldsApi;

import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";
import {
  IMotherTongueFetchData,
  IMotherTongueResponseData,
  IMotherTongueSingleFetchData,
  IMotherTonguesPayload,
} from "./MotherTongues";

const { MOTHER_TONGUES } = API_TAG_TYPES;
const { EMP_MOTHER_TONGUES } = EMPLOYEE_MASTERS;

const motherTonguesApi = createApi({
  reducerPath: "motherTonguesApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [MOTHER_TONGUES],

  endpoints: (builder) => ({
    createMotherTongues: builder.mutation<IMotherTongueResponseData, IMotherTonguesPayload>({
      query: (data) => ({
        url: EMP_MOTHER_TONGUES,
        method: POST,
        data: { mother_tongue: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [MOTHER_TONGUES],
    }),

    fetchMotherTongues: builder.query<IMotherTongueFetchData, void>({
      query: () => ({
        url: EMP_MOTHER_TONGUES,
        method: GET,
      }),
      providesTags: [MOTHER_TONGUES],
    }),

    fetchSingleMotherTongue: builder.query<IMotherTongueSingleFetchData, { uid: string }>({
      query: ({ uid }) => ({
        url: `${EMP_MOTHER_TONGUES}/${uid}`,
        method: GET,
      }),
    }),

    deleteMotherTongue: builder.mutation<IMotherTongueSingleFetchData, string>({
      query: (uid) => ({
        url: `${EMP_MOTHER_TONGUES}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [MOTHER_TONGUES],
    }),

    updateMotherTongue: builder.mutation<
      IMotherTongueSingleFetchData,
      { uid: string; mother_tongue: IMotherTonguesPayload }
    >({
      query: (data) => ({
        url: `${EMP_MOTHER_TONGUES}/${data?.uid}`,
        method: PUT,
        // TODO: try just taking the data here.
        data: { mother_tongue: data.mother_tongue },
        showSuccesNotification: true,
      }),
      invalidatesTags: [MOTHER_TONGUES],
    }),
  }),
});

export const {
  useCreateMotherTonguesMutation,
  useFetchMotherTonguesQuery,
  useFetchSingleMotherTongueQuery,
  useDeleteMotherTongueMutation,
  useUpdateMotherTongueMutation,
} = motherTonguesApi;

export default motherTonguesApi;

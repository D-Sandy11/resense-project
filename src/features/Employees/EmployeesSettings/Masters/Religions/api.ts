import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";
import {
  IReligionFetchResponseData,
  IReligionResponseData,
  IReligionsPayload,
  IReligionsSingleFetchData,
} from "./Religions";
import { IBulkUploadResponse } from "../Salutations/Salutations";

const { RELIGIONS } = API_TAG_TYPES;
const { EMP_RELIGIONS, UPLOAD_BULK_RELIGIONS, DOWNLOAD_BULK_RELIGIONS } = EMPLOYEE_MASTERS;

const religionsApi = createApi({
  reducerPath: "religionsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [RELIGIONS],

  endpoints: (builder) => ({
    createReligions: builder.mutation<IReligionResponseData, IReligionsPayload>({
      query: (data) => ({
        url: EMP_RELIGIONS,
        method: POST,
        data: { religion: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [RELIGIONS],
    }),

    fetchReligions: builder.query<IReligionFetchResponseData, void>({
      query: () => ({
        url: EMP_RELIGIONS,
        method: GET,
      }),
      providesTags: [RELIGIONS],
    }),

    fetchSingleReligion: builder.query<IReligionsSingleFetchData, { uid: string }>({
      query: ({ uid }) => ({
        url: `${EMP_RELIGIONS}/${uid}`,
        method: GET,
      }),
    }),

    deleteReligion: builder.mutation<IReligionsSingleFetchData, string>({
      query: (uid) => ({
        url: `${EMP_RELIGIONS}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [RELIGIONS],
    }),

    updateReligion: builder.mutation<IReligionsSingleFetchData, { uid: string; religion: IReligionsPayload }>({
      query: (data) => ({
        url: `${EMP_RELIGIONS}/${data?.uid}`,
        method: PUT,
        data: { religion: data.religion },
        showSuccesNotification: true,
      }),
      invalidatesTags: [RELIGIONS],
    }),

    downloadBulkCreateReligionTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_BULK_RELIGIONS}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    uploadBulkReligionsData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formDataObj) => ({
        url: `${UPLOAD_BULK_RELIGIONS}/upload`,
        method: POST,
        data: formDataObj,
        showSuccesNotification: true,
      }),
    }),

    importBulkReligionData: builder.mutation<IBulkUploadResponse, FormData>({
      query: (formData) => ({
        url: `${UPLOAD_BULK_RELIGIONS}/import`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [RELIGIONS],
    }),
  }),
});

export const {
  useCreateReligionsMutation,
  useFetchReligionsQuery,
  useFetchSingleReligionQuery,
  useDeleteReligionMutation,
  useUpdateReligionMutation,
  useLazyDownloadBulkCreateReligionTemplateQuery,
  useUploadBulkReligionsDataMutation,
  useImportBulkReligionDataMutation,
} = religionsApi;

export default religionsApi;

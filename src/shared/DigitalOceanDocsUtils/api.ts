import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE } from "@/utils/constants/apiConstants";
import { DOCUMENTS_API_ENDPOINT } from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import {
  IDeleteDocumentsResponse,
  IListDocumentsRequest,
  IListDocumentsResponse,
  IUploadDocumentRequest,
  IUploadDocumentResponse,
} from "./DigitalOceanDocs";

const { DOCUMENTS_LIST } = API_TAG_TYPES;

const documentsApi = createApi({
  reducerPath: "documentsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [DOCUMENTS_LIST],
  endpoints: (builder) => ({
    listDocuments: builder.query<IListDocumentsResponse, IListDocumentsRequest>({
      query: (data) => ({
        url: DOCUMENTS_API_ENDPOINT,
        method: GET,
        data,
      }),
      providesTags: [DOCUMENTS_LIST],
    }),
    uploadDocument: builder.mutation<IUploadDocumentResponse, IUploadDocumentRequest>({
      query: (data) => ({
        url: DOCUMENTS_API_ENDPOINT,
        method: POST,
        data,
        // showSuccesNotification: true,
      }),
      invalidatesTags: [DOCUMENTS_LIST],
    }),
    deleteDocuments: builder.mutation<IDeleteDocumentsResponse, string>({
      query: (uid) => ({
        url: `${DOCUMENTS_API_ENDPOINT}/${uid}`,
        method: DELETE,
        // showSuccesNotification: true,
      }),
      invalidatesTags: [DOCUMENTS_LIST],
    }),
  }),
});

export const {
  useListDocumentsQuery,
  useLazyListDocumentsQuery,
  useUploadDocumentMutation,
  useDeleteDocumentsMutation,
} = documentsApi;

export default documentsApi;

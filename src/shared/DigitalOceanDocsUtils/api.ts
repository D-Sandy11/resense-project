import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE } from "@/utils/constants/apiConstants";
import { DOCUMENTS_API_ENDPOINT } from "@/utils/constants/urlConstant";
import {
  IDeleteDocumentsResponse,
  IListDocumentsRequest,
  IListDocumentsResponse,
  IUploadDocumentRequest,
  IUploadDocumentResponse,
} from "./DigitalOceanDocs";

const documentsApi = createApi({
  reducerPath: "documentsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["DocumentsList"],
  endpoints: (builder) => ({
    listDocuments: builder.query<IListDocumentsResponse, IListDocumentsRequest>({
      query: (data) => ({
        url: DOCUMENTS_API_ENDPOINT,
        method: GET,
        data,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
      providesTags: ["DocumentsList"],
    }),
    uploadDocument: builder.mutation<IUploadDocumentResponse, IUploadDocumentRequest[]>({
      query: (data) => ({
        url: DOCUMENTS_API_ENDPOINT,
        method: POST,
        data,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
      invalidatesTags: ["DocumentsList"],
    }),
    deleteDocuments: builder.mutation<IDeleteDocumentsResponse, string>({
      query: (uid) => ({
        url: `${DOCUMENTS_API_ENDPOINT}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
      invalidatesTags: ["DocumentsList"],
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

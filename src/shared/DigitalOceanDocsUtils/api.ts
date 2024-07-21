import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE } from "@/utils/constants/apiConstants";
import { DOCUMENTS_API_ENDPOINTS } from "@/utils/constants/urlConstant";
import {
  IDeleteDocumentsRequest,
  IDeleteDocumentsResponse,
  IListDocumentsRequest,
  IListDocumentsResponse,
  IUploadDocumentRequest,
  IUploadDocumentResponse,
} from "./DigitalOceanDocs";

const { UPLOAD_DOCUMENTS, LIST_DOCUMENTS, DELETE_DOCUEMT } = DOCUMENTS_API_ENDPOINTS;

const documentsApi = createApi({
  reducerPath: "documentsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["documentsList"],
  endpoints: (builder) => ({
    listDocuments: builder.query<IListDocumentsResponse, IListDocumentsRequest>({
      query: (data) => ({
        url: `${LIST_DOCUMENTS}/${data}`,
        method: GET,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
      providesTags: ["documentsList"],
    }),
    uploadDocument: builder.mutation<IUploadDocumentResponse, IUploadDocumentRequest[]>({
      query: (data) => ({
        url: UPLOAD_DOCUMENTS,
        method: POST,
        data,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
    }),
    deleteDocuments: builder.mutation<IDeleteDocumentsResponse, IDeleteDocumentsRequest>({
      query: (data) => ({
        url: `${DELETE_DOCUEMT}/${data.uid}`,
        method: DELETE,
        data,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
    }),
  }),
});

export const { useListDocumentsQuery, useUploadDocumentMutation, useDeleteDocumentsMutation } = documentsApi;

export default documentsApi;

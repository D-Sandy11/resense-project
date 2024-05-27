import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, DELETE } from "@/utils/constants/apiConstants";
import { DOCUMENTS_API_ENDPOINTS } from "@/utils/constants/urlConstant";

const { UPLOAD_DOCUMENTS, LIST_DOCUMENTS, DELETE_DOCUEMT } = DOCUMENTS_API_ENDPOINTS;

interface IListDocumentsRequest {
  org_uid: string;
  resourceable_id: string;
  resourceable_type: string;
}

interface IListDocumentsResponse {
  success: boolean;
  data: [
    {
      id: string;
      type: string;
      attributes: {
        uid: string;
        file_name: string;
        url: string;
        resourceable_id: string;
        resourceable_type: string;
        org_id: string;
        created_at: string;
        updated_at: string;
      };
    },
  ];
  message: string;
}

interface IUploadDocumentRequest {
  file_name: string;
  url: string;
  resoureable_id: string; // uid
  resoureable_type: string;
  org_id: string; //uuid
}

interface IUploadDocumentResponse {
  success: boolean;
  data: {
    id: string;
    type: string;
    attributes: {
      uid: string;
      file_name: string;
      url: string;
      resourceable_id: string;
      resourceable_type: string;
      org_uid: string;
      created_at: string;
      updated_at: string;
    };
  };
  message: string;
}

interface IDeleteDocumentsRequest {
  uid: string; //uid
}

interface IDeleteDocumentsResponse {
  success: boolean;
  message: string;
}

const documentsApi = createApi({
  reducerPath: "documentsApi",
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    listDocuments: builder.query<IListDocumentsResponse, IListDocumentsRequest>({
      query: (data) => ({
        url: `${LIST_DOCUMENTS}/${data}`,
        method: GET,
        showSuccesNotification: true,
        showFailureNotification: true,
      }),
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

export interface IListDocumentsRequest {
  org_uid: string;
  resourceable_id: string;
  resourceable_type: string;
}

export interface IListDocumentsResponse {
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

export interface IUploadDocumentRequest {
  file_name: string;
  url: string;
  resoureable_id: string; // uid
  resoureable_type: string;
  org_id: string; //uuid
}

export interface IUploadDocumentResponse {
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

export interface IDeleteDocumentsRequest {
  uid: string; //uid
}

export interface IDeleteDocumentsResponse {
  success: boolean;
  message: string;
}

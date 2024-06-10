import { IFileElement } from "./Components/FilesList";

export interface IListDocumentsRequest {
  org_uid: string;
  resourceable_id: string;
  resourceable_type: string;
}

export interface IListDocumentsResponse {
  success: boolean;
  data: IFileElement[];
  message: string;
}

export interface IUploadDocumentRequest {
  documents: {
    file_name: string;
    url: string;
    resourceable_id: string; // uid
    resourceable_type: string;
    org_uid: string;
  }[];
  file_name: string;
  url: string;
  resoureable_id: string; // uid
  resoureable_type: string;
  org_uid: string; //uuid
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

export interface IDeleteDocumentsResponse {
  success: boolean;
  message: string;
}

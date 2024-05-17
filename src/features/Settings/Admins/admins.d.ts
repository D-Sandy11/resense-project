// ************************************General Types***********************************************

export interface IFormValues {
  name: string;
  email: string;
  contact: string;
  invitationCheckbox?: boolean;
}

// TODO: remove this type once code related to this is removed
export interface IModalConfig {
  [key: string]: {
    title: string;
    primaryButtonText: string;
    primaryButtonType: "Primary" | "danger";
  };
}

export interface IAdminColumn {
  blunode_acc_name: null;
  contact: string;
  created_at: string;
  email: string;
  name: string;
  org_uid: string;
  organisation_code: string;
  organisation_name: string;
  parent_uid: null;
  status: string;
  uid: string;
  updated_at: string;
  user_type: string;
}

//*************************************************API Types***************************************

//Fetch Admin List
export interface IFetchAdminListRequest {
  filter: {
    org_uid: string;
  };
}

type IAdminItem = {
  attributes: IAdminColumn;
};
export interface IFetchAccessListResponse {
  data: Array<IAdminItem>;
  active_admin_count: number | undefined;
  message: string;
  success: boolean;
}

//Fetch admin
export interface IFetchAdminRequest {
  uid: item.uid;
}

export interface IFetchAdminResponse {
  data: IAdminItem;
  message: string;
  success: boolean;
}

// Create new admin
export interface ICreateNewAdminRequest {
  user: {
    name: string;
    email: string;
    contact: string;
  };
}

export interface ICreateNewAdminResponse {
  data?: {
    data: IAdminItem;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

//Update Admin
export type IUpdateAdminRequest =
  | {
      params: {
        user: {
          name?: string;
          contact?: string;
          action_params: string;
        };
      };
      uid: string;
    }
  | undefined;

export interface IUpdateAdminResponse {
  data?: {
    data: IAdminItem;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

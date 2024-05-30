// ************************************General Types***********************************************

export interface IFormValues {
  name: string;
  email: string;
  contact: string;
  invitationCheckbox?: boolean;
}

export interface IAdminColumn {
  uid: string;
  login_status: string;
  created_at: string;
  updated_at: string;
  parent_uid: string;
  org_uid: string;
  user_type: string;
  blunode_acc_name: null;
  organisation_name: string;
  organisation_code: string;
  admin: {
    data: {
      attributes: {
        name: string;
        email: string;
        contact: string;
      };
    };
  };
}

interface IUpdateAdminFormData {
  name: string;
  email: string;
  contact: string;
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

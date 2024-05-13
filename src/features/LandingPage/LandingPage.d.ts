//******************************************General Types********************************************
interface IUser {
  name: string;
  uid: string;
  email: string;
  contact: string;
  status: boolean;
  created_at: string;
  updated_at: string;
  parent_uid: string;
  org_uid: string;
  userType: string;
  organisation_name: string;
  organisation_code: string;
}

export interface IAllAccounts {
  attributes: IUser;
}

//*************************************API Types*********************************************
// Authenticate User
export interface IAuthenticateUserRequest {
  user: {
    parent_uid: string | null;
    otp: string | null;
  };
}

export interface IAuthenticateUserResponse {
  data?: {
    data: {
      accesses: { token: string; all_accounts: [] };
      logged_in_account: { token: ""; user: { data: { attributes: IUser } } };
    };
    success: boolean;
    message: string;
  } | void;
  error?: unknown;
}

// Autheticate user with invitation
export interface IAuthenticateUserWithInvitationRequest {
  user: {
    parent_uid: string | null;
    otp: string | null;
    uid: string | null;
  };
}
export interface IAuthenticateUserWithInvitationResponse {
  data?: {
    data: {
      accesses: { token: string; all_accounts: [] };
      logged_in_account: { token: ""; user: { data: { attributes: IUser } } };
    };
    success: boolean;
    message: string;
  } | void;
  error?: unknown;
}

// Generate Token
export interface IGenerateTokenRequest {
  user: { uid: string | null };
}

export interface IGenerateTokenResponse {
  data?: {
    data: { logged_in_account: { token: ""; user: { data: { attributes: IUser } } } };
    success: boolean;
    message: string;
  } | void;
  error?: unknown;
}

// GetAccessList
export interface IGetAccessListResponse {
  data: { accesses: { all_accounts: IAllAccounts[] } };
}

// Validate invitation
export interface IValidateInvitationRequest {
  user: { uid: string | null };
}

export interface IValidateInvitationResponse {
  data: {
    attributes: {
      email: string;
      uid: string;
    };
  };
}

//**********************************************Slice Types*****************************************
export interface ILoginState {
  user: IUser | undefined;
}

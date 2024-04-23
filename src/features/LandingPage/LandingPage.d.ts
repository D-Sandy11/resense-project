//component and comntainer types

export interface IItem {
  uid: string;
  userType: string;
  organisation: {
    name: string;
  };
}

export interface IValidateInvitationResponse {
  data?: {
    data: {
      attributes: {
        email: string;
        uid: string;
      };
    } | null;
    success: boolean;
    message: string;
  } | void;
  error?: unknown;
}

export interface IAuthenticateUserWithInvitationResponse {
  data?: {
    data: { accesses: { token: string; all_accounts: [] }; logged_in_account: { token: ""; user: IUser } };
    success: boolean;
    message: string;
  } | void;
  error?: unknown;
}

export interface IAuthenticateUserResponse {
  data?: {
    data: { accesses: { token: string; all_accounts: [] }; logged_in_account: { token: ""; user: IUser } };
    success: boolean;
    message: string;
  } | void;
  error?: unknown;
}

export interface IGenerateTokenResponse {
  data?: {
    data: { logged_in_account: { token: ""; user: IUser } };
    success: boolean;
    message: string;
  } | void;
  error?: unknown;
}

export interface IGetAccessTokenResponse {
  data?: {
    data: { accesses: { all_accounts: Array<IItem> } };
    success: boolean;
    message: string;
  } | void;
  isFetching?: boolean;
  error?: unknown;
}

//API types

export interface IAuthenticateUser {
  user: {
    parent_uid: string | null;
    otp: string | null;
  };
}

export interface IAuthenticateUserWithInvitation {
  user: {
    parent_uid: string | null;
    otp: string | null;
    uid: string | null;
  };
}

export interface IGenerateToken {
  user: { uid: string | null };
}

export interface IValidateInvitation {
  user: { uid: string | null };
}

//slice types
interface IUser {
  id: number;
  name: string;
  uid: string;
  email: string;
  contact: string;
  status: boolean;
  created_at: string;
  updated_at: string;
  org_uid: string;
  parent_uid: string;
  invitation_expire_at: string | null;
}

export interface ILoginState {
  user: IUser | undefined;
}

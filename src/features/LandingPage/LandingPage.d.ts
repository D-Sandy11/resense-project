export interface IValidateInvitationResponse {
  data?: {
    data: {
      success: boolean;
      attributes: {
        email: string;
        uid: string;
      };
      message: string;
    };
  } | void;
  error?: unknown;
}

export interface IAuthenticateUserWithInvitationResponse {
  data?: {
    data: { success: boolean; all_accounts: []; accesses: { token: string }; logged_in_account: { token: "" } };
  } | void;
  error?: unknown;
}

export interface IAuthenticateUserResponse {
  data?: {
    data: { success: boolean; all_accounts: []; accesses: { token: string }; logged_in_account: { token: "" } };
  } | void;
  error?: unknown;
}

export interface IGenerateTokenResponse {
  data?: {
    data: { success: boolean; logged_in_account: { token: "" } };
  } | void;
  error?: unknown;
}

//API types

export interface IAuthenticateUser {
  parent_uid: string | null;
  otp: string | null;
  uid: string | null;
}

export interface IAuthenticateUserWithInvitation {
  parent_uid: string | null;
  otp: string | null;
}

export interface IGenerateToken {
  user: { uid: string | null };
}

export interface IValidateInvitation {
  user: { uid: string | null };
}

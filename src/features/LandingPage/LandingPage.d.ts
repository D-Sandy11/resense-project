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

export interface IGenerateToken {
  data?: {
    data: { success: boolean; logged_in_account: { token: "" } };
  } | void;
  error?: unknown;
}

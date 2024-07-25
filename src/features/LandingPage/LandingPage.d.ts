//******************************************General Types********************************************
interface IUser {
  id: string;
  type: string;
  attributes: {
    name: string;
    uid: string;
    email: string;
    contact: string;
    status: string;
    created_at: string;
    updated_at: string;
    parent_uid: string;
    org_uid: string;
    user_type: string;
    blunode_acc_name: string | null;
    organisation_name: string | null;
    organisation_code: string | null;
  };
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
      logged_in_account: { token: ""; user: { data: { attributes: IUser }; access_count: number } };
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
    username: string | null;
  };
}
export interface IAuthenticateUserWithInvitationResponse {
  data?: {
    data: {
      accesses: { token: string; all_accounts: [] };
      logged_in_account: { token: ""; user: { data: { attributes: IUser }; access_count: number } };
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
    data: { logged_in_account: { token: ""; user: { data: { attributes: IUser }; access_count: number } } };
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
      uid: string;
      admin: {
        data: {
          attributes: {
            email: string;
          };
        };
      };
      employee: {
        data: {
          id: string;
          type: string;
          attributes: {
            uid: string;
            employee_number: string;
            first_name: string;
            middle_name: string;
            last_name: string;
            display_name: string;
            gender: string;
            personal_email: string;
            official_email: string;
            mobile: string;
            alternate_mobile: string;
            appointment_date: string;
            joining_date: string;
            employee_type: string;
            appointment_type: string;
            appointment_subtype: string;
            employment_status: string;
            mother_name: string;
            educational_name: string;
            designation: string;
            department: string;
          };
        };
      };
    };
  };
}

//**********************************************Slice Types*****************************************
export interface ILoginState {
  data: UserData;
  access_count?: number;
  clientToken?: string;
  parentToken?: string;
}

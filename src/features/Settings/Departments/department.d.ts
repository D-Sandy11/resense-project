export interface IDepartmentColumn {
  departmentName: string;
  departmentCode: string;
  eduLevel: string;
  facultyOfStudy: string;
  subFacultyOfStudy: string;
  commencementYear: string;
}

export interface INonAcaDemicDepartmentColumn {
  departmentName: string;
}

export interface IDetails {
  departmentName: string;
  departmentCode: string;
  eduLevel: string;
  facultyOfStudy: string;
  subFacultyOfStudy: string[];
  commencementYear: string;
}

export interface IEditDetails {
  departmentName: string;
  departmentCode: string;
  eduLevel: string;
  facultyOfStudy: string;
  subFacultyOfStudy: string[];
  commencementYear: string;
  closureYear: string;
}

export interface ICreateAcademicModal {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  values: IDetails;
  errors: FormikErrors<IDetails>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  touched: FormikTouched<IDetails>;
}

export interface IEditAcademicModal {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  values: IEditDetails;
  errors: FormikErrors<IEditDetails>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  touched: FormikTouched<IEditDetails>;
}

export type IUpdateAdminRequest =
  | {
      params: {
        user: {
          name?: string;
          action_params: string;
        };
      };
      uid: string;
    }
  | undefined;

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

export interface IFormValues {
  name: string;
  email: string;
  invitationCheckbox?: boolean;
}

export interface IUpdateAdminResponse {
  data?: {
    data: IAdminItem;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

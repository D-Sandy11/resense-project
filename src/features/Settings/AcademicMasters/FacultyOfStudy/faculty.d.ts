export interface IModalConfig {
  [key: string]: {
    title: string;
    primaryButtonText: string;
    primaryButtonType: "Primary" | "danger";
  };
}

export interface ISubFacultyAttributesData {
  subfaculty_key: string;
  is_disable?: boolean;
  label?: string;
}

export interface ISubFacultyAttributes {
  id: string;
  type: string;
  attributes: ISubFacultyAttributesData;
}

export interface IFacultyAttributes {
  name: string;
  uid: string;
  is_removable?: boolean;
  sub_faculties: {
    data: ISubFacultyAttributes[];
  };
}

export interface IFacultyData {
  id: string;
  type: string;
  attributes: IFacultyAttributes;
}

export interface IfacultyAndSubFacultyDetails {
  facultyOfStudy: string;
  subFacultyOfStudy: string[];
}

export interface IFacultyOfStudyComponent {
  isModalOpen: boolean;
  handleCreateFacultyClick: () => void;
  formik: FormikProps<IfacultyAndSubFacultyDetails>;
  handleOnCancel: () => void;
  facultyOfStudyList: IFacultyData[];
  isLoading: boolean;
  subFacultyOptions: ISubFacultyOption[];
  systemConstantsData: ISystemConstantsData;
}

interface ISubFacultyFlag {
  subFaculty: string | undefined;
  isDisabled: boolean | undefined;
}
export interface IParticularData {
  key: string | undefined;
  facultyOfStudy: string | undefined;
  subFacultyOfStudy: ISubFacultyFlag[];
}

export interface ISubFacultyResponse {
  id: string;
  type: string;
  attributes: {
    name: string;
    is_disable?: boolean;
  };
}

export interface ISubFacultyOption {
  label: string;
  value: string;
}

interface ISubFaculty {
  name: string;
}

interface IFaculty {
  name: string;
  sub_faculties: ISubFaculty[];
}

export interface IData {
  faculty: IFaculty;
}

export interface IItemType {
  subFaculty: string;
  isDisabled: boolean;
}

export interface IFacultyListResponse {
  success: boolean;
  data: IFacultyData[];
  message: string;
}

export interface IParticularFacultyResponse {
  success: boolean;
  data: IFacultyData;
  message: string;
}

export interface ISelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface ISubFacultyListResponse {
  success: boolean;
  data: { sub_faculties: ISelectOption[] };
  message: string;
}

export interface IFacultyPostResponse {
  success: boolean;
  errors: [
    {
      status: number;
      detail: string;
    },
  ];
}

export interface ICreateFacultyResponse {
  data?: {
    data: IFacultyData;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

export interface IUpdateFacultyResponse {
  data?: {
    data: IFacultyData;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

export interface IDeleteFacultyResponse {
  data?: {
    data: IFacultyData;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

export interface IFacultyAndSubFacultyDetailsEditModal {
  formik: FormikProps<FormData>;
  defaultSelectedOptions?: string[];
  subFacultyOptions: Array<ISubFacultyOption>;
}

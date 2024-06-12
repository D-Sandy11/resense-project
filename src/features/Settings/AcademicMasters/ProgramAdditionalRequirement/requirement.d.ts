export interface IProgramAdditionalRequirementComponent {
  isModalOpen: boolean;
  handleCreateClick: () => void;
  handleOnCancel: () => void;
  formik: FormikProps<FormData>;
  additionalProgramList: IProgramRequirement[];
  isLoading: boolean;
}

export interface ICreateAdditionalProgramModal {
  formik: FormikProps<FormData>;
}

export interface IModalConfig {
  [key: string]: {
    title: string;
    primaryButtonText: string;
    primaryButtonType: "Primary" | "danger";
  };
}

export interface IDeleteAdditionalProgramModal {
  data: IProgramData;
}

interface IProgramRequirement {
  id: string;
  type: string;
  attributes: {
    name: string;
    uid: string;
    is_removable?: boolean;
  };
}

export interface IProgramRequirementResponse {
  success: boolean;
  data: IProgramRequirement[];
  message: string;
}

export interface IProgramData {
  program: string;
}

export interface IProgramRequestData {
  program_requirement: { name: string };
}

export interface ICreateProgramRequirementResponse {
  data?: {
    data: IProgramRequirement;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

export interface IUpdateProgramRequirementResponse {
  data?: {
    data: IProgramRequirement;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

export interface IDeleteProgramRequirementResponse {
  data?: {
    data: IProgramRequirement;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

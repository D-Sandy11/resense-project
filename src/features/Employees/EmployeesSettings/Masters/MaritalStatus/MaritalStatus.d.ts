/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IMaritalStatusComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  removeField: (index: number) => void;
  addNewField: () => void;
  handleFormSubmit: (values: any) => void;
  handleOnSearch?: (value: string) => void;
}

export interface IMaritalStatusAttributes {
  uid: string;
  name: string;
  is_deleteable: boolean;
}

export interface IMaritalStatusResponse {
  id: string;
  type: string;
  attributes: IMaritalStatusAttributes;
}

export interface IMaritalStatusActionPopoverContainer {
  item: IMaritalStatusResponse;
  actionList: IAction[];
}

export interface IMaritalStatusColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (item: IMaritalStatusResponse) => JSX.Element | string | undefined;
}

export interface IMaritalStatusModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values: any) => void;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  title: string;
  initialValues?: any;
  removeField?: (index: number) => void;
  addNewField?: () => void;
}

export interface IMaritalStatus {
  name: string;
}

export interface IMaritalStatusPayload {
  maritalStatus: MaritalStatus[];
}

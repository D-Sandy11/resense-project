/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IMotherTonguesComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  removeField: (index: number) => void;
  addNewField: () => void;
  handleFormSubmit: (values: any) => void;
  handleOnSearch?: (value: string) => void;
}

export interface IMotherTongueAttributes {
  uid: string;
  name: string;
  is_deleteable: boolean;
}

export interface IMotherTongueResponse {
  id: string;
  type: string;
  attributes: IMotherTongueAttributes;
}

export interface IMotherTongueActionPopoverContainer {
  item: IMotherTongueResponse;
  actionList: IAction[];
}

export interface IMotherTongueColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (item: IMotherTongueResponse) => JSX.Element | string | undefined;
}

export interface IMotherTonguesModalBody {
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

export interface IMotherTongue {
  name: string;
}

export interface IMotherTonguesPayload {
  motherTongues: MotherTongue[];
}

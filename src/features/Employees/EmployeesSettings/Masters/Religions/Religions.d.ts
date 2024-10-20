/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IReligionsComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  removeField: (index: number) => void;
  addNewField: () => void;
  handleFormSubmit: (values: any) => void;
  handleOnSearch?: (value: string) => void;
}

export interface IReligionAttributes {
  uid: string;
  name: string;
  is_deleteable: boolean;
}

export interface IReligionResponse {
  id: string;
  type: string;
  attributes: IReligionAttributes;
}

export interface IReligionActionPopoverContainer {
  item: IReligionResponse;
  actionList: IAction[];
}

export interface IReligionColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (item: IReligionResponse) => JSX.Element | string | undefined;
}

export interface IReligionsModalBody {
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

export interface IReligion {
  name: string;
}

export interface IReligionsPayload {
  religions: Religion[];
}

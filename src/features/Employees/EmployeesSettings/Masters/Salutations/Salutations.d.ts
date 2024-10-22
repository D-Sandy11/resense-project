/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ISalutationsComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  removeField: (index: number) => void;
  addNewField: () => void;
  handleFormSubmit: (values: any) => void;
  handleOnSearch?: (value: string) => void;
  fetchSalutationsData?: ISalutationResponse[];
}

export interface ISalutationAttributes {
  uid: string;
  name: string;
  is_deleteable: boolean;
  is_seeded: false;
  is_editable: true;
}

export interface ISalutationResponse {
  id: string;
  type: string;
  attributes: ISalutationAttributes;
}

export interface ISalutationResponseData {
  success: boolean;
  data: ISalutationAttributes;
  message: string;
}

export interface ISalutationFetchData {
  success: boolean;
  data: ISalutationResponse[];
  message: string;
}

export interface ISalutationActionPopoverContainer {
  item: ISalutationResponse;
  actionList: IAction[];
}

export interface ISalutationColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (__: string, item: ISalutationResponse) => JSX.Element | string | undefined;
}

export interface ISalutationsModalBody {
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

export interface ISalutation {
  name: string;
}

export interface ISalutationsPayload {
  salutations: Salutation[];
}

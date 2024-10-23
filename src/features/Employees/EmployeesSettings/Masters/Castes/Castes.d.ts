export interface ICastesComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  handleFormSubmit: (values: ICastesPayload) => void;
  handleOnSearch?: (value: string) => void;
}

export interface ICastesAttributes {
  uid: string;
  name: string;
  is_deleteable: boolean;
}

export interface ICastesResponse {
  id: string;
  type: string;
  attributes: ICasteAttributes;
}

export interface ICastesActionPopoverContainer {
  item: IReligionResponse;
  actionList: IAction[];
}

export interface IReligionColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (_: string, item: IReligionResponse) => JSX.Element | string | undefined;
}

export interface ICastesModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values: ICastesPayload) => void;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  title: string;
  initialValues?: ICastesAttributes;
  removeField?: (index: number) => void;
  addNewField?: () => void;
}

export interface IReligion {
  name: string;
  religion_uid: string;
}

export interface ICastesPayload {
  religions: Religion[];
}

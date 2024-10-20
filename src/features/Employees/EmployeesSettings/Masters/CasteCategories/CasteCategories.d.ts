/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ICasteCategoriesComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  removeField: (index: number) => void;
  addNewField: () => void;
  handleFormSubmit: (values: any) => void;
  handleOnSearch?: (value: string) => void;
}

export interface ICasteCategoryAttributes {
  uid: string;
  name: string;
  is_deleteable: boolean;
}

export interface ICasteCategoryResponse {
  id: string;
  type: string;
  attributes: ICasteCategoryAttributes;
}

export interface ICasteCategoryActionPopoverContainer {
  item: ICasteCategoryResponse;
  actionList: IAction[];
}

export interface ICasteCategoryColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (item: ICasteCategoryResponse) => JSX.Element | string | undefined;
}

export interface ICasteCategoriesModalBody {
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

export interface ICasteCategory {
  name: string;
}

export interface ICasteCategoriesPayload {
  casteCategories: CasteCategory[];
}

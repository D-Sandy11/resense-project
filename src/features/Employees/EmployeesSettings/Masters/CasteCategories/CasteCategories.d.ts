export interface ICasteCategoriesComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  handleFormSubmit: (values: ICasteCategoriesPayload) => void;
  handleOnSearch?: (value: string) => void;
  casteCategoriesData?: ICasteCategoryResponse[];

  length?: number;
  currentPage: number;
  setCurrentPage: (number) => void;
  pageSize: number;
  setPageSize: (number) => void;
  handleTableChange: (pagination: { current?: number; pageSize?: number }) => void;
  handleOnSearch: (value: string) => void;

  handleFileUpload: (info: UploadChangeParam<UploadFile<File>>) => Promise<void>;
  handleBulkCreateSelectedStep: () => void;
  handleOnDownload: () => Promise<void>;
  handleBulkCreateCancel: () => void;
  bulkCasteCategoriesResponse: IBulkUploadResponse | null;
  toggleBulkCreateModal: () => void;
  handleOnImportSubmit: () => Promise<void>;
  isBulkCreateModalOpen: boolean;
  isBulkCreateStep1: boolean;
  handleOnDownloadReport: () => Promise<void>;
}

export interface ICasteCategoryAttributes {
  uid: string;
  name: string;
  is_deleteable: boolean;
  is_seeded: boolean;
  is_editable: boolean;
}

export interface ICasteCategoryResponse {
  id: string;
  type: string;
  attributes: ICasteCategoryAttributes;
}

export interface ICasteCategoryResponseData {
  success: boolean;
  error?: IErrorResponse;
  data: ICasteCategoryResponse;
  message: string;
}

export interface ICasteCategorySingleFetchData {
  success: boolean;
  error?: IErrorResponse;
  data: ICasteCategoryResponse;
  message: string;
}

export interface ICasteCategoryFetchResponseData {
  success: boolean;
  data: ICasteCategoryResponse[];
  message: string;
}

export interface IErrorResponse {
  status: number;
  data: Record<string, string[] | string>;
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
  handleFormSubmit: (values: ICasteCategoriesPayload) => void;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  title: string;
  initialValues?: ICasteCategoryAttributes;
  removeField?: (index: number) => void;
  addNewField?: () => void;
}

export interface ICasteCategory {
  name: string;
}

export interface ICasteCategoriesPayload {
  caste_categories: CasteCategory[];
}

export interface ICasteCategoriesDropdownData {
  success: boolean;
  data: { caste_category_list: IValueLabel[] };
  message: string;
}

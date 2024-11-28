export interface IMaritalStatusComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  handleFormSubmit: (values: IMaritalStatusPayload) => void;
  handleOnSearch?: (value: string) => void;
  maritalStatusData?: IMaritalStatusResponse[];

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
  bulkMaritalStatusResponse: IBulkUploadResponse | null;
  toggleBulkCreateModal: () => void;
  handleOnImportSubmit: () => Promise<void>;
  isBulkCreateModalOpen: boolean;
  isBulkCreateStep1: boolean;
  handleOnDownloadReport: () => Promise<void>;
}

export interface IMaritalStatusAttributes {
  uid: string;
  name: string;
  is_deleteable: boolean;
  is_seeded: boolean;
  is_editable: boolean;
}

export interface IMaritalStatusResponseData {
  success: boolean;
  error?: IErrorResponse;
  data: IMaritalStatusResponse;
  message: string;
}

export interface IMaritalStatusSingleFetchData {
  success: boolean;
  error?: IErrorResponse;
  data: IMaritalStatusResponse;
  message: string;
}

export interface IErrorResponse {
  status: number;
  data: Record<string, string[] | string>;
}

export interface IMaritalStatusResponse {
  id: string;
  type: string;
  attributes: IMaritalStatusAttributes;
}

export interface IMaritalStatusFetchData {
  success: boolean;
  data: IMaritalStatusResponse[];
  message: string;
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
  render?: (_: string, item: IMaritalStatusResponse) => JSX.Element | string | undefined;
}

export interface IMaritalStatusModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values: IMaritalStatusPayload) => void;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  title: string;
  initialValues?: IMaritalStatusAttributes;
  removeField?: (index: number) => void;
  addNewField?: () => void;
}

export interface IMaritalStatus {
  name: string;
}

export interface IMaritalStatusPayload {
  marital_status: MaritalStatus[];
}

export interface IMaritalStatusDropdownData {
  success: boolean;
  data: { marital_status_list: IValueLabel[] };
  message: string;
}

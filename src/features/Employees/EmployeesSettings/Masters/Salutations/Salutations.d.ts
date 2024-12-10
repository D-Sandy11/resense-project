export interface ISalutationsComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  removeField: (index: number) => void;
  addNewField: () => void;
  handleFormSubmit: (values: ISalutationsPayload) => void;
  handleOnSearch?: (value: string) => void;
  fetchSalutationsData?: ISalutationResponse[];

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
  bulkSalutationResponse: IBulkUploadResponse | null;
  toggleBulkCreateModal: () => void;
  handleOnImportSubmit: () => Promise<void>;
  isBulkCreateModalOpen: boolean;
  isBulkCreateStep1: boolean;
  handleOnDownloadReport: () => Promise<void>;
}

export interface ISalutationAttributes {
  uid: string;
  name: string;
  is_deleteable: boolean;
  is_seeded: boolean;
  is_editable: boolean;
}

export interface ISalutationResponse {
  id: string;
  type: string;
  attributes: ISalutationAttributes;
}

export interface ISalutationResponseData {
  success: boolean;
  error?: IErrorResponse;
  data: ISalutationAttributes;
  message: string;
}

export interface ISalutationsSingleFetchData {
  success: boolean;
  error?: IErrorResponse;
  data: ISalutationResponse;
  message: string;
}

export interface IErrorResponse {
  status: number;
  data: Record<string, string[] | string>;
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
  handleFormSubmit: (values: ISalutationsPayload) => void;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  title: string;
  initialValues?: ISalutationAttributes;
  removeField?: (index: number) => void;
  addNewField?: () => void;
}

export interface ISalutation {
  name: string;
}

export interface ISalutationsPayload {
  salutations: Salutation[];
}

export interface DataEntity {
  name: string;
  remark: string | null;
  is_remarked: boolean;
}

export interface IBulkUploadResponse {
  success: boolean;
  data?: DataEntity | null;
  can_import: boolean;
  message: string;
}

export interface IBulkCreatePreviewAndImportDataModal {
  tableColumns: IColumn[];
  handleBulkCreateSelectedStep: () => void;
  bulkEmployeeResponse: IBulkUploadResponse | undefined;
  handleFileUpload: (file: UploadChangeParam<UploadFile<File>>) => void;
}

interface ICustomPreviewAndImportDataModalBody {
  filteredColumns: IColumn[];
  data: IBulkUploadResponse;
  handleFileUpload: (file: UploadChangeParam<UploadFile<File>>) => void;
}

export interface IBulkCreateUploadAndInstructionsModal {
  handleOnDownload: () => Promise<void>;
  handleFileUpload: (info: UploadChangeParam<UploadFile<File>>) => Promise<void>;
}

export interface IValueLabel {
  value: string;
  label: string;
}

export interface ISalutationDropdownData {
  success: boolean;
  data: {
    salutation_list: IValueLabel[];
  };
  message: string;
}

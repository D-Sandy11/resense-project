export interface IReligionsComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  handleFormSubmit: (values: IReligionsPayload) => void;
  handleOnSearch?: (value: string) => void;
  religionsData?: IReligionResponse[];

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
  bulkReligionResponse: IBulkUploadResponse | null;
  toggleBulkCreateModal: () => void;
  handleOnImportSubmit: () => Promise<void>;
  isBulkCreateModalOpen: boolean;
  isBulkCreateStep1: boolean;
  handleOnDownloadReport: () => Promise<void>;
}

export interface IReligionAttributes {
  uid: string;
  name: string;
  is_deleteable: boolean;
  is_seeded: boolean;
  is_editable: boolean;
}

export interface IReligionResponseData {
  success: boolean;
  error?: IErrorResponse;
  data: IReligionResponse;
  message: string;
}

export interface IReligionsSingleFetchData {
  success: boolean;
  error?: IErrorResponse;
  data: IReligionResponse;
  message: string;
}

export interface IErrorResponse {
  status: number;
  data: Record<string, string[] | string>;
}

export interface IReligionFetchResponseData {
  success: boolean;
  data: IReligionResponse[];
  message: string;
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
  render?: (_: string, item: IReligionResponse) => JSX.Element | string | undefined;
}

export interface IReligionsModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values: IReligionsPayload) => void;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  title: string;
  initialValues?: IReligionAttributes;
  removeField?: (index: number) => void;
  addNewField?: () => void;
}

export interface IReligion {
  name: string;
}

export interface IReligionsPayload {
  religions: Religion[];
}

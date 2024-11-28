import { IValueLabel } from "../employee_masters";

export interface IMotherTonguesComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  removeField: (index: number) => void;
  addNewField: () => void;
  handleFormSubmit: (values: IMotherTonguesPayload) => void;
  handleOnSearch?: (value: string) => void;
  motherTonguesData?: IMotherTongueResponse[];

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
  bulkMotherTongueResponse: IBulkUploadResponse | null;
  toggleBulkCreateModal: () => void;
  handleOnImportSubmit: () => Promise<void>;
  isBulkCreateModalOpen: boolean;
  isBulkCreateStep1: boolean;
  handleOnDownloadReport: () => Promise<void>;
}

export interface IMotherTongueAttributes {
  uid: string;
  name: string;
  is_deleteable: boolean;
  is_seeded: boolean;
  is_editable: boolean;
}

export interface IMotherTongueResponse {
  id: string;
  type: string;
  attributes: IMotherTongueAttributes;
}

export interface IMotherTongueResponseData {
  success: boolean;
  error?: IErrorResponse;
  data: IMotherTongueResponse;
  message: string;
}

export interface IMotherTongueSingleFetchData {
  success: boolean;
  error?: IErrorResponse;
  data: IMotherTongueResponse;
  message: string;
}

export interface IMotherTongueFetchData {
  success: boolean;
  data: IMotherTongueResponse[];
  message: string;
}
export interface IErrorResponse {
  status: number;
  data: Record<string, string[] | string>;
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
  render?: (_: string, item: IMotherTongueResponse) => JSX.Element | string | undefined;
}

export interface IMotherTonguesModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values: IMotherTonguesPayload) => void;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  title: string;
  initialValues?: IMotherTongueAttributes;
  removeField?: (index: number) => void;
  addNewField?: () => void;
}

export interface IMotherTongue {
  name: string;
}

export interface IMotherTonguesPayload {
  mother_tongues: MotherTongue[];
}

export interface IMotherTonguesDropdownData {
  success: boolean;
  data: { mother_tongue_list: IValueLabel[] };
  message: string;
}

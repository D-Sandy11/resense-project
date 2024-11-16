export interface IErrorResponse {
  success: false;
  error: unknown;
  message: string;
}

export interface IGenderComponent {
  form: FormInstance;
  isModalOpen: boolean;
  dataSource: IGenderData[];
  toggleModalOpen: () => void;
  handleFormSubmit: (values: IGendersPayload) => void;
  handleOnCancel: () => void;
  handleOnSearch?: (value: string) => void;
  fetchGendersData: IGenderData[];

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

  bulkGenderResponse: IBulkUploadResponse | null;
  toggleBulkCreateModal: () => void;
  handleOnImportSubmit: () => Promise<void>;
  isBulkCreateModalOpen: boolean;
  isBulkCreateStep1: boolean;
  handleOnDownloadReport: () => Promise<void>;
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

export interface IGenderAttributes {
  uid: string;
  name: string;
  is_deleteable: boolean;
  is_seeded: boolean;
  is_editable: boolean;
}

export interface IGenderResponse {
  id: string;
  type: string;
  attributes: IGenderAttributes;
}

export interface IGenderResponseData {
  success: boolean;
  error?: IErrorResponse;
  data: IGenderAttributes;
  message: string;
}

export interface IGendersSingleFetchData {
  success: boolean;
  error?: IErrorResponse;
  data: IGenderResponse;
  message: string;
}

export interface IErrorResponse {
  status: number;
  data: Record<string, string[] | string>;
}

export interface IGenderFetchData {
  success: boolean;
  data: IGenderResponse[];
  message: string;
}

export interface IGenderActionPopoverContainer {
  item: IGenderResponse;
  actionList: IAction[];
}

export interface IGenderColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (__: string, item: IGenderResponse) => JSX.Element | string | undefined;
}

export interface IGendersModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values: IGendersPayload) => void;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  title: string;
  initialValues?: IGenderAttributes;
  removeField?: (index: number) => void;
  addNewField?: () => void;
}

export interface IGender {
  gender: string;
}

export interface IGendersPayload {
  org_gender: {
    genders: IGender[];
  };
}

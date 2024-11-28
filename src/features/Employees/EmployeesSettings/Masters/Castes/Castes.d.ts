export interface ICastesComponent {
  form: FormInstance;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  handleFormSubmit: (values: ICastesPayload) => void;
  handleOnSearch?: (value: string) => void;
  castesData?: ICasteResponse[];
  religionsValueLabelData?: IValueLabel[];

  length?: number;
  currentPage: number;
  setCurrentPage: (number) => void;
  pageSize: number;
  setPageSize: (number) => void;
  handleTableChange: (
    pagination: { current?: number; pageSize?: number },
    newFilters: Record<string, string[]>,
  ) => void;
  handleOnSearch: (value: string) => void;

  handleFileUpload: (info: UploadChangeParam<UploadFile<File>>) => Promise<void>;
  handleBulkCreateSelectedStep: () => void;
  handleOnDownload: () => Promise<void>;
  handleBulkCreateCancel: () => void;
  bulkCastesResponse: IBulkUploadResponse | null;
  toggleBulkCreateModal: () => void;
  handleOnImportSubmit: () => Promise<void>;
  isBulkCreateModalOpen: boolean;
  isBulkCreateStep1: boolean;
  handleOnDownloadReport: () => Promise<void>;
}

export interface ICasteAttributes {
  uid: string;
  name: string;
  is_deleteable: boolean;
  is_seeded: boolean;
  is_editable: boolean;
  religion_name: string;
  religion_uid: string;
}

export interface ICasteResponse {
  id: string;
  type: string;
  attributes: ICasteAttributes;
}

export interface ICasteListResponse {
  success: boolean;
  data: ICasteResponse[];
  message: string;
}

export interface ICasteResponseData {
  success: boolean;
  error?: IErrorResponse;
  data: ICasteResponseData;
  message: string;
}

export interface ICasteSingleFetchData {
  success: boolean;
  error?: IErrorResponse;
  data: ICasteResponse;
  message: string;
}

export interface IErrorResponse {
  status: number;
  data: Record<string, string[] | string>;
}

export interface ICastesActionPopoverContainer {
  item: ICasteResponse;
  actionList: IAction[];
}

export interface ICasteColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (_: string, item: ICasteResponse) => JSX.Element | string | undefined;
  filters?: { text: string; value: string }[];
  onFilter?: (value: boolean | Key, record: ICasteResponse) => boolean;
}

export interface ICastesModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values: ICastesPayload) => void;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  title: string;
  initialValues?: ICastesAttributes;
  religionsValueLabelData: IValueLabel[];
}

export interface ICaste {
  name: string;
  religion_uid: string;
}

export interface ICastesPayload {
  castes: ICaste[];
}

export interface IValueLabel {
  value: string;
  label: string;
}

export interface IReligionData {
  success: boolean;
  data: { religion_list: IValueLabel[] };
  message: string;
}

export interface ICastesDropdownData {
  success: boolean;
  data: { caste_list: IValueLabel[] };
  message: string;
}

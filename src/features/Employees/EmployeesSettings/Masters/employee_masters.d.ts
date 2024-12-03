// Common Props for all employee masters
export interface IFetchEmployeeRequest {
  uid: item.uid;
}

export interface IErrorResponse {
  success: false;
  error: unknown;
  message: string;
}

// Gender Props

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

export interface IGenderType {
  gender: string;
}

interface IGenderData {
  id: string;
  type: string;
  attributes: IGenderAttributes;
}

interface IGenderAttributes {
  gender: string;
  uid: string;
  is_editable: boolean;
  is_deleteable: boolean;
}

export interface IGenderResponse {
  success: boolean;
  data: IGenderData[];
  message: string;
}

export interface IShowGenderResponse {
  success: boolean;
  data: IGenderData;
  message: string;
}

export interface IGenderModalProps {
  form: FormInstance;
  formName: string;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  title: string;
  handleFormSubmit: (values: IGendersPayload) => void;
  initialValues?;
}

export interface IActionPopoverContainerGenderProps {
  item: IGenderData;
}

export interface IGenderColumn {
  title: string;
  dataIndex?: string | string[];
  key: string;
  render?: (text: string, item: IGenderData) => JSX.Element;
}

export interface IGendersPayload {
  genders: Gender[];
}

export type ApiGendertResponse = IGenderResponse | IErrorResponse;

// Designation Props

export interface IDesignationModalBody {
  form: FormInstance;
  formName: string;
  title: string;
  handleFormSubmit: (values: IDesignationPayload) => void;
  isEditAction?: boolean;
  isDeleteAction?: boolean;
  initialValues?: IDesignationAttributes;
}

export interface IDesignationProps {
  form: FormInstance;
  data: IDataType[];
  isModalOpen: boolean;
  dataSource: IDesignationData[];
  toggleModalOpen: () => void;
  handleFormSubmit: (values: IDesignationPayload) => void;
  isLoading: boolean;
  isReordering: boolean;
  handleRowReorder: (IDataType) => void;
  handleReorderButtonClick: () => void;
  handleDoneButtonClick: () => void;
  handleCancelButtonClick: () => void;
  handleOnCancel: () => void;

  fetchDesignationsData: IDesignationData[];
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

  bulkDesignationResponse: IBulkUploadResponse | null;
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

export interface IDesignationPayload {
  designations: IDesingationToBeSent[];
}

export interface IDesingationToBeSent {
  designation: string;
}

export interface IDesignationType {
  designation: string;
}
export interface IDesignation {
  designation: IDesignationType;
}
interface IDesignationReOrder {
  designation: {
    uids: string[];
  };
}

interface IDesignationAttributes {
  uid: string;
  designation: string;
  order: number | null;
  created_by: string;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
  is_deleteable: boolean;
  is_editable: boolean;
}

interface IDesignationData {
  id: string;
  type: string;
  attributes: DesignationAttributes;
}

export interface IDesignationResponse {
  success: boolean;
  data: DesignationData;
  message: string;
}

export interface IDesignationColumn {
  title: string;
  dataIndex?: string | string[];
  key: string;
  render?: (text: string, item: IDesignationData) => JSX.Element;
}

export interface IDataType {
  [key: string]: UniqueIdentifier;
  designation: string;
}

export interface IActionPopoverContainerDesignationProps {
  item: IDesignationData;
}

export type ApiDesignationtResponse = IDesignationResponse | IErrorResponse;

interface ICommonType {
  // Common properties shared by all types
  id: string;
  type: string;
}

export interface IAppointmentTypePayload {
  appointment_type: {
    appointment_types: IAppointmentType[];
  };
}

export interface IAppointmentType {
  appt_type: string;
}

interface IAppointmentAttributes {
  appt_type: string;
  uid: string;
  is: boolean;
  is_editable: boolean;
  is_deleteable: boolean;
}

interface IAppointmentData {
  id: string;
  type: string;
  attributes: IAppointmentAttributes;
}

export interface IAppointmentTypeComponent {
  form: FormInstance;
  isModalOpen: boolean;
  dataSource: IAppointmentData[];
  toggleModalOpen: () => void;
  handleFormSubmit: (values: { appointment_types: IAppointmentType[] }) => Promise<void>;
  isLoading: boolean;
  handleOnCancel: () => void;

  fetchAppointmentData: IAppointmentData[];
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

  bulkAppointmentTypeResponse: IBulkUploadResponse | null;
  toggleBulkCreateModal: () => void;
  handleOnImportSubmit: () => Promise<void>;
  isBulkCreateModalOpen: boolean;
  isBulkCreateStep1: boolean;
  handleOnDownloadReport: () => Promise<void>;
}

export interface IAppointmentModalBody {
  handleFormSubmit: (values: { appointment_types: IAppointmentType[] }) => Promise<void>;
  form: FormInstance;
  formName: string;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  title: string;
  initialValues?: IAppointmentAttributes;
}

export interface IAppointmentColumnData {
  id: string;
  type: string;
  attributes: {
    appt_type: string;
    uid: string;
    is_removable: boolean;
  };
}

export interface IAppointmentResponse {
  success: boolean;
  data: IAppointmentData[];
  message: string;
}

export interface IShowAppointmentResponse {
  success: boolean;
  data: IAppointmentData;
  message: string;
}

export type ApiAppointmentResponse = IAppointmentResponse | IErrorResponse;

export interface IActionPopoverContainerAppointmentProps {
  item: IAppointmentData;
}

export interface IAppointmentColumn {
  title: string;
  dataIndex?: string | string[];
  key: string;
  render?: (text: string, item: IAppointmentData) => JSX.Element;
}

interface IConfirmDeleteModal {
  value: string;
  type: string;
}

export interface IErrorResponse {
  status: number;
  data: Record<string, string[] | string>;
}

export interface IValueLabel {
  value: string;
  label: string;
}

export interface IGenderDropdownData {
  success: boolean;
  data: {
    gender_list: IValueLabel[];
  };
  message: string;
}

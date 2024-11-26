import { FormInstance } from "antd";

export interface IFetchCourseMasterRequest {
  uid: string | undefined;
}

export interface ICourseCategoryType {
  name: string | undefined;
  subfaculty_key: string | undefined;
  uid?: string;
  is_deletable?: boolean;
}

export interface ICourseCategoriesPayload {
  course_categories: ICourseCategoryToBeSent[];
}

export interface ICourseCategoryToBeSent {
  name: string;
}

export interface ICourseCategoryAttributes {
  name: string;
  uid: string;
  subfaculty_key: string;
  is_deletable: boolean;
}

export interface ICourseCategoryData {
  id: string;
  type: string;
  attributes: ICourseCategoryAttributes;
}

export interface ICourseCategoryResponse {
  success: boolean;
  data: ICourseCategoryData[];
  sub_faculties: ISubFaculty[];
  message: string;
}

export interface IShowCourseCategoryResponse {
  success: boolean;
  data: ICourseCategoryData;
  message: string;
}

export interface IActionPopoverContainerCourseCategoryProps {
  item: ICourseCategoryData;
}

export type IApiCourseCategoryResponse = ICourseCategoryResponse;

export interface ISubFaculty {
  value: string;
  label: string;
}

export interface IFetchSubFacultyRequest {
  subfaculty_key?: item.subfaculty_key;
}

interface ICourseCategoryModalBody {
  formName: string;
  form: FormInstance;
  handleFormSubmit: (values: ICourseCategoriesPayload) => void;
  selectedSubFacultyValue?: string;
  selectedSubFacultyLabel?: string;
  initialValues?: ICourseCategoryType;
  isEditAction?: boolean;
  isDeleteAction?: boolean;
  subFaculties?: IValueLabel[];
}

interface ICourseCatgoriesComponentProps {
  form: FormInstance;
  isModalOpen: boolean;
  sub_faculties: ISubFaculty[];
  dataSource: ICourseCategoryData[];
  toggleModalOpen: () => void;
  handleFormSubmit: (values: ICourseCategoriesPayload) => void;
  handleOnCancel: () => void;
  handleSubfacultyChange: (value: string, option: ISubFaculty) => void;
  selectedSubFacultyLabel: string;
  selectedSubFacultyValue: string;
  handleOnDownload: () => Promise<void>;

  fetchCourseCategoriesData?: IElectiveSpecializationData[];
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
  bulkCourseCategoryResponse: IBulkUploadResponse | null;
  toggleBulkCreateModal: () => void;
  handleOnImportSubmit: () => Promise<void>;
  isBulkCreateModalOpen: boolean;
  isBulkCreateStep1: boolean;
  handleOnDownloadReport: () => Promise<void>;
}

export interface ICourseCategoryRequest {
  id: string;
  data: ICourseCategoriesPayload;
}

export interface IElectiveSpecializationType {
  name: string;
  subfaculty_key: string;
  uid?: string;
  is_deletable?: boolean;
}

export interface IElectiveSpecialization {
  elective_specialization: IElectiveSpecializationType;
}

export interface IElectiveSpecializationAttributes {
  name: string;
  uid: string;
  subfaculty_key: string;
  is_deletable: boolean;
}

export interface IElectiveSpecializationData {
  id: string;
  type: string;
  attributes: IElectiveSpecializationAttributes;
}

export interface IElectiveSpecializationResponse {
  success: boolean;
  data: IElectiveSpecializationData[];
  sub_faculties: ISubFaculty[];
  message: string;
}

export interface IShowElectiveSpecializationResponse {
  success: boolean;
  data: IElectiveSpecializationData;
  message: string;
}

export interface IActionPopoverContainerElectiveSpecializationProps {
  item: IElectiveSpecializationData;
}

export type IApiElectiveSpecializationResponse = IElectiveSpecializationResponse;

export interface IValueLabel {
  value: string;
  label: string;
}

export interface IElectiveSpecializationModalBody {
  form: FormInstance;
  formName: string;
  isDeleteAction?: boolean;
  isEditAction?: boolean;
  handleFormSubmit: (values: IElectiveSpecializationPayload) => void;
  initialValues?: IElectiveSpecializationType;
  sub_faculties?: IValueLabel[];
}

export interface IElectiveSpecializationPayload {
  elective_specializations: IElectiveSpecializationToBeSent[];
}

export interface IElectiveSpecializationToBeSent {
  name: string;
}

export interface IElectiveSpecializationComponentProps {
  form: FormInstance;
  isModalOpen: boolean;
  sub_faculties: ISubFaculty[];
  dataSource: IElectiveSpecializationData[];
  toggleModalOpen: () => void;
  handleFormSubmit: (values: IElectiveSpecializationPayload) => void;
  handleOnCancel: () => void;
  handleSubfacultyChange: (value: string, option: ISubFaculty) => void;
  selectedSubFacultyLabel: string;
  selectedSubFacultyValue: string;

  fetchElectiveSpecializationsData?: IElectiveSpecializationData[];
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
  bulkElectiveSpecializationResponse: IBulkUploadResponse | null;
  toggleBulkCreateModal: () => void;
  handleOnImportSubmit: () => Promise<void>;
  isBulkCreateModalOpen: boolean;
  isBulkCreateStep1: boolean;
  handleOnDownloadReport: () => Promise<void>;
}

export interface IElectiveSpecializationRequest {
  id: string;
  data: IElectiveSpecializationPayload;
}

export interface IResultToolTypeType {
  name: string | undefined;
  uid?: string | undefined;
  is_deletable?: boolean;
}

export interface IResultToolTypeAttributes {
  name: string;
  uid: string;
  is_deletable: boolean;
}

export interface IResultToolTypeData {
  id: string;
  type: string;
  attributes: IResultToolTypeAttributes;
}

export interface IResultToolTypeResponse {
  success: boolean;
  data: IResultToolTypeData[];
  message: string;
}

export interface IShowResultToolTypeResponse {
  success: boolean;
  data: IResultToolTypeData;
  message: string;
}

export interface IActionPopoverContainerResultToolTypeProps {
  item: IResultToolTypeData;
}

export type IApiResultToolTypeResponse = IResultToolTypeResponse;

export interface IResultToolTypeModalBody {
  formName: string;
  isDeleteAction: boolean;
  form: FormInstance;
  handleFormSubmit: (values: IResultToolTypePayload) => Promise<void>;
  initialValues?: IResultToolTypeType;
  isEditAction?: boolean;
}

export interface IResultToolTypeComponentProps {
  form: FormInstance;
  isModalOpen: boolean;
  dataSource: IResultToolTypeData[];
  toggleModalOpen: () => void;
  handleFormSubmit: (values: IResultToolTypePayload) => Promise<void>;
  handleOnCancel: () => void;
  handleOnDownload: () => Promise<void>;

  fetchFinalResultToolTypesData?: IResultToolTypeData[];
  length?: number;
  currentPage: number;
  setCurrentPage: (number) => void;
  pageSize: number;
  setPageSize: (number) => void;
  handleTableChange: (pagination: { current?: number; pageSize?: number }) => void;
  handleOnSearch: (value: string) => void;
  handleFileUpload: (info: UploadChangeParam<UploadFile<File>>) => Promise<void>;
  handleBulkCreateSelectedStep: () => void;
  handleOnDownload: () => void;
  handleBulkCreateCancel: () => void;
  bulkFinalResultToolTypeResponse: IBulkUploadResponse | null;
  toggleBulkCreateModal: () => void;
  handleOnImportSubmit: () => Promise<void>;
  isBulkCreateModalOpen: boolean;
  isBulkCreateStep1: boolean;
  handleOnDownloadReport: () => Promise<void>;
}

export interface IBulkUploadResponse {
  success: boolean;
  data: BulkUploadEmployeeData[];
  can_import: boolean;
  message: string;
}

export interface IErrorResponse {
  status: number;
  data: Record<string, string[] | string>;
}

export interface IResultToolTypeRequest {
  id: string | undefined;
  data: IResultToolTypePayload;
}

export interface IDownloadRequest {
  subfaculty_key: string;
}

interface IDownloadReportResponse {
  success: boolean;
  data: [];
  message?: string;
  file_path: string;
  file_name: string;
}

export interface ICourseCategoryColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (_: string, record: ICourseCategoryData) => JSX.Element;
}

export interface IElectiveSpecializationColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (_: string, record: IElectiveSpecializationData) => JSX.Element;
}

export interface IResultToolTypeColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (_: string, record: IResultToolTypeData) => JSX.Element;
}

export interface IResultToolTypePayload {
  final_result_tool_types: IResultToolType[];
}

export interface IResultToolType {
  name: string;
}

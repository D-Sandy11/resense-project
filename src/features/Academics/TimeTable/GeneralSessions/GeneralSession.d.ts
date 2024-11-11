import { FormInstance } from "antd";

import { UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

import { IResponseData, IBulkUploadResponse } from "../GeneralSession";

export interface IGeneralSessionColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (_: string, record: IResponseData) => JSX.Element;
}
interface IGeneralSessionsComponentProps {
  form: FormInstance;
  data: IResponseData[];
  handleOnSearch: (value: string) => void;
  toggleModal: () => void;
  isModalOpen: boolean;
  handleOnDownloadReport: () => void;
  setCurrentPage: (page: number) => void;
  setPageSize: (size: number) => void;
  handleTableChange: (pagination: { current: number; pageSize: number }, filters: Record<string, string[]>) => void;
  handleFormSubmit: (values: { name: string }) => void;
  handleOnCancel: () => void;
  isLoading: boolean;
  totalRecords: number;
  pageSize: number;
  isBulkCreateModalOpen: boolean;
  handleOnImportSubmit: () => void;
  toggleBulkCreateModal: () => void;
  bulkEmployeeResponse: IBulkUploadResponse | null;
  handleBulkCreateCancel: () => void;
  isBulkCreateStep1: boolean;
  handleOnDownload: () => void;
  handleFileUpload: (info: UploadChangeParam<UploadFile<File>>) => void;
  handleBulkCreateSelectedStep: () => void;
  menuData: MenuProps;
}

export interface IMinorQualificationTitleDeleteUpdateResponse {
  success: boolean;
  data: IMinorQualificationAttributes;
  message: string;
}

export interface IGeneralSessionModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values) => void;
}

export interface IFormValues {
  [key: string]: string;
}

export interface IQualificationTitle {
  uid: string;
  title: string;
}

export interface ICourseCategoryType {
  name: string | undefined;
}

export interface ICourseCategoryModalBody {
  formName: string;
  isDeleteAction: boolean;
  form: FormInstance;
  handleFormSubmit: (values: ICourseCategoryType) => void;
  initialValues: ICourseCategoryType | undefined;
}

export interface IActionPopoverContainerCourseCategoryProps {
  item: IResponseData;
}

export interface ICourseCategoryType {
  name: string | undefined;
}

export interface ICourseCategory {
  general_sessions: ICourseCategoryType;
}

interface IDownloadReportResponse {
  success: boolean;
  data: [];
  message?: string;
  file_path: string;
  file_name: string;
}

export interface IDataEntity {
  name: string;
  remark?: string[] | null;
  is_remarked: boolean;
}

export interface IAttributes {
  name: string;
  uid: string;
  org_uid?: string;
}

interface IResponseData {
  id: string;
  type: string;
  attributes: IAttributes;
}

export interface IGeneralSessionResponse {
  success: boolean;
  message: string;
  data: IResponseData[] | IResponseData;
}

interface IGeneralSessionCreateRequest {
  general_sessions: {
    name: string;
  };
}
export interface IDataEntity {
  name: string;
  remark: string | null;
  is_remarked: boolean;
}

export interface IBulkUploadResponse {
  success: boolean;
  data?: IDataEntity | null;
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
  handleOnDownload: () => void;
  handleFileUpload: (file: UploadChangeParam<UploadFile<File>>) => void;
}

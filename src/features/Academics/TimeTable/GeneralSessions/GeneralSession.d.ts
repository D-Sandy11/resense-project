export interface ICourseCategoryColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (_: string, record: ICourseCategoryData) => JSX.Element;
}

export interface ICourseCategoryData {
  id: string;
  type: string;
  attributes: ICourseCategoryAttributes;
}

import { FormInstance } from "antd";

export interface IMinorQualificationTitlesColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  width?: number;
  render?: (_: string, record: IMinorQualificationAttributes) => JSX.Element | string | undefined;
}

interface IMinorQualificationTitleAttributes {
  uid: string;
  org_uid: string;
  title: string;
  is_deleteable: boolean;
}

export interface IMinorQualificationAttributes {
  id: string;
  type: string;
  attributes: IMinorQualificationTitleAttributes;
}

// Interface for a single Minor Qualification Title response (show single)
interface IMinorQualificationTitleSingleResponse {
  success: boolean;
  data: IMinorQualificationAttributes;
  message: string;
}

interface IMinorQualificationTitleSingleResponse {
  success: boolean;
  data: {
    id: string;
    type: string;
    attributes: IMinorQualificationTitleAttributes;
  };
  message: string;
}

export interface IMinorQualificationTitleMultipleResponse {
  success: boolean;
  data: IMinorQualificationAttributes[];
  message: string;
}

// Interface for creating or updating a Minor Qualification Title

export interface IMinorQualificationTitleDeleteUpdateResponse {
  success: boolean;
  data: IMinorQualificationAttributes;
  message: string;
}

export interface IMinorQualificationTitleBody {
  toggleModalOpen: () => void;
  handleOnDownload?: () => void;
  handleOnCancel: () => void;
  form: FormInstance;
  isModalOpen: boolean;

  qualificationList: IMinorQualificationList[];
  handleAddQualification: () => void;
  handleEditQualification: (
    uid: string,
    updatedFields: {
      title?: string;
    },
  ) => void;
  handleRemoveQualification: (uid: string) => void;
  handleFormSubmit: (values) => void;
  minorQualificationTitles: IMinorQualificationAttributes[];
}

export interface IMinorQualificationTitleModalBody {
  form: FormInstance;
  formName: string;
  handleFormSubmit: (values) => void;
}

export interface IMinorQualificationList {
  uid: string;
  title: string;
}

export interface IFormValues {
  [key: string]: string;
}

// Interface for creating or updating a Minor Qualification Title
export interface ICreateMinorQualificationTitle {
  minor_qualification_title: {
    minor_qualification_titles: {
      title: string;
    }[];
  };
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
  item: ICourseCategoryData;
}

export interface ICourseCategoryType {
  name: string | undefined;
}

export interface ICourseCategory {
  general_sessions: ICourseCategoryType | undefined;
}

interface IDownloadReportResponse {
  success: boolean;
  data: [];
  message?: string;
  file_path: string;
  file_name: string;
}

export interface DataEntity {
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
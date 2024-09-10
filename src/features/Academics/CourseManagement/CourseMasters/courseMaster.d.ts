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

export interface ICourseCategory {
  course_category: ICourseCategoryType | undefined;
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
  isDeleteAction: boolean;
  form: FormInstance;
  handleFormSubmit: (values: ICourseCategoryType) => void;
  selectedSubFacultyValue?: string;
  selectedSubFacultyLabel?: string;
  initialValues: ICourseCategoryType | undefined;
}

interface ICourseCatgoriesComponentProps {
  form: FormInstance;
  isModalOpen: boolean;
  sub_faculties: ISubFaculty[];
  dataSource: ICourseCategoryData[];
  toggleModalOpen: () => void;
  handleFormSubmit: () => void;
  handleOnCancel: () => void;
  handleSubfacultyChange: (value: string, option: ISubFaculty) => void;
  selectedSubFacultyLabel: string;
  selectedSubFacultyValue: string;
  handleOnDownload: () => void;
}

export interface ICourseCategoryRequest {
  id: string;
  data: ICourseCategory;
}

export interface IElectiveSpecializationType {
  name: string | undefined;
  subfaculty_key: string | undefined;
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

export interface IResultToolTypeType {
  name: string | undefined;
  uid?: string | undefined;
  is_deletable?: boolean;
}

export interface IElectiveSpecializationModalBody {
  formName: string;
  isDeleteAction: boolean;
  form: FormInstance;
  handleFormSubmit: (values: IElectiveSpecializationType) => void;
  selectedSubFacultyValue?: string;
  selectedSubFacultyLabel?: string;
  initialValues: IElectiveSpecializationType | undefined;
}

export interface IElectiveSpecializationComponentProps {
  form: FormInstance;
  isModalOpen: boolean;
  sub_faculties: ISubFaculty[];
  dataSource: IElectiveSpecializationData[];
  toggleModalOpen: () => void;
  handleFormSubmit: () => void;
  handleOnCancel: () => void;
  handleSubfacultyChange: (value: string, option: ISubFaculty) => void;
  selectedSubFacultyLabel: string;
  selectedSubFacultyValue: string;
  handleOnDownload: () => void;
}

export interface IElectiveSpecializationRequest {
  id: string;
  data: ElectiveSpecialization;
}

export interface IResultToolType {
  tool_types: IResultToolTypeType;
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
  handleFormSubmit: (values: IResultToolTypeType) => void;
  initialValues: IResultToolTypeType;
}

export interface IResultToolTypeComponentProps {
  form: FormInstance;
  isModalOpen: boolean;
  dataSource: IResultToolTypeData[];
  toggleModalOpen: () => void;
  handleFormSubmit: () => void;
  handleOnCancel: () => void;
  handleOnDownload: () => void;
}

export interface IResultToolTypeRequest {
  id: string | undefined;
  data: ResultToolType;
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

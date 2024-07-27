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

export type ApiCourseCategoryResponse = ICourseCategoryResponse;

export interface ISubFaculty {
  value: string;
  label: string;
}

export interface IFetchSubFacultyRequest {
  subfaculty_key?: item.subfaculty_key;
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

export type ApiElectiveSpecializationResponse = IElectiveSpecializationResponse;
export interface IResultToolTypeType {
  name: string | undefined;
  uid?: string | undefined;
  is_deletable?: boolean;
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
  attributes: IResultToolTypeType;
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

export type ApiResultToolTypeResponse = IResultToolTypeResponse;

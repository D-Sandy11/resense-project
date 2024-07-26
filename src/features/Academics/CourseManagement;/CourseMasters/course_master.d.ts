export interface IFetchCourseMasterRequest {
  uid: string;
}

export interface ICourseCategoryType {
  name: string;
  subfaculty_key: string;
  uid?: string;
  is_deletable?: boolean;
}

export interface ICourseCategory {
  course_category: ICourseCategoryType;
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

export type ApiElectiveSpecializationResponse = IElectiveSpecializationResponse;

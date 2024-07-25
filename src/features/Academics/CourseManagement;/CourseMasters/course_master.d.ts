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

export interface IErrorResponse {
  success: false;
  error: unknown;
  message: string;
}

export type ApiCourseCategoryResponse = ICourseCategoryResponse;

export interface ISubFaculty {
  value: string;
  label: string;
}

export interface IFetchSubFacultyRequest {
  subfaculty_key?: item.subfaculty_key;
}

// Created this file to avoid custom table implementations
import { ILabelValueProps } from "../Campuses/campuses";

export interface IDepartmentColumn {
  departmentName: string;
  departmentCode: string;
  eduLevel: string;
  facultyOfStudy: string;
  subFacultyOfStudy: string;
  commencementYear: string;
  has_employee: boolean;
  has_program: boolean;
}

export interface INonAcaDemicDepartmentColumn {
  departmentName: string;
}

export interface IDetails {
  showPrefix: boolean;
  departmentName: string;
  departmentCode: string;
  eduLevel: string;
  facultyOfStudy: string;
  subFacultyOfStudy: string[];
  commencementYear: string;
  eduUnit: string;
  selectedClubbedVal?: string;
  deptCodePreFix?: string;
  is_this_first_year_ug_department: boolean;
  run_programs_under_department: boolean;
}

export interface IEditDetails {
  name?: string;
  code?: string;
  edu_levels?: string;
  subfaculty_of_study?: string[];
  faculty_of_study_uid?: string;
  faculty_of_study?: string;
  commencement_year?: string;
  closure_year?: string | null;
  eduUnit?: string;
  deptCodePreFix?: string;
  showPrefix: boolean;
  departmentCode: string;
  run_programs_under_department: boolean;
  is_this_first_year_ug_department: boolean;
  is_code_prefixed_with_edu_unit: boolean;
}

export interface IEducationalUnitOption extends DefaultOptionType {
  label: string;
  value: string;
  code?: string;
  type?: string;
}

export interface ICreateAcademicModal {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  values: IDetails;
  errors: FormikErrors<IDetails>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  touched: FormikTouched<IDetails>;
  dropdownData?: IDropdownData;
  eduLevelData: IOption[];
  commencementYearData: IOption[];
  educationalUnitData: IOption[];
  facultyData: IOption[];
  subFacultyData: IOption[];
  handleFacultyChange: (faculty: string) => void;
  handleEduLevelChange: (eduLevel: string) => void;
  activeView: string;
  organisationType: string;
  onEduUnitChanged: (option: IEducationalUnitOption) => void;
  selectedClubbedVal: string;
  handleShowPrefix: (e: boolean) => void;
  handleRunProgram: (e: string) => void;
  handleFirstYearUGDepartmentChanged: (e: string) => void;
  isOptionTypeUniversity: boolean;
}

export interface IEditAcademicModal {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  values: IEditDetails;
  errors: FormikErrors<IEditDetails>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  touched: FormikTouched<IEditDetails>;
  departmentData: IEditDepartmentAttributes;
  eduLevelData?: IOption[];
  commencementYearData?: IOption[];
  educationalUnitData?: IOption[];
  facultyData?: IOption[];
  subFacultyData?: IOption[];
  handleFacultyChange: (faculty: string) => void;
  handleEduLevelChange: (eduLevel: string) => void;
  selectedAction: string;
  organisationType: string;
  onEduUnitChanged: (option: IEducationalUnitOption) => void;
  selectedClubbedVal: string;
  closureYearDropdownValues: ILabelValueProps[];
  handleShowPrefix: (e: boolean) => void;
  handleRunProgram: (e: string) => void;
  handleFirstYearUGDepartmentChanged: (e: string) => void;
  isOptionTypeUniversity: boolean;
}

export type IUpdateAdminRequest =
  | {
      params: {
        user: {
          name?: string;
          action_params: string;
        };
      };
      uid: string;
    }
  | undefined;

export interface IModalConfig {
  [key: string]: {
    title: string;
    primaryButtonText: string;
    primaryButtonType: "Primary" | "danger";
  };
}

export interface IFormValues {
  name: string;
  email: string;
  invitationCheckbox?: boolean;
}

export interface IUpdateAdminResponse {
  data?: {
    data: IAdminItem;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

export interface IFetchDepartmentListRequest {
  filter: {
    org_uid: string;
  };
}

interface IDepartmentAttributes {
  uid: string;
  edu_unit_uid: string | null;
  name: string;
  code: string;
  subfaculty_of_study: string[];
  faculty_of_study_uid: string;
  is_seeded: boolean;
  type: string; // Can be "academic" or other types
  commencement_year: string;
  status: string; // Can be "active" or "closed"
  closure_year: string | null;
  faculty_of_study: string;
  edu_unit_name: string | null;
  edu_levels: string[];
  type?: string;
  status?: string;
  has_employee: boolean;
  has_program: boolean;
  eduUnit?: string;
  closureYear?: string;
  deptCodePreFix?: string;
  departmentCode: string;
  showPrefix: boolean;
  run_programs_under_department: boolean;
  is_this_first_year_ug_department: boolean;
  is_code_prefixed_with_edu_unit?: boolean;
}

interface IEditDepartmentAttributes {
  data?: {
    attributes?: {
      uid: string;
      edu_unit_uid: string | null;
      name: string;
      code: string;
      subfaculty_of_study: string[];
      faculty_of_study_uid: string;
      is_seeded: boolean;
      type: string; // Can be "academic" or other types
      commencement_year: string;
      status: string; // Can be "active" or "closed"
      closure_year: string | null;
      faculty_of_study: string;
      edu_unit_name: string | null;
      edu_levels: string[];
      type?: string;
      status?: string;
      has_employee: boolean;
      has_program: boolean;
      eduUnit: string;
      closureYear?: string;
    };
  };
}

export interface IDepartment {
  id?: string;
  type?: string;
  attributes: IDepartmentAttributes;
}

export interface IOption {
  value: string;
  label: string;
}

interface IEducationLevel {
  value: string;
  label: string;
  commencement_years: IOption[];
}

interface IFaculty {
  value: string;
  label: string;
  sub_faculty: IOption[];
}

// Main response data type
export interface IDropdownData {
  educational_unit_list: IOption[];
  edu_level: IEducationLevel[];
  faculty: IFaculty[];
}

// Complete response type
export interface IDropdownApiResponse {
  success: boolean;
  data: IDropdownData;
  message: string;
}

export interface IDepartmentComponent {
  toggleCreateAcademicDept: () => void;
  isCreateAcademicModalOpen: boolean;
  handleOnCancel: () => void;
  formik: FormikProps<FormValues>;
  isLoading: boolean;
  filteredDepartments: IDepartment[];
  dropdownData?: IDropdownData;
  eduLevelData: IOption[];
  commencementYearData: IOption[];
  educationalUnitData: IOption[];
  facultyData: IOption[];
  subFacultyData: IOption[];
  handleFacultyChange: (faculty: string) => void;
  handleEduLevelChange: (eduLevel: string) => void;
  activeView: string;
  setActiveView: (activeView: string) => void;
  organisationType: string;
  onEduUnitChanged: (option: IEducationalUnitOption) => void;
  selectedClubbedVal: string;
  handleOnSearch: (value: string) => void;
  handleShowPrefix: (e: boolean) => void;
  handleRunProgram: (e: string) => void;
  handleFirstYearUGDepartmentChanged: (e: string) => void;
  isOptionTypeUniversity: boolean;
}

interface IRequestDepartment {
  name?: string;
  code?: string;
  edu_unit_uid?: string;
  faculty_of_study_uid?: string;
  subfaculty_of_study?: string[];
  edu_levels?: string[];
  commencement_year?: string;
  deptCodePreFix?: string;
  is_this_first_year_ug_department: boolean;
  run_programs_under_department: boolean;
  is_code_prefixed_with_edu_unit: boolean;
  type?: string;
  status?: string;
  closure_year?: string;
}

export interface IUpdateDepartment {
  name?: string;
  code?: string;
  edu_unit_uid?: string;
  faculty_of_study_uid?: string;
  subfaculty_of_study?: string[];
  edu_levels?: string[];
  commencement_year?: string;
  type?: string;
  status?: string;
  closure_year?: string;
}

export interface ICreateNewDepartmentRequest {
  department: IRequestDepartment;
}

export interface IFetchDepartmentDetailsRequest {
  uid: string;
}

export interface IUpdateDepartmentRequest {
  payload: { department?: IUpdateDepartment };
  uid: string;
}

export interface ISubFacultyListResponse {
  success: boolean;
  data: { sub_faculties: IOption[]; edu_levels: IOption[] };
  message: string;
}

export interface ISubFacultyAttributesData {
  subFaculty?: string;
}

export interface ISubFacultyAttributes {
  id?: string;
  attributes?: ISubFacultyAttributesData;
}

export interface IFetchDepartmentsResponce {
  data?: {
    data: IDepartment[];
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

export interface IFetchDepartmentsResponce1 {
  data?: {
    data: IDepartment[];
    message: string;
    success: boolean;
  } | void;
}

export interface IEduLevel {
  value: string;
  label: string;
  commencement_years: { value: string; label: string }[];
}

export interface IFaculty {
  value: string;
  label: string;
  sub_faculty: { value: string; label: string }[];
}

export interface IDropdownDataResponse {
  data: {
    edu_level: IEduLevel[];
    faculty: IFaculty[];
    educational_unit_list: { value: string; label: string }[];
  };
}

export interface IHandleEditApiResponse {
  data?: ResponseData;
  message?: string;
}

interface IResponseData {
  success: boolean;
  data: IDepartmentData;
}

interface IDepartmentData {
  id: string;
  type: string;
  attributes: IDepartmentAttributes;
}

interface IDepartmentAttributes {
  uid?: string;
  edu_unit_uid?: string;
  name?: string;
  code?: string;
  subfaculty_of_study?: string[];
  faculty_of_study_uid?: string;
  is_seeded?: boolean;
  type?: string;
  commencement_year?: string;
  status?: string;
  closure_year?: string | null;
  has_employee?: boolean;
  has_program?: boolean;
  faculty_of_study?: string;
  edu_unit_name?: string;
  edu_levels?: string[];
  is_closable?: boolean;
}

export interface ICreateDepartmentValues {
  departmentName?: string;
  departmentCode?: string;
  eduLevel?: string;
  facultyOfStudy?: string;
  subFacultyOfStudy?: string[];
  commencementYear?: string;
  eduUnit?: string;
  deptCodePreFix: string;
  showPrefix: boolean;
  run_programs_under_department: boolean;
  is_this_first_year_ug_department: boolean;
  is_code_prefixed_with_edu_unit: boolean;
}

export interface IDepartmentBodyProps {
  formik: FormikProps<FormValues>;
  selectedAction: string | undefined;
  item: IDepartment;
  departmentData: IEditDepartmentAttributes;
  eduLevelData: IOption[];
  commencementYearData: IOption[];
  facultyData: IOption[];
  subFacultyData: IOption[];
  handleFacultyChange: (faculty: string) => void;
  handleEduLevelChange: (eduLevel: string) => void;
  educationalUnitData: IOption[];
  organisationType: string;
  onEduUnitChanged: (option: IEducationalUnitOption) => void;
  selectedClubbedVal: string;
  closureYearDropdownValues: ILabelValueProps[];
  handleShowPrefix: (e: boolean) => void;
  handleRunProgram: (e: string) => void;
  handleFirstYearUGDepartmentChanged: (e: string) => void;
  isOptionTypeUniversity: boolean;
}

interface ICreateDepartmentResponce {
  success: boolean;
  data: {
    id: string;
    type: string;
    attributes: {
      uid?: string;
      edu_unit_uid?: string;
      name?: string;
      code?: string;
      subfaculty_of_study?: string[];
      faculty_of_study_uid?: string;
      is_seeded?: boolean;
      type?: string;
      commencement_year?: string | null;
      status?: string;
      closure_year?: string | null;
      has_employee?: boolean;
      has_program?: boolean;
      faculty_of_study?: string;
      edu_unit_name?: string;
      edu_levels?: string[];
      is_closable?: boolean;
    };
  };
  message: string;
}

export interface ISubFacultyListRequest {
  value: string[];
}

export interface ICommencementYearDetails {
  data: {
    commencement_year: string[];
  };
}

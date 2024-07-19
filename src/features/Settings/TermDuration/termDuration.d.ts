export interface ItermDuration {
  key: string;
  academicPattern: string;
  term1StartDate: string;
  term1EndDate: string;
  term2StartDate: string;
  term2EndDate: string;
  term3StartDate: string;
  term3EndDate: string;
}

export interface ITermDurationEdit {
  term1StartDate: string;
  term1EndDate: string;
  term2StartDate: string;
  term2EndDate: string;
  term3StartDate: string;
  term3EndDate: string;
  applyToAll: boolean;
  academicYear: string;
  educationLevel: string;
  termType: string;
  academicPattern: string;
  term1Uid: string;
  term2Uid: string;
  term3Uid: string;
}
export interface ITermDurationEditModal {
  values: ITermDuration;
  setFieldValue: (field: string, value: string | string[] | number | undefined | boolean) => void;
  errors: {
    [key: string]: string | undefined; // Error messages for each field
  };
  touched: {
    [key: string]: boolean; // Boolean flags indicating whether each field has been touched
  };
}

export interface IOption {
  value: string;
  label: string;
}

export interface ITermDurationProps {
  handleYearClick: (value: string) => void;
  academicYears: IOption[];
  termDataList: ITermAcademicPattern[] | undefined;
  tabItems: ITabItem[];
  onTermTypeChange: (selectedTermType: string) => void;
}

interface ITabItem {
  key: string;
  label: string;
  children: ReactNode;
}

interface IListKeyValueData {
  sub_faculties?: { value: string; label: string }[];
  affiliation_types?: { value: string; label: string }[];
  edu_levels?: { value: string; label: string }[];
  data?: {
    edu_levels: { value: string; label: string }[];
  };
}

//// API responce interface ////

export interface IFetchAcademicYearsRequest {
  uid: string;
}

interface IAcademicData {
  added_academic_years: IOption[];
}

interface IFetchAcademicYearsResponse {
  success: boolean;
  data: IAcademicData;
  message: string;
}

export interface IFetchTermDurationRequest {
  org_uid: string;
  academic_year?: string;
  edu_level?: string;
  term_type?: string;
}

export interface IFetchTermDurationResponse {
  success: boolean;
  data: ITermAcademicPattern[];
  message: string;
}

interface ITermAcademicPattern {
  id: string;
  type: string;
  attributes: ITermAcademicAttributes;
}

interface ITermAcademicAttributes {
  uid: string;
  academic_pattern: string;
  term_name: string;
  start_date: string;
  end_date: string;
  edu_level: string;
}

export interface IActionPopOverItem {
  term1_start_date: string;
  term1_end_date: string;
  term2_start_date: string;
  term2_end_date: string;
  term3_start_date: string;
  term3_end_date: string;
  applyToAll: boolean;
  academicYear: string;
  educationLevel: string;
  termType: string;
  academicPattern: string;
  term1_uid: string;
  term2_uid: string;
  term3_uid: string;
  academic_pattern: string;
}

export interface IActionPopOverContainerprops {
  item: IActionPopOverItem;
}

interface TermAcademicPattern {
  attributes: {
    term_name: string;
    start_date: string;
    end_date: string;
    uid: string;
    academic_pattern: string;
  };
}

interface ITermAcademicPattern {
  attributes: {
    term_name: string;
    start_date: string;
    end_date: string;
    uid: string;
    academic_pattern: string;
  };
}

interface ITermAcademicAttributes {
  academic_year: string;
  edu_level: string;
  term_type: string;
  term_academic_patterns: ITermAcademicPattern[];
}

export interface ITermData {
  attributes: ITermAcademicAttributes;
}

export interface ITermDataTransformed {
  term1_start_date: string;
  term1_end_date: string;
  term1_uid: string;
  academic_pattern: string;
  academicYear: string;
  educationLevel: string;
  termType: string;
  term2_start_date?: string;
  term2_end_date?: string;
  term2_uid?: string;
  term3_start_date?: string;
  term3_end_date?: string;
  term3_uid?: string;
}

export interface ITabChildrenProps {
  eduLevel: string;
}

export interface ITermDurationDataRequest {
  term_duration?: ITermDurationRequest[];
}

interface ITermDurationRequest {
  uid: string | undefined;
  start_date: string;
  end_date: string;
}

interface IValuesOnUpdate {
  term1StartDate?: string;
  term1EndDate?: string;
  term2StartDate?: string;
  term2EndDate?: string;
  term3StartDate?: string;
  term3EndDate?: string;
  applyToAll?: boolean;
  academicYear?: string;
  educationLevel?: string;
  termType?: string;
  academicPattern?: string;
  term1Uid?: string;
  term2Uid?: string;
  term3Uid?: string;
}

interface ITermAcademicPatternAttributes {
  uid: string;
  academic_pattern: string;
  term_name: string;
  start_date: string;
  end_date: string;
}

interface ITermAcademicPattern {
  id: string;
  type: string;
  attributes: ITermAcademicPatternAttributes;
}

export interface IEditApiResponse {
  success: boolean;
  data: ITermAcademicPattern[];
  message: string;
}

export interface ITermDurationSection {
  term: string;
  values: ITermDuration;
  setFieldValue: (field: string, value: string | string[] | number | undefined | boolean) => void;
  errors: {
    [key: string]: string | undefined; // Error messages for each field
  };
  touched: {
    [key: string]: boolean; // Boolean flags indicating whether each field has been touched
  };
}

export interface IListKeyValueDataResponse {
  data?: IListKeyValueData;
}

interface IListKeyValueData {
  sub_faculties: { value: string; label: string }[];
  affiliation_types: { value: string; label: string }[];
  edu_levels: { value: string; label: string }[];
}

export interface ISystemConstApiRequest {
  value: string[];
}

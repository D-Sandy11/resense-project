interface IOrgAcademicYear {
  edu_level: string; // "diploma" | "ug" | "pg";
  start_date: string;
  end_date: string;
}

export interface IAcademicYearRequest {
  academic_year: string;
  org_uid: string;
  org_academic_year: IOrgAcademicYear[];
}

export interface IApiResponse {
  success: boolean;
  data: IOrgAcademicYearData[];
  message: string;
}

interface IOrgAcademicYearData {
  id: string;
  type: string;
  attributes: IOrgAcademicYearAttributes;
}

interface IOrgAcademicYearAttributes {
  uid: string;
  edu_level: string;
  start_date: string;
  end_date: string;
}

export interface IAcademicProps {
  handleButtonClick: () => void;
  handleYearClick: (id: string) => void;
  handleEditClick: () => void;
  isModalVisible: boolean;
  isEditModalVisible: boolean;
  addFormik: FormikProps<FormValues>;
  dropDown: Array<{ value: string; label: string }>;
  year: Array<{ value: string; label: string }>;
  academicYearList: IAcademicYear[];
  onAcademicYearChange: (value: string) => void;
  autoFilledValuesData: IAcademicYearFormValues;
  selectedAcademicYearFromList: string;
  autoFetchDates: IautoFetchDates[] | undefined;
}

// TypeScript Interface
export interface IEditAcademicYear {
  academicType?: string;
  academicYear?: Date | null | string;
  startDate: Date | null | string;
  endDate: Date | null | string;
  applyToAll: boolean;
}

export interface IAcademicYearEditFormProps {
  values: IAddAcademicYearProps;
  errors: FormikErrors<IAddAcademicYearProps>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  touched?: FormikTouched<IEditAcademicYear>;
  editFormik: FormikProps<FormData>;
}

export interface IAcademicYearAddFormProps {
  values: IAddAcademicYearProps;
  errors: FormikErrors<IAddAcademicYearProps>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  dropDown: Array<{ value: string; label: string }>;
  onAcademicYearChange: (value: string) => void;
  autoFilledValuesData?: IAcademicYearFormValues;
  autoFetchDates: IautoFetchDates[] | undefined;
}

interface IautoFetchDates {
  edu_level: string;
  start_date: string;
  end_date: string;
}

// Update the interface for the props expected by AddAcademicYearEditModel
export interface IAddAcademicYearEditModelProps {
  setFieldValue: (
    field: string,
    value: string | string[] | number | boolean | Date | undefined,
    shouldValidate?: boolean | undefined,
  ) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  values: typeof AcademicYearInitialValues;
  errors: FormikErrors<typeof AcademicYearInitialValues>;
  touched: FormikTouched<typeof AcademicYearInitialValues>;
}

export interface IAddAcademicYearEditModelProps {
  setFieldValue: (
    field: string,
    value: string | string[] | number | boolean | Date | undefined,
    shouldValidate?: boolean | undefined,
  ) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  values: typeof AcademicYearInitialValues;
  errors: FormikErrors<typeof AcademicYearInitialValues>;
  touched: FormikTouched<typeof AcademicYearInitialValues>;
}

export interface IAcademicDetails {
  key: string;
  educationLevel: string;
  startDate: string;
  endDate: string;
}

interface IAcademicYears {
  value: string;
  label: string;
}

export interface IAcademicYearsResponse {
  success: boolean;
  data: {
    added_academic_years: IAcademicYears[];
    unadded_academic_years: IAcademicYears[];
  };
  message: string;
}

export interface IAcademicYearOrgRequest {
  uid: string;
}

export interface IFormValues {
  academic_year: string;
  org_uid: string;
  org_academic_year: OrgAcademicYear[];
}

export interface IGetAcademicYearList {
  id: string;
  type: string;
  attributes: {
    uid: string;
    edu_level: string;
    start_date: string;
    end_date: string;
  };
}

export interface IApiResponseAcademicYear {
  success: boolean;
  data: IGetAcademicYearList[];
  message: string;
}

export interface IAcademicYearListRequest {
  academic_year: string;
  org_uid: string;
}

// Define the API response structure
export interface IputApiResponse {
  success: boolean;
  data: IGetAcademicYearList;
  message: string;
}

interface IEditAcademicYearPayload {
  start_date: Date | null | string;
  end_date: Date | null | string;
}

interface IUpdateAcademicYearRequest {
  uid: string | undefined;
  payload: IEditAcademicYearPayload;
}

interface IOption {
  value: string;
  label: string;
}

export interface ISubFacultyListResponse {
  success: boolean;
  data: { edu_levels: IOption[] };
  message: string;
}

export interface ISubFacultyListRequest {
  value: string[];
}

// Interface for each auto-fetch date entry
interface IAutoFetchDate {
  edu_level: string;
  start_date: string;
  end_date: string;
}

// Interface for the data object containing the array of auto-fetch dates
interface IAutoFetchDatesData {
  auto_fetch_dates: IAutoFetchDate[];
}

// Interface for the overall API response
export interface IAutoFetchDatesResponse {
  success: boolean;
  data: IAutoFetchDatesData;
  message: string;
}

export interface IAcademicYearColumn {
  edu_level: string;
  start_date: string;
  end_date: string;
  uid?: string | undefined;
  academicYear?: string;
}

export interface IAutofillDatesRespose {
  success: boolean;
  data: IData;
  message: string;
}

interface IData {
  auto_fetch_dates: IAutoFetchDate[];
}

export interface IAutoFetchDate {
  edu_level: string;
  start_date: string;
  end_date: string;
}

export interface IAcademicYearFormValues {
  academicYear?: string;
  [key: string]: string | undefined;
}

export interface IActionPopoverContainer {
  item: IItem;
}

interface IItem {
  uid?: string | undefined;
  edu_level: string;
  start_date: string;
  end_date: string;
  academicYear?: string | undefined;
}

export interface IEditAcademicYear {
  startDate: string;
  endDate: string;
}

export interface IAcademicYearSection {
  level: string;
  values: IAddAcademicYearProps;
  errors: FormikErrors<IAddAcademicYearProps>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
}

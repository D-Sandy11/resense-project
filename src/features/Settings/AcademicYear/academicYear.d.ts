interface OrgAcademicYear {
  edu_level: string;
  start_date: string;
  end_date: string;
}

export interface IAcademicYearData {
  academic_year: string;
  org_uid: string;
  org_academic_year: OrgAcademicYear[];
}

export interface ApiResponse {
  success: boolean;
  data: OrgAcademicYearData[];
  message: string;
}

interface OrgAcademicYearData {
  id: string;
  type: string;
  attributes: OrgAcademicYearAttributes;
}

interface OrgAcademicYearAttributes {
  uid: string;
  edu_level: string;
  start_date: string;
  end_date: string;
}

interface AcademicYearAttributes {
  uid: string;
  edu_level: string;
  start_date: string;
  end_date: string;
}

export interface AcademicProps {
  handleButtonClick: () => void;
  handleYearClick: (id: string) => void;
  handleEditClick: () => void;
  isModalVisible: boolean;
  isEditModalVisible: boolean;
  addFormik: FormikProps<FormValues>;
  editFormik: FormikProps<FormValues>;
  dropDown: Array<{ value: string; label: string }>;
  year: Array<{ value: string; label: string }>;
  academicYearList: IAcademicYear[]; // Add this line
  onAcademicYearChange: (value: string) => void;
  autoFilledValuesData: IAutoFetchDate[];
}

// TypeScript Interface
export interface IEditAcademicYear {
  startDate: Date | null;
  endDate: Date | null;
  applyToAll: boolean;
}

export interface IAcademicYearEditFormProps {
  values: IAddAcademicYearProps;
  errors: FormikErrors<IAddAcademicYearProps>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  touched: FormikTouched<IEditAcademicYear>;
}

export interface IAcademicYearAddFormProps {
  values: IAddAcademicYearProps;
  errors: FormikErrors<IAddAcademicYearProps>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  dropDown: Array<{ value: string; label: string }>;
  onAcademicYearChange: (value: string) => void;
  autoFilledValuesData: IAutoFetchDate[];
}

// Update the interface for the props expected by AddAcademicYearEditModel
export interface IAddAcademicYearEditModelProps {
  setFieldValue: (
    field: string,
    value: string | string[] | number | boolean | Date | undefined,
    shouldValidate?: boolean | undefined,
  ) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  values: typeof AcademicYearInitialValues; // Assuming AcademicYearInitialValues is a constant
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
  values: typeof AcademicYearInitialValues; // Assuming AcademicYearInitialValues is a constant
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

export interface IputApiRequest {
  uid: string;
  start_date: string;
  end_date: string;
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

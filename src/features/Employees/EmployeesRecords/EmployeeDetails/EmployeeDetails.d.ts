export interface IEmployeeApiResponseAttributes {
  uid: string;
  user_org_uid: string;
  login_status: string;
  first_name: string;
  middle_name: string | null;
  last_name: string;
  mother_name: string | null;
  display_name: string;
  gender: string;
  designation: string;
  personal_email: string;
  official_email: string | null;
  mobile: string;
  alternate_mobile: string | null;
  appointment_date: string | null;
  joining_date: string | null;
  employee_type: string | null;
  appointment_type: string | null;
  appointment_subtype: string | null;
  employee_number: string;
  employment_status: string;
  educational_name: string;
  department: string;
  salutation: string;
  salutation_uid: string;
  gender_uid: string;
  remark: string | null;
  approvals_hash: string | null;
  freeze_hash: string | null;
  birth_date: string | null;
  birth_place: string | null;
  father_name: string | null;
  spouse_name: string | null;
  anniversary_date: string | null;
  no_of_dependents: number | null;
  nationality: string | null;
  sub_caste: string | null;
  height_in_cm: number | null;
  handicapped: string | null;
  mcim_reg_no: string | null;
  ncism_reg_no: string | null;
  medical_council_reg_no: string | null;
  dental_council_reg_no: string | null;
  religion_uid: string | null;
  caste_uid: string | null;
  caste_category_uid: string | null;
  mother_tongue_uid: string | null;
  marital_status_uid: string | null;
  include_dental_details: boolean;
  include_ayurveda_details: boolean;
  religion: string | null;
  caste: string | null;
  caste_category: string | null;
  marital_status: string | null;
  mother_tongue: string | null;
}

export interface IEmployeeApiResponseData {
  success: boolean;
  data: IEmployeeResponseData;
  message: string;
}

export interface IEmployeeResponseData {
  id: string;
  type: string;
  attributes: IEmployeeApiResponseAttributes;
}

export interface IEmployeeBasicDetailsComponent {
  form: FormInstance;
  handleOnCancel: () => void;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  handleFormSubmit: (values: IUpdateEmployeeBasicDetailsPayload) => void;
  gendersDropdown?: IValueLabel[];
  salutationsDropdown?: IValueLabel[];
  isDisplayNameEnabled: boolean;
  displayNameOptions: IDropdownValues[];
  dropdownOpen: boolean;
  toggleDropdown: () => void;
  handleDropdownVisibilityChange: (open: boolean) => void;
  setDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onValuesChange: () => void;
  handleInputChange: (value: string) => void;
  employeeFormFields?: IEmployeeFormFieldsResponse;
  empDisplayNameFormat?: string;
  initialValues?: IEmployeeApiResponseAttributes;
}

export interface IEmployeeBasicDetailsModalBody {
  form: FormInstance;
  handleFormSubmit: (values: IUpdateEmployeeBasicDetailsPayload) => void;
  formName: string;
  initialValues?: IEmployeeApiResponseAttributes;
  gendersDropdown?: IValueLabel[];
  salutationsDropdown?: IValueLabel[];
  isDisplayNameEnabled: boolean;
  displayNameOptions: IDropdownValues[];
  dropdownOpen: boolean;
  toggleDropdown: () => void;
  handleDropdownVisibilityChange: (open: boolean) => void;
  setDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onValuesChange: () => void;
  handleInputChange: (value: string) => void;
  employeeFormFields?: IEmployeeFormFieldsResponse;
}

export interface IUpdateEmployeeBasicDetailsPayload {
  first_name?: string;
  last_name?: string;
  middle_name?: string;
  display_name?: string;
  mobile?: string;
  alternate_mobile?: string;
  personal_email?: string;
  official_email?: string;
  saluation_uid?: string;
  gender_uid?: string;
  new_approvals_hash?: object;
  new_freeze_hash?: object;
}

export interface IEmployeeFormFieldData {
  is_include: boolean;
  is_sortable: boolean;
  is_require: boolean;
  is_filter: boolean;
}

export interface IEmployeeFormFieldsResponse {
  [key: string]: IEmployeeFormFieldData;
}

export interface IParamsData {
  currentPage: number;
  pageSize: number;
}

export interface IValueLabel {
  value: string;
  label: string;
}

export interface IAddressParams {
  userOrgUid: string;
}

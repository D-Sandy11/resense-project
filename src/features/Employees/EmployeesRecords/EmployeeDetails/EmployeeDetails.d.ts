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
  approvals_hash: IApprovalsHash | null;
  freeze_hash: IFreezeHash | null;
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
  handleToggleVerifiedButton: (keyForVerifiedHash: string, value: boolean) => Promise<void>;
  handleToggleLockButton: (keyForVerifiedHash: string, value: boolean) => Promise<void>;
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

export interface IApprovalsHash {
  caste_approved: boolean;
  gender_approved: boolean;
  religion_approved: boolean;
  last_name_approved: boolean;
  sub_caste_approved: boolean;
  birth_date_approved: boolean;
  first_name_approved: boolean;
  birth_place_approved: boolean;
  father_name_approved: boolean;
  handicapped_approved: boolean;
  middle_name_approved: boolean;
  mother_name_approved: boolean;
  nationality_approved: boolean;
  spouse_name_approved: boolean;
  display_name_approved: boolean;
  caste_category_approved: boolean;
  mcim_reg_no_approved: boolean;
  ncism_reg_no_approved: boolean;
  dental_council_reg_no_approved: boolean;
  medical_council_reg_no_approved: boolean;
}

export interface IFreezeHash {
  first_name_freezed: boolean;
  last_name_freezed: boolean;
  middle_name_freezed: boolean;
  display_name_freezed: boolean;
  gender_freezed: boolean;
  birth_date_freezed: boolean;
  birth_place_freezed: boolean;
  nationality_freezed: boolean;
  father_name_freezed: boolean;
  mother_name_freezed: boolean;
  spouse_name_freezed: boolean;
  religion_freezed: boolean;
  caste_freezed: boolean;
  caste_category_freezed: boolean;
  sub_caste_freezed: boolean;
  handicapped_freezed: boolean;
  mcim_reg_no_freezed: boolean;
  ncism_reg_no_freezed: boolean;
  dental_council_reg_no_freezed: boolean;
  medical_council_reg_no_freezed: boolean;
}

// Define the type for updating a single key in approvals_hash
export interface IUpdateApprovalsHashPayload {
  uid: string; // Employee UID
  employee: {
    new_approvals_hash: {
      [key: string]: boolean; // Dynamic key with boolean value
    };
  };
}

export interface IUpdateFreezeUnfreezeHashPayload {
  uid: string; // Employee UID
  employee: {
    new_freeze_hash: {
      [key: string]: boolean; // Dynamic key with boolean value
    };
  };
}

export interface IEmployeeDisplayInformationComponent {
  form: FormInstance;
  handleOnCancel: () => void;
  toggleModalOpen: () => void;
  isModalOpen: boolean;
  beforeUpload: (file: File) => string | false;
  onFileChange: (info: UploadChangeParam<UploadFile<File>>) => void;
  handleFormSubmit: () => void;
  profilePhotoUrl?: string;
  isUniversity: boolean;
  // handleFormSubmit: (values: IUpdateEmployeeBasicDetailsPayload) => void;
}

export interface IEmployeeImageUploadModalBody {
  formName: string;
  form: FormInstance;
  isModalOpen: boolean;
  toggleModalOpen: () => void;
  beforeUpload: (file: File) => string | false;
  onFileChange: (info: UploadChangeParam<UploadFile<File>>) => void;
  handleFormSubmit: () => void;
}

// Technical Skills Interfaces
export interface IFetchTechnicalSkillsResponse {
  success: boolean;
  data: ITechnicalSkillMeta[];
  message: string;
}

export interface ITechnicalSkillMeta {
  id: string;
  type: string;
  attributes: ITechnicalSkillData;
}

export interface ITechnicalSkillData {
  uid: string;
  employee_uid: string;
  name: string;
  level: string;
  description: string;
  is_verified: boolean;
  is_freeze: boolean;
  number_of_documents: number;
}

export interface IFetchTechnicalSkillsRequest {
  employee_uid: string | undefined;
}

export interface ITechnicalSkillDetails {
  name: string;
  level: string;
  description: string;
  document: File;
}

export interface ICreateTechnicalSkillRequest {
  name: string;
  level: string;
  description: string;
  employee_uid: string | undefined;
}

export interface ICreateTechnicalSkillResponse {
  success: boolean;
  data: {
    id: string;
    type: string;
    attributes: IAttributes;
  };
  message: string;
}

export interface IAttributes {
  uid: string;
  employee_uid: string;
  name: string;
  level: string;
  description: string;
  is_verified: boolean;
  is_freeze: boolean;
}
export interface IUpdateTechnicalSkillRequest {
  uid: string;
  data: {
    name?: string;
    level?: string;
    description?: string;
    is_verified?: boolean;
    is_freeze?: boolean;
  };
}

export interface IUpdateTechnicalSkillResponse extends ICreateTechnicalSkillResponse {}

export interface IDeleteTechnicalSkillRequest {
  uid: string;
}

export interface IDeleteTechnicalSkillResponse extends ICreateTechnicalSkillResponse {}

export interface IFetchTechnicalSkillRequest {
  uid: string;
}

export interface IFetchTechnicalSkillResponse extends ICreateTechnicalSkillResponse {}

export interface IDownloadBulkTechnicalSkillRequest {
  employee_uid: string | undefined;
}

export interface ITechnicalSkillFormData {
  name: string;
  level: string;
  description: string;
  document: File;
}

export interface ITechnicalSkillCreateUpdateFormData {
  name: string;
  level: string;
  description: string;
}

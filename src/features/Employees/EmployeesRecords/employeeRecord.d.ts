/* eslint-disable @typescript-eslint/no-explicit-any */

import { FormInstance } from "antd";
import React from "react";

export interface IEmployeeData {
  key: React.Key;
  name: string;
  employeeNumber: string;
  edu_unit_name: string;
  department: string;
}

export interface IFilterValues {
  column: string;
  value: string[];
}

export interface IEmployeeColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  sorter?: boolean;
  width?: number;
  checked?: boolean;
  visibility?: "default" | "freeze" | "selectable";
  filters?: { text: string; value: string }[];
  render?: unknown;
  onCell?: () => any;
}

export interface IParamsData {
  searchValue: string;
  currentPage: number;
  pageSize: number;
  filterString: string;
  sortString: string;
}

export interface IEmployeeComponent {
  orgType: string;
  isCreateModalOpen: boolean;
  handleCreateClick: () => void;
  isBulkCreateModalOpen: boolean;
  handleOnCancel: () => void;
  handleBulkCreateCancel: () => void;
  isStep1: boolean;
  isBulkCreateStep1: boolean;
  employeesList: IEmployeeApiResponseData[] | [];
  bulkEmployeeResponse: IBulkEmployeeResponse | undefined;
  employeeCount: IEmployeeCount | undefined;
  employeesFormFields: IEmployeeFormFieldsResponse | undefined;
  isLoading: boolean;
  employeeDropdownList: any | undefined; // TODO: type
  handleOnSubmitForm2: (values: IEmployeeFormFields) => void;
  handleOnSubmitForm1: (values: IEmployeeFormFields) => void;
  handleOnImportSubmit: () => void;
  menuData: MenuProps;
  handleOnSearch: (values: string) => void;
  handleSelectedStep: () => void;
  handleBulkCreateSelectedStep: () => void;
  handleOnApply: (keys: string[], column: string) => void;
  handleOnDownload: () => void;
  handleFileUpload: (file: UploadChangeParam<UploadFile<File>>) => void;
  handleEducationalUnitChange: (value: string) => void;
  checkedList: string[];
  setCheckedList: (values: string[]) => void;
  selectedRowKeys: React.Key[];
  onSelectChange: (keys: React.Key[]) => void;
  filteredColumns: IColumn[];
  tableColumns: IEmployeeColumns[];
  availableFilterColumns: IFilterColumns[];
  setCurrentPage: (values: number) => void;
  handleTableChange: (
    pagination: { current: number; pageSize: number },
    filters: Record<string, string[]>,
    sorter: { field: string[]; order: string },
  ) => void;
  setPageSize: (values: number) => void;
  pageSize: number;
  form: FormInstance;
  bulkCreateForm: FormInstance;
  handleValuesChange: () => void;
  displayNameOptions: IDropdownValues[];
  isDisplayNameEnabled: boolean;
  handleDisplayNameChange: (value: string) => void;
  handleOnRowClick: (record: IEmployeeApiResponseData) => void;
}
export interface IEmployeeCount {
  total_active_employees: number;
  active_teaching_staff: number;
  active_non_teaching_staff: number;
  total_employees: number;
}

export interface IBulkCreatePreviewAndImportDataModal {
  tableColumns: IColumn[];
  employeesFormFields?: IEmployeeFormFieldsResponse | undefined;
  handleBulkCreateSelectedStep: () => void;
  bulkEmployeeResponse: IBulkEmployeeResponse | undefined;
  handleFileUpload: (file: UploadChangeParam<UploadFile<File>>) => void;
}

export interface IBulkCreateUploadAndInstructionsModal {
  orgType: string;
  employeeDropdownList: IEmployeesDropdownApiResponseData | undefined;
  handleBulkCreateSelectedStep: () => void;
  handleEducationalUnitChange: (value: string) => void;
  handleOnDownload: () => void;
  handleFileUpload: (file: UploadChangeParam<UploadFile<File>>) => void;
  bulkCreateForm: FormInstance;
}

export interface IDownloadTemplateResponse {
  success: boolean;
  data: [];
  message?: string;
  file_path: string;
  file_name: string;
}
export interface IfilterColumns {
  key: string;
  title: string;
  items: string;
}

export interface IBulkUploadEmployeeData {
  gender_uid: string;
  appointment_type_uid: string;
  designation_uid: string;
  department_uid: string;
  employee_type: string;
  employment_status: string;
  appointment_subtype: string;
  first_name: string;
  last_name: string;
  personal_email: string;
  mobile: number;
  appointment_date: string;
  joining_date: string;
  employee_number: string;
  remark: string;
  is_remarked: boolean;
}

export interface IBulkUploadResponse {
  success: boolean;
  data: BulkUploadEmployeeData[];
  can_import: boolean;
  message: string;
}

export interface IBulkImportResponse {
  success: boolean;
  data: [];
  message: string;
}
export interface IEmployeeFormFields {
  first_name: string;
  middle_name: string;
  last_name: string;
  mother_name: string;
  gender_uid?: string;
  display_name?: string;
  designation_uid?: string;
  additional_designation_uid?: string;
  appointment_type_uid?: string;
  appointment_sub_type?: string;
  edu_unit_uid?: string;
  department_uid?: string;
  employee_type?: string;
  employment_status?: string;
  personal_email: string;
  official_email: string;
  mobile_no: string;
  alternative_mobile_no: string;
  appointment_date: string;
  joining_date: string;
  employee_number: string;
}

export interface IEmployeeNumberPreference {
  prefix: string;
  next_number: string;
}

export interface ICreateJoiningInformationContainer {
  orgType: string;
  employeeDropdownList: IEmployeesDropdownApiResponseData | undefined;
  form: FormInstance;
  handleOnSubmit: (values: IEmployeeFormFields) => void;
  handleSelectedStep: () => void;
  employeesFormFields: IEmployeeFormFieldsResponse | undefined;
}

export interface ICreateJoiningInformationModalBody {
  orgType: string;
  employeeDropdownList: IEmployeesDropdownApiResponseData | undefined;
  form: FormInstance;
  handleOnSubmit: (values: IEmployeeFormFields) => void;
  handleSelectedStep: () => void;
  employeesFormFields: IEmployeeFormFieldsResponse | undefined;
  handleOnNumberPreferenceSubmit: (values: IEmployeeNumberPreference) => void;
  selectedDesignation: IDropdownValues | undefined;
  handleDesignationChange: (value: string) => void;
  nonSeededDesignations: IDropdownValues[] | undefined;
  departments: IDropdownValues[] | undefined;
  handleDepartmentChange: (value: string) => void;
  filteredEmployeeTypes: IDropdownValues[] | undefined;
  handleEducationalUnitChange: (value: string) => void;
  handleRadioChange: (e: ChangeEvent<HTMLInputElement>) => void;
  isCreateModalOpen: boolean;
  toggleCreateModal: () => void;
  radioValue: string;
  numberPreferenceForm: FormInstance;
}

export interface IEmployeeInformationCreateModalBody {
  employeeDropdownList: IEmployeesDropdownApiResponseData | undefined;
  form: FormInstance;
  handleOnSubmit: (values: IEmployeeFormFields) => void;
  employeesFormFields: IEmployeeFormFieldsResponse | undefined;
  handleValuesChange: () => void;
  displayNameOptions: IDropdownValues[];
  isDisplayNameEnabled: boolean;
  handleDisplayNameChange: (value: string) => void;
}

export interface IAccessRecordComponent {
  orgType: string;
  item: IEmployeeApiResponseAttributes;
  isCreateModalOpen: boolean;
  toggleCreateModal: () => void;
  isStep1: boolean;
  handleSelectedStep: () => void;
  employeesFormFields: IEmployeeFormFieldsResponse | undefined;
  handleOnCancel: () => void;
}
export interface IEmployeeNumberPreferenceModalBody {
  form: FormInstance;
  handleOnSubmit: (values: IEmployeeNumberPreference) => void;
  handleRadioChange: (value: ChangeEvent<HTMLInputElement>) => void;
  radioValue: string;
}

export interface IAccessEmployeeModalBody {
  orgType?: string;
  item: IEmployeeApiResponseAttributes;
  handleSelectedStep?: () => void;
  employeesFormFields: IEmployeeFormFieldsResponse | undefined;
}

// ---- API Interfaces -----

export interface IEmployeeApiResponse {
  success: true;
  data: IEmployeeApiResponseData[];
  count?: {
    total_active_employees: number;
    active_teaching_staff: number;
    active_non_teaching_staff: number;
    total_employees: number;
  };
  employee_form_fields?: IEmployeeFormFieldsResponse;
  message: string;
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
}
export interface IEmployeeApiResponseData {
  id: string;
  type: string;
  attributes: IEmployeeApiResponseAttributes;
}

export interface IEmployeesDropdownApiResponse {
  success: true;
  data: any; //IEmployeesDropdownApiResponseData; //TODO: doing afterwards
  message: string;
}

export interface IEmployeesDropdownApiResponseData {
  employee_number_logic: {
    employee_number: string | null;
    auto_generate: boolean;
  };
  display_name_format: string | null;
  employee_types: IDropdownValues[];
  appointment_subtypes: IDropdownValues[];
  employee_display_name_format: IDropdownValues[];
  employment_status: IDropdownValues[];
  educational_unit_list: IEducationalDropdownValues[];
  gender_list: IDropdownValues[];
  designation_list: IDropdownValues[];
  appointment_type_list: IDropdownValues[];
  list_of_departments?: IDropdownValues[];
}

export interface IDropdownValues {
  value: string;
  label: string;
  is_seeded?: boolean;
  type?: string;
}

export interface IEducationalDropdownValues {
  value: string;
  label: string;
  list_of_departments?: IDropdownValues[];
}

export interface IEmployeesApiRequestData {
  employee: {
    first_name?: string;
    middle_name?: string;
    last_name?: string;
    mother_name?: string;
    display_name?: string;
    gender_uid?: string;
    personal_email?: string;
    official_email?: string;
    mobile?: string;
    alternate_mobile?: string;
    appointment_date?: string;
    joining_date?: string;
    edu_unit_uid?: string;
    department_uid?: string;
    employee_type?: string;
    designation_uid?: string;
    additional_designation_uid?: string;
    appointment_type_uid?: string;
    appointment_subtype?: string;
    employee_number?: string;
    employment_status?: string;
    emp_display_name_format?: string;
  };
}

export interface IEmployeeNumberApiRequestData {
  org_settings: {
    emp_no_logic: {
      prefix: string;
      next_number: string;
      auto_generate: boolean;
    };
  };
}

export interface IEmployeeNumberApiResponseData {
  success: boolean;
  data: {
    id: string;
    type: string;
    attributes: {
      id: number;
      emp_no_logic: {
        prefix: string;
        next_number: string;
        auto_generate: boolean;
      };
    };
  };
  message: string;
}

export interface INumberPreferenceMutationResponse {
  data?: {
    data: IEmployeeNumberApiResponseData;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}
export interface IEmployeeMutationResponse {
  data?: {
    data: IEmployeeApiResponseData;
    message: string;
    success: boolean;
  } | void;
  error?: unknown;
}

export interface IOption {
  value: string;
  label: string;
}
export interface ISysytemConstantListResponse {
  success: boolean;
  data: { employee_types: IOption[]; employment_status: IOption[] };
  message: string;
}

export interface ISysytemConstantListRequest {
  value: string[];
}

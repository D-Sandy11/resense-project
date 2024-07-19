import AccessRecordContainer from "@/features/Employees/EmployeesRecords/containers/AccessRecordContainer";

import translator from "@/i18n/translator";

import { emailRegExp, mobileRegExp } from "@/utils/constants/validateConstant";
import {
  IEmployeeApiResponseData,
  IEmployeeColumns,
  IEmployeeFormFields,
} from "@/features/Employees/EmployeesRecords/employeeRecord";

import { DEFAULT, FREEZE, LEFT, RIGHT, SELECTABLE } from "@/features/Employees/EmployeesRecords/constants";

export const columns: () => IEmployeeColumns[] = () => [
  {
    title: translator("employee.employeeRecord.columnTitle.employeeName"),
    dataIndex: ["attributes", "display_name"],
    key: "display_name",
    fixed: LEFT,
    width: 150,
    checked: true,
    visibility: FREEZE,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.employeeNumber"),
    dataIndex: ["attributes", "employee_number"],
    key: "employee_number",
    fixed: LEFT,
    width: 150,
    checked: true,
    visibility: FREEZE,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.educationalUnit"),
    dataIndex: ["attributes", "educational_name"],
    key: "edu_unit_uid",
    checked: true,
    visibility: DEFAULT,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.department"),
    dataIndex: ["attributes", "department"],
    key: "department_uid",
    checked: true,
    visibility: DEFAULT,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.designation"),
    dataIndex: ["attributes", "designation"],
    key: "designation_uid",
    checked: true,
    visibility: DEFAULT,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.dateOfJoining"),
    dataIndex: ["attributes", "joining_date"],
    key: "joining_date",
    checked: true,
    visibility: SELECTABLE,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.employeeType"),
    dataIndex: ["attributes", "employee_type"],
    key: "employee_type",
    checked: true,
    visibility: DEFAULT,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.employmentStatus"),
    dataIndex: ["attributes", "employment_status"],
    key: "employment_status",
    checked: true,
    visibility: DEFAULT,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.mobileNumber"),
    dataIndex: ["attributes", "mobile"],
    key: "mobile",
    checked: true,
    visibility: SELECTABLE,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.personalEmail"),
    dataIndex: ["attributes", "personal_email"],
    key: "personal_email",
    checked: true,
    visibility: SELECTABLE,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.alternativeMobileNumber"),
    dataIndex: ["attributes", "alternate_mobile"],
    key: "alternate_mobile",
    checked: true,
    visibility: SELECTABLE,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.appointmentDate"),
    dataIndex: ["attributes", "appointment_date"],
    key: "appointment_date",
    checked: true,
    visibility: SELECTABLE,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.gender"),
    dataIndex: ["attributes", "gender"],
    key: "gender_uid",
    checked: true,
    visibility: SELECTABLE,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.officialEmail"),
    dataIndex: ["attributes", "official_email"],
    key: "official_email",
    checked: true,
    visibility: SELECTABLE,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.appointmentType"),
    dataIndex: ["attributes", "appointment_type"],
    key: "appointment_type_uid",
    checked: true,
    visibility: SELECTABLE,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.appointmentSubType"),
    dataIndex: ["attributes", "appointment_subtype"],
    key: "appointment_subtype",
    checked: true,
    visibility: SELECTABLE,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.action"),
    key: "operation",
    fixed: RIGHT,
    width: 150,
    visibility: FREEZE,
    checked: true,
    render: (item: IEmployeeApiResponseData) => <AccessRecordContainer item={item.attributes} />,
  },
];

export const initialValues: IEmployeeFormFields = {
  first_name: "",
  middle_name: "",
  mother_name: "",
  last_name: "",
  personal_email: "",
  official_email: "",
  mobile_no: "",
  alternative_mobile_no: "",
  appointment_date: "",
  joining_date: "",
  employee_number: "",
};

export const validationSchema = {
  first_name: [{ required: true, message: translator("employee.employeeRecord.modal.validation.firstNameRequired") }],
  middle_name: [{ required: true, message: translator("employee.employeeRecord.modal.validation.middleNameRequired") }],
  mother_name: [{ required: true, message: translator("employee.employeeRecord.modal.validation.motherNameRequired") }],
  last_name: [{ required: true, message: translator("employee.employeeRecord.modal.validation.lastNameRequired") }],
  display_name: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.displayNameRequired") },
  ],
  gender: [{ required: true, message: translator("employee.employeeRecord.modal.validation.genderRequired") }],
  personal_email: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.personalEmailRequired") },
    { pattern: emailRegExp, message: translator("employee.employeeRecord.modal.validation.emailInvalid") },
  ],
  official_email: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.officialEmailRequired") },
    { pattern: emailRegExp, message: translator("employee.employeeRecord.modal.validation.emailInvalid") },
  ],
  mobile_no: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.mobileNumberRequired") },
    { pattern: mobileRegExp, message: translator("employee.employeeRecord.modal.validation.mobileInvalid") },
  ],
  alternative_mobile_no: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.alternateMobileNumberRequired") },
    { pattern: mobileRegExp, message: translator("employee.employeeRecord.modal.validation.mobileInvalid") },
  ],
  appointment_date: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.appointmentDateRequired") },
  ],
  joining_date: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.joiningDateRequired") },
  ],
  educational_unit: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.educationalUnitRequired") },
  ],
  department: [{ required: true, message: translator("employee.employeeRecord.modal.validation.departmentRequired") }],
  employee_type: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.employeeTypeRequired") },
  ],
  designation_uid: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.designationRequired") },
  ],
  appointment_type: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.appointmentTypeRequired") },
  ],
  appointment_sub_type: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.appointmentSubTypeRequired") },
  ],
  employee_number: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.employeeNumberRequired") },
  ],
  employment_status: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.employmentStatusRequired") },
  ],
};

//Employee Number Preference

export const numberPreferenceInitialValues = {
  prefix: "",
  next_number: "",
};

export const numberPreferenceValidationSchema = {
  prefix: [{ required: true, message: translator("employee.employeeRecord.numberPreference.prefixRequired") }],
  next_number: [{ required: true, message: translator("employee.employeeRecord.numberPreference.nextNumberRequired") }],
};

// filter data

export const filterData = () => [
  {
    key: "designation_uid",
    title: translator("employee.employeeRecord.columnTitle.designation"),
    items: "designation_list",
  },
  {
    key: "department_uid",
    title: translator("employee.employeeRecord.columnTitle.department"),
    items: "list_of_departments",
  },
  {
    key: "edu_unit_uid",
    title: translator("employee.employeeRecord.columnTitle.educationalUnit"),
    items: "educational_unit_list",
  },
  {
    key: "employee_type",
    title: translator("employee.employeeRecord.columnTitle.employeeType"),
    items: "employee_types",
  },
  {
    key: "appointment_type_uid",
    title: translator("employee.employeeRecord.columnTitle.appointmentType"),
    items: "appointment_type_list",
  },
  {
    key: "appointment_subtype",
    title: translator("employee.employeeRecord.columnTitle.appointmentSubType"),
    items: "appointment_subtypes",
  },
  {
    key: "employment_status",
    title: translator("employee.employeeRecord.columnTitle.employmentStatus"),
    items: "employment_status",
  },
  {
    key: "gender_uid",
    title: translator("employee.employeeRecord.columnTitle.gender"),
    items: "gender_list",
  },
];

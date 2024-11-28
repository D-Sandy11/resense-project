import dayjs from "dayjs";
import { FormInstance, Rule } from "antd/es/form";

import AccessRecordContainer from "@/features/Employees/EmployeesRecords/containers/AccessRecordContainer";

import translator from "@/i18n/translator";

import { emailRegExp, mobileRegExp } from "@/utils/constants/validateConstant";
import {
  IEmployeeApiResponseData,
  IEmployeeColumns,
  IEmployeeFormFields,
} from "@/features/Employees/EmployeesRecords/employeeRecord";

import {
  ACCESS_RECORD,
  DEFAULT,
  FREEZE,
  LEFT,
  RIGHT,
  SELECTABLE,
  UNIVERSITY,
  alphabetReg,
  alphabetWithSpaceReg,
} from "@/features/Employees/EmployeesRecords/constants";

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const columns: (orgType: string) => IEmployeeColumns[] = (orgType) => {
  const baseColumns: IEmployeeColumns[] = [
    {
      title: translator("employee.employeeRecord.columnTitle.employeeName"),
      dataIndex: ["attributes", "display_name"],
      key: "display_name",
      fixed: LEFT,
      width: 150,
      checked: true,
      visibility: FREEZE,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.employeeNumber"),
      dataIndex: ["attributes", "employee_number"],
      key: "employee_number",
      fixed: LEFT,
      width: 150,
      checked: true,
      sorter: true,
      visibility: FREEZE,
      render: (text: string) => text || "_",
    },
    {
      title: "First Name",
      dataIndex: ["attributes", "first_name"],
      key: "first_name",
      checked: true,
      visibility: SELECTABLE,
      render: (text: string) => text || "_",
    },
    {
      title: "Middle Name",
      dataIndex: ["attributes", "middle_name"],
      key: "middle_name",
      checked: true,
      visibility: SELECTABLE,
      render: (text: string) => text || "_",
    },
    {
      title: "Last Name",
      dataIndex: ["attributes", "last_name"],
      key: "last_name",
      checked: true,
      visibility: SELECTABLE,
      render: (text: string) => text || "_",
    },
    {
      title: "Mother's Name",
      dataIndex: ["attributes", "mother_name"],
      key: "mother_name",
      checked: true,
      visibility: SELECTABLE,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.department"),
      dataIndex: ["attributes", "department"],
      key: "department_uid",
      checked: true,
      visibility: DEFAULT,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.designation"),
      dataIndex: ["attributes", "designation"],
      key: "designation_uid",
      checked: true,
      visibility: DEFAULT,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.dateOfJoining"),
      dataIndex: ["attributes", "joining_date"],
      key: "joining_date",
      checked: true,
      visibility: SELECTABLE,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.employeeType"),
      dataIndex: ["attributes", "employee_type"],
      key: "employee_type",
      checked: true,
      visibility: DEFAULT,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.employmentStatus"),
      dataIndex: ["attributes", "employment_status"],
      key: "employment_status",
      checked: true,
      visibility: DEFAULT,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.mobileNumber"),
      dataIndex: ["attributes", "mobile"],
      key: "mobile",
      checked: true,
      visibility: SELECTABLE,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.personalEmail"),
      dataIndex: ["attributes", "personal_email"],
      key: "personal_email",
      checked: true,
      visibility: SELECTABLE,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.alternativeMobileNumber"),
      dataIndex: ["attributes", "alternate_mobile"],
      key: "alternate_mobile",
      checked: true,
      visibility: SELECTABLE,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.appointmentDate"),
      dataIndex: ["attributes", "appointment_date"],
      key: "appointment_date",
      checked: true,
      visibility: SELECTABLE,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.gender"),
      dataIndex: ["attributes", "gender"],
      key: "gender_uid",
      checked: true,
      visibility: SELECTABLE,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.officialEmail"),
      dataIndex: ["attributes", "official_email"],
      key: "official_email",
      checked: true,
      visibility: SELECTABLE,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.appointmentType"),
      dataIndex: ["attributes", "appointment_type"],
      key: "appointment_type_uid",
      checked: true,
      visibility: SELECTABLE,
      render: (text: string) => text || "_",
    },
    {
      title: translator("employee.employeeRecord.columnTitle.appointmentSubType"),
      dataIndex: ["attributes", "appointment_subtype"],
      key: "appointment_subtype",
      checked: true,
      visibility: SELECTABLE,
      render: (text: string) => text || "_",
    },
    {
      title: "",
      key: "operation",
      fixed: RIGHT,
      visibility: FREEZE,
      checked: true,
      ...onCellStyle(70),
      render: (item: IEmployeeApiResponseData) => <AccessRecordContainer item={item.attributes} />,
      onCell: () => {
        return {
          style: {
            minWidth: 56,
          },
        };
      },
    },
  ];

  if (orgType === UNIVERSITY) {
    baseColumns.splice(2, 0, {
      title: translator("employee.employeeRecord.columnTitle.educationalUnit"),
      dataIndex: ["attributes", "educational_name"],
      key: "edu_unit_uid",
      checked: true,
      visibility: DEFAULT,
      render: (text: string) => text || "_",
    });
  }

  return baseColumns;
};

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

export const validationSchema = (form?: FormInstance): { [key: string]: Rule[] } => ({
  first_name: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.firstNameRequired") },
    { pattern: alphabetReg, message: translator("employee.employeeRecord.modal.validation.alphabetOnly") },
  ],
  middle_name: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.middleNameRequired") },
    { pattern: alphabetReg, message: translator("employee.employeeRecord.modal.validation.alphabetOnly") },
  ],
  mother_name: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.motherNameRequired") },
    { pattern: alphabetWithSpaceReg, message: translator("employee.employeeRecord.modal.validation.alphabetOnly") },
  ],
  last_name: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.lastNameRequired") },
    { pattern: alphabetReg, message: translator("employee.employeeRecord.modal.validation.alphabetOnly") },
  ],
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
    {
      validator: async (_, value) => {
        const joiningDate = form?.getFieldValue("joining_date");
        if (joiningDate && value && dayjs(value).isAfter(dayjs(joiningDate), "day")) {
          return Promise.reject(
            new Error(translator("employee.employeeRecord.modal.validation.appointmentDateBeforeJoining")),
          );
        }
        return Promise.resolve();
      },
    },
  ],
  joining_date: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.joiningDateRequired") },
    {
      validator: async (_, value) => {
        const appointmentDate = form?.getFieldValue("appointment_date");
        if (appointmentDate && value && dayjs(value).isBefore(dayjs(appointmentDate), "day")) {
          return Promise.reject(
            new Error(translator("employee.employeeRecord.modal.validation.joiningDateAfterAppointment")),
          );
        }
        return Promise.resolve();
      },
    },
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
  salutation_uid: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.salutationRequired") },
  ],
  dental_council_reg_no: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.dentalCouncilRegNoRequired") },
  ],
  medical_council_reg_no: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.medicalCouncilRegNoRequired") },
  ],
  mcimRegNoRequired: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.mcimRegNoRequired") },
  ],
  ncism_reg_no: [{ required: true, message: translator("employee.employeeRecord.modal.validation.ncism_reg_no") }],
  birth_date: [{ required: true, message: translator("employee.employeeRecord.modal.validation.birth_date") }],
  birth_place: [{ required: true, message: translator("employee.employeeRecord.modal.validation.birth_place") }],
  father_name: [{ required: true, message: translator("employee.employeeRecord.modal.validation.father_name") }],
  spouse_name: [{ required: true, message: translator("employee.employeeRecord.modal.validation.spouse_name") }],
  marital_status: [{ required: true, message: translator("employee.employeeRecord.modal.validation.marital_status") }],
  anniversary_date: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.anniversary_date") },
  ],
  no_of_dependents: [
    { required: true, message: translator("employee.employeeRecord.modal.validation.no_of_dependents") },
  ],
  nationality: [{ required: true, message: translator("employee.employeeRecord.modal.validation.nationality") }],
  mother_tongue: [{ required: true, message: translator("employee.employeeRecord.modal.validation.mother_tongue") }],
  religion: [{ required: true, message: translator("employee.employeeRecord.modal.validation.religion") }],
  caste: [{ required: true, message: translator("employee.employeeRecord.modal.validation.caste") }],
  caste_category: [{ required: true, message: translator("employee.employeeRecord.modal.validation.caste_category") }],
  sub_caste: [{ required: true, message: translator("employee.employeeRecord.modal.validation.sub_caste") }],
  height_in_cm: [{ required: true, message: translator("employee.employeeRecord.modal.validation.height_in_cm") }],
  handicapped: [{ required: true, message: translator("employee.employeeRecord.modal.validation.handicapped") }],
});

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

export const programActionList = () => {
  const actions = [
    {
      key: ACCESS_RECORD,
      value: "modal.accessRecord",
      modalTitle: "employee.employeeRecord.modal.accessrecordTitle",
    },
  ];
  return actions;
};

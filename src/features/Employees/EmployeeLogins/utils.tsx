import translator from "@/i18n/translator";
import { RIGHT } from "../EmployeesRecords/constants";
import ActionPopoverContainer from "./containers/ActionPopoverContainer";
import { EDIT } from "@/features/Settings/constants";
import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";

//Action list configuration
export const employeeLofinsActionList: Array<IAction> = [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "Edit Employee Email",
  },
];

/* eslint-disable @typescript-eslint/no-explicit-any */
export const employeeLoginsColumns: () => any[] = () => [
  {
    title: translator("employee.employeeRecord.columnTitle.employeeName"),
    dataIndex: ["attributes", "display_name"],
    key: "display_name",
    width: 150,
    checked: true,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.employeeNumber"),
    dataIndex: ["attributes", "employee_number"],
    key: "employee_number",
    width: 150,
    checked: true,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.educationalUnit"),
    dataIndex: ["attributes", "educational_name"],
    key: "edu_unit_uid",
    checked: true,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.department"),
    dataIndex: ["attributes", "department"],
    key: "department_uid",
    checked: true,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.appointmentSubType"),
    dataIndex: ["attributes", "appointment_subtype"],
    key: "appointment_subtype",
    checked: true,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.employmentStatus"),
    dataIndex: ["attributes", "employment_status"],
    key: "employment_status",
    checked: true,
  },
  {
    title: translator("employee.employeeRecord.columnTitle.action"),
    key: "operation",
    fixed: RIGHT,
    width: 150,
    checked: true,
    render: (item: any) => <ActionPopoverContainer item={item.attributes} />,
  },
];
export const employeeLoginsData = [
  {
    attributes: {
      display_name: "John Doe",
      employee_number: "EMP001",
      educational_name: "University A",
      department: "Engineering",
      appointment_subtype: "Full-time",
      employment_status: "Active",
    },
    key: "1",
  },
  {
    attributes: {
      display_name: "Jane Smith",
      employee_number: "EMP002",
      educational_name: "University B",
      department: "Marketing",
      appointment_subtype: "Part-time",
      employment_status: "Inactive",
    },
    key: "2",
  },
  {
    attributes: {
      display_name: "Michael Johnson",
      employee_number: "EMP003",
      educational_name: "University C",
      department: "Human Resources",
      appointment_subtype: "Contract",
      employment_status: "Active",
    },
    key: "3",
  },
];

// Usage
console.log(employeeLoginsData);

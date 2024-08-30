import translator from "@/i18n/translator";
import { ColumnType } from "antd/es/table";
import { ACTIVE, INACTIVE } from "@/features/Settings/constants";
import { IEmployeeColumns } from "@/features/Employees/EmployeesRecords/employeeRecord";
import { DEFAULT, FREEZE, LEFT } from "@/features/Employees/EmployeesRecords/constants";

// export const employeesColumns: (orgType: string) => IEmployeeColumns[] = [
// export const employeesColumns: () => IEmployeeColumns[] = [

export const employeesColumns = () => [
  {
    title: translator("employee.employeeRecord.columnTitle.employeeName"),
    dataIndex: ["attributes", "display_name"],
    key: "display_name",
    width: 150,
    checked: true,
    render: (text: string) => text || "_",
  },
  {
    title: translator("employee.employeeRecord.columnTitle.employeeNumber"),
    dataIndex: ["attributes", "employee_number"],
    key: "employee_number",
    width: 150,
    checked: true,
    render: (text: string) => text || "_",
  },
  {
    title: translator("employee.employeeRecord.columnTitle.department"),
    dataIndex: ["attributes", "department"],
    key: "department_uid",
    checked: true,
    render: (text: string) => text || "_",
  },
  {
    title: translator("employee.employeeRecord.columnTitle.designation"),
    dataIndex: ["attributes", "designation"],
    key: "designation_uid",
    checked: true,
    render: (text: string) => text || "_",
  },
  {
    title: translator("employee.employeeRecord.columnTitle.employeeType"),
    dataIndex: ["attributes", "employee_type"],
    key: "employee_type",
    checked: true,
    render: (text: string) => text || "_",
  },
  {
    title: translator("employee.employeeRecord.columnTitle.employmentStatus"),
    dataIndex: ["attributes", "employment_status"],
    key: "employment_status",
    checked: true,
    render: (text: string) => text || "_",
  },
];

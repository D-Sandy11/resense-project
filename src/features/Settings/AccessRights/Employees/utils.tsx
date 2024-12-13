import { IEmployeeApiResponseData } from "@/features/Employees/EmployeesRecords/employeeRecord";
import translator from "@/i18n/translator";
import EmployeeActionPopOverContainer from "./containers/EmployeeActionPopOverContainer";
import { IAccessEmployeeColumns } from "./employee";
import { ISystemConstantsData } from "@/shared/SystemConstant/systemConstant";

export const employeesColumns = (
  systemConstants: ISystemConstantsData | Record<string, never>,
): IAccessEmployeeColumns[] => [
  {
    title: translator("employee.employeeRecord.columnTitle.employeeName"),
    dataIndex: ["attributes", "display_name"],
    key: "display_name",
    render: (text: string) => text || "_",
  },
  {
    title: translator("employee.employeeRecord.columnTitle.employeeNumber"),
    dataIndex: ["attributes", "employee_number"],
    key: "employee_number",
    render: (text: string) => text || "_",
  },
  {
    title: translator("employee.employeeRecord.columnTitle.department"),
    dataIndex: ["attributes", "department"],
    key: "department_uid",
    render: (text: string) => text || "_",
  },
  {
    title: translator("employee.employeeRecord.columnTitle.designation"),
    dataIndex: ["attributes", "designation"],
    key: "designation_uid",
    render: (text: string) => text || "_",
  },
  {
    title: translator("employee.employeeRecord.columnTitle.employeeType"),
    dataIndex: ["attributes", "employee_type"],
    key: "employee_type",
    render: (text: string) => systemConstants.employee_types?.[text] || "_",
  },
  {
    title: translator("employee.employeeRecord.columnTitle.employmentStatus"),
    dataIndex: ["attributes", "employment_status"],
    key: "employment_status",
    render: (text: string) => systemConstants.employment_status?.[text] || "_",
  },
  {
    title: "",
    key: "action",
    align: "center",
    render: (item: IEmployeeApiResponseData) => <EmployeeActionPopOverContainer item={item} />,
  },
];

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
    key: "employee_type",
    title: translator("employee.employeeRecord.columnTitle.employeeType"),
    items: "employee_types",
  },
  {
    key: "employment_status",
    title: translator("employee.employeeRecord.columnTitle.employmentStatus"),
    items: "employment_status",
  },
];

export const employeeActionList = () => [
  {
    key: "edit",
    value: "modal.edit",
    modalTitle: translator("accessRights.modal.editAccessEmployeeTitle"),
  },
];

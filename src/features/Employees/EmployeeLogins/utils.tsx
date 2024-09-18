import translator from "@/i18n/translator";

import { EDIT } from "@/features/Settings/constants";
import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import { IEmployeeApiResponseData, IEmployeeLoginColumns } from "@/features/Employees/EmployeeLogins/EmployeeLogins";

import { LEFT, RIGHT, UNIVERSITY } from "@/features/Employees/EmployeesRecords/constants";
import ActionPopoverContainer from "@/features/Employees/EmployeeLogins/containers/ActionPopoverContainer";

//Action list configuration
export const employeeLofinsActionList: Array<IAction> = [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "Edit Employee Email",
  },
];

export const INVITED = "invited";
export const INVITATION_EXPIRED = "invitation_expired";
export const ACTIVE = "Active";
export const ACTIVE_EMP = "active";
export const REGISTERED = "Registered";
export const NOT_INVITED = "not_invited";

const loginStatusFilters = () => [
  {
    text: translator("employee.employeeLogin.text.Registered"),
    value: translator("employee.employeeLogin.value.active"),
  },
  {
    text: translator("employee.employeeLogin.text.Invited"),
    value: translator("employee.employeeLogin.value.invited"),
  },
  {
    text: translator("employee.employeeLogin.text.Not-Invited"),
    value: translator("employee.employeeLogin.value.not_invited"),
  },
  {
    text: translator("employee.employeeLogin.text.Invitation-Expired"),
    value: translator("employee.employeeLogin.value.invitation_expired"),
  },
];

export const DEPARTMENT_TYPE_OPTIONS = () => [
  {
    value: translator("employee.employeeLogin.value.academic"),
    label: translator("employee.employeeLogin.labels.Academic"),
  },
  {
    value: translator("employee.employeeLogin.value.non-academic"),
    label: translator("employee.employeeLogin.labels.Non-Academic"),
  },
];

const onCellStyle = {
  onCell: () => ({
    style: {
      minWidth: 150,
    },
  }),
};

export const employeeLoginsColumns: (orgType: string) => IEmployeeLoginColumns[] = (orgType) => {
  const baseColumns: IEmployeeLoginColumns[] = [
    {
      title: translator("employee.employeeRecord.columnTitle.employeeName"),
      dataIndex: ["attributes", "display_name"],
      key: "display_name",
      fixed: LEFT,
      width: 150,
      ...onCellStyle,
      checked: true,
      sorter: true,
    },
    {
      title: translator("employee.employeeRecord.columnTitle.employeeNumber"),
      dataIndex: ["attributes", "employee_number"],
      key: "employee_number",
      fixed: LEFT,
      width: 150,
      ...onCellStyle,
      checked: true,
      sorter: true,
    },
    {
      title: translator("employee.employeeRecord.columnTitle.department"),
      dataIndex: ["attributes", "department"],
      key: "department_uid",
      checked: true,
      width: 150,
      ...onCellStyle,
    },
    {
      title: translator("employee.employeeRecord.columnTitle.personalEmail"),
      dataIndex: ["attributes", "personal_email"],
      key: "personal_email",
      checked: true,
      width: 150,
      ...onCellStyle,
    },
    {
      title: translator("employee.employeeLogin.columnTitle.loginStatus"),
      dataIndex: ["attributes", "login_status"],
      key: "login_status",
      width: 150,
      ...onCellStyle,
      checked: true,
      filters: loginStatusFilters(),
    },
    {
      title: translator("employee.employeeRecord.columnTitle.employmentStatus"),
      dataIndex: ["attributes", "employment_status"],
      key: "employment_status",
      checked: true,
      width: 150,
      ...onCellStyle,
    },
    {
      // title: translator("employee.employeeRecord.columnTitle.action"),
      key: "operation",
      fixed: RIGHT,
      ...onCellStyle,
      checked: true,
      render: (item: IEmployeeApiResponseData) => {
        return (
          ![ACTIVE, REGISTERED].includes(item.attributes.login_status || "") && <ActionPopoverContainer item={item} />
        );
      },
      onCell: () => {
        return {
          style: {
            minWidth: 56,
          },
        };
      },
      title: "",
    },
  ];

  if (orgType === UNIVERSITY) {
    baseColumns.splice(2, 0, {
      title: translator("employee.employeeRecord.columnTitle.educationalUnit"),
      dataIndex: ["attributes", "educational_name"],
      key: "edu_unit_uid",
      checked: true,
      ...onCellStyle,
      width: 150,
    });
  }

  return baseColumns;
};

export const filterData = () => [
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
    key: "employment_status",
    title: translator("employee.employeeRecord.columnTitle.employmentStatus"),
    items: "employment_status",
  },
  {
    key: "department_type",
    title: translator("employee.employeeLogin.columnTitle.depType"),
    items: "department_type",
  },
  {
    key: "login_status",
    title: translator("employee.employeeLogin.columnTitle.loginStatus"),
    items: "login_status",
  },
];
